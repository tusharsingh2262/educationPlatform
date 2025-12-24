import express from 'express'
import pool from '../db/connection'
import { authenticate, requireRole, AuthRequest } from '../middleware/auth'

const router = express.Router()

// Get courses assigned to the current user (admin sees all)
router.get('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const isAdmin = req.user?.role === 'admin'

    const query = isAdmin
      ? `
        SELECT 
          c.id,
          c.title,
          c.slug,
          c.description,
          c.thumbnail_url,
          u.name as instructor_name,
          COUNT(DISTINCT ch.id) as chapters_count
        FROM courses c
        LEFT JOIN users u ON c.instructor_id = u.id
        LEFT JOIN chapters ch ON ch.course_id = c.id
        GROUP BY c.id, u.name
        ORDER BY c.created_at DESC
      `
      : `
        SELECT 
          c.id,
          c.title,
          c.slug,
          c.description,
          c.thumbnail_url,
          u.name as instructor_name,
          COUNT(DISTINCT ch.id) as chapters_count
        FROM enrollments e
        JOIN courses c ON e.course_id = c.id
        LEFT JOIN users u ON c.instructor_id = u.id
        LEFT JOIN chapters ch ON ch.course_id = c.id
        WHERE e.user_id = $1
        GROUP BY c.id, u.name
        ORDER BY c.created_at DESC
      `

    const params = isAdmin ? [] : [req.user!.id]
    const result = await pool.query(query, params)

    const courses = result.rows.map((row) => ({
      id: row.id,
      title: row.title,
      slug: row.slug,
      description: row.description,
      thumbnail_url: row.thumbnail_url,
      instructor: {
        name: row.instructor_name || 'Unknown',
      },
      chapters_count: parseInt(row.chapters_count) || 0,
    }))

    res.json(courses)
  } catch (error: any) {
    console.error('Get courses error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
})

// Get course by slug
router.get('/:slug', authenticate, async (req: AuthRequest, res) => {
  try {
    const { slug } = req.params

    const courseResult = await pool.query(
      `SELECT c.*, u.name as instructor_name 
       FROM courses c 
       LEFT JOIN users u ON c.instructor_id = u.id 
       WHERE c.slug = $1`,
      [slug]
    )

    if (courseResult.rows.length === 0) {
      return res.status(404).json({ message: 'Course not found' })
    }

    const course = courseResult.rows[0]

    // Access control: admin can view all; others must be enrolled
    if (req.user?.role !== 'admin') {
      const enrollResult = await pool.query(
        'SELECT 1 FROM enrollments WHERE user_id = $1 AND course_id = $2',
        [req.user!.id, course.id]
      )
      if (enrollResult.rows.length === 0) {
        return res.status(403).json({ message: 'Not enrolled in this course' })
      }
    }

    const chaptersResult = await pool.query(
      `SELECT ch.*, 
              p.completed, 
              p.last_position
       FROM chapters ch
       LEFT JOIN progress p ON p.chapter_id = ch.id AND p.user_id = $1
       WHERE ch.course_id = $2
       ORDER BY ch."order" ASC`,
      [req.user!.id, course.id]
    )

    res.json({
      id: course.id,
      title: course.title,
      description: course.description,
      instructor: {
        name: course.instructor_name,
      },
      chapters: chaptersResult.rows.map((ch) => ({
        id: ch.id,
        title: ch.title,
        order: ch.order,
        description: ch.description,
        video_duration: ch.video_duration,
        completed: ch.completed || false,
        last_position: ch.last_position || 0,
      })),
    })
  } catch (error: any) {
    console.error('Get course error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
})

// Create course (instructor/admin only)
router.post('/', authenticate, requireRole('instructor', 'admin'), async (req: AuthRequest, res) => {
  try {
    const { title, description, slug } = req.body

    if (!title || !slug) {
      return res.status(400).json({ message: 'Title and slug are required' })
    }

    const result = await pool.query(
      'INSERT INTO courses (title, slug, description, instructor_id) VALUES ($1, $2, $3, $4) RETURNING *',
      [title, slug, description, req.user!.id]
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

export default router

