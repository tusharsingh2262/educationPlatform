import express from 'express'
import pool from '../db/connection'
import { authenticate, requireRole, AuthRequest } from '../middleware/auth'

const router = express.Router()

// Helpers
async function resolveCourseId(courseKey: string) {
  const result = await pool.query(
    `SELECT id FROM courses WHERE id::text = $1 OR slug = $1 LIMIT 1`,
    [courseKey]
  )
  return result.rows[0]?.id as string | undefined
}

// Create course
router.post('/courses', authenticate, requireRole('admin'), async (req: AuthRequest, res) => {
  try {
    const { title, slug, description, thumbnail_url } = req.body

    if (!title || !slug) {
      return res.status(400).json({ message: 'Title and slug are required' })
    }

    const result = await pool.query(
      'INSERT INTO courses (title, slug, description, thumbnail_url, instructor_id, published) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [title, slug, description || null, thumbnail_url || null, req.user?.id || null, true]
    )

    res.status(201).json(result.rows[0])
  } catch (error: any) {
    if (error.code === '23505') {
      return res.status(400).json({ message: 'Slug already exists' })
    }
    console.error('Create course error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
})

// Create chapter
router.post('/courses/:courseId/chapters', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const { courseId } = req.params
    const { title, order, description, video_playback_id, video_duration, transcript_url, thumbnail_url } = req.body

    if (!title || typeof order !== 'number') {
      return res.status(400).json({ message: 'Title and order are required' })
    }

    const resolvedCourseId = await resolveCourseId(courseId)
    if (!resolvedCourseId) {
      return res.status(404).json({ message: 'Course not found (use course UUID or slug)' })
    }

    const result = await pool.query(
      `INSERT INTO chapters (course_id, title, "order", description, video_playback_id, video_duration, transcript_url, thumbnail_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [
        resolvedCourseId,
        title,
        order,
        description || null,
        video_playback_id || null,
        video_duration || null,
        transcript_url || null,
        thumbnail_url || null,
      ]
    )

    res.status(201).json(result.rows[0])
  } catch (error: any) {
    console.error('Create chapter error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
})

// Update chapter video info (simple video upload flow by providing playbackId/URL)
router.post('/chapters/:chapterId/video', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const { chapterId } = req.params
    const { video_playback_id, video_duration, transcript_url, thumbnail_url } = req.body

    if (!video_playback_id) {
      return res.status(400).json({ message: 'video_playback_id is required' })
    }

    await pool.query(
      `UPDATE chapters
       SET video_playback_id = $1,
           video_duration = $2,
           transcript_url = $3,
           thumbnail_url = $4,
           updated_at = now()
       WHERE id = $5`,
      [video_playback_id, video_duration || null, transcript_url || null, thumbnail_url || null, chapterId]
    )

    res.json({ message: 'Video updated' })
  } catch (error: any) {
    console.error('Update chapter video error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
})

// Upload document (admin provides storage_url directly)
router.post('/uploads/document', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const { chapter_id, filename, storage_url, mime, size } = req.body

    if (!chapter_id || !filename || !storage_url || !mime) {
      return res.status(400).json({ message: 'chapter_id, filename, storage_url, and mime are required' })
    }

    const result = await pool.query(
      `INSERT INTO documents (chapter_id, filename, storage_url, mime, size)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [chapter_id, filename, storage_url, mime, size || null]
    )

    res.status(201).json(result.rows[0])
  } catch (error: any) {
    console.error('Upload document error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
})

// Assign course to user (enroll)
router.post('/assign', authenticate, requireRole('admin'), async (req, res) => {
  try {
    const { user_email, user_id, course_id } = req.body

    if (!course_id || (!user_email && !user_id)) {
      return res.status(400).json({ message: 'course_id and user_email or user_id are required' })
    }

    let resolvedUserId = user_id || null
    if (!resolvedUserId && user_email) {
      const userResult = await pool.query('SELECT id FROM users WHERE email = $1', [user_email])
      if (userResult.rows.length === 0) {
        return res.status(404).json({ message: 'User not found' })
      }
      resolvedUserId = userResult.rows[0].id
    }

    const resolvedCourseId = await resolveCourseId(course_id)
    if (!resolvedCourseId) {
      return res.status(404).json({ message: 'Course not found (use course UUID or slug)' })
    }

    await pool.query(
      `INSERT INTO enrollments (user_id, course_id)
       VALUES ($1, $2)
       ON CONFLICT (user_id, course_id) DO NOTHING`,
      [resolvedUserId, resolvedCourseId]
    )

    res.json({ message: 'Enrollment created' })
  } catch (error: any) {
    console.error('Assign course error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
})

export default router


