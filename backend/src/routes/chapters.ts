import express from 'express'
import pool from '../db/connection'
import { authenticate, AuthRequest } from '../middleware/auth'

const router = express.Router()

// Get chapter by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params

    const chapterResult = await pool.query(
      `SELECT ch.*, c.slug as course_slug, c.title as course_title
       FROM chapters ch
       JOIN courses c ON ch.course_id = c.id
       WHERE ch.id = $1`,
      [id]
    )

    if (chapterResult.rows.length === 0) {
      return res.status(404).json({ message: 'Chapter not found' })
    }

    const chapter = chapterResult.rows[0]

    // Get documents
    const documentsResult = await pool.query(
      'SELECT * FROM documents WHERE chapter_id = $1 ORDER BY created_at ASC',
      [id]
    )

    res.json({
      id: chapter.id,
      title: chapter.title,
      description: chapter.description,
      video_playback_id: chapter.video_playback_id,
      video_duration: chapter.video_duration,
      transcript_url: chapter.transcript_url,
      course: {
        slug: chapter.course_slug,
        title: chapter.course_title,
      },
      documents: documentsResult.rows,
    })
  } catch (error: any) {
    console.error('Get chapter error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
})

// Get progress
router.get('/:id/progress', authenticate, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params

    const result = await pool.query(
      'SELECT * FROM progress WHERE chapter_id = $1 AND user_id = $2',
      [id, req.user!.id]
    )

    if (result.rows.length === 0) {
      return res.json({ last_position: 0, completed: false })
    }

    res.json(result.rows[0])
  } catch (error: any) {
    console.error('Get progress error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
})

// Update progress
router.post('/:id/progress', authenticate, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params
    const { last_position, completed } = req.body

    await pool.query(
      `INSERT INTO progress (user_id, chapter_id, last_position, completed)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, chapter_id)
       DO UPDATE SET last_position = $3, completed = $4, updated_at = now()`,
      [req.user!.id, id, last_position || 0, completed || false]
    )

    res.json({ message: 'Progress updated' })
  } catch (error: any) {
    console.error('Update progress error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
})

export default router

