import { useState } from 'react'
import { api } from '../lib/api'
import { useAuthStore } from '../store/authStore'
import { useQuery } from 'react-query'

type SuccessState = string | null
type ErrorState = string | null

type Course = {
  id: string
  title: string
  slug: string
}

export default function Admin() {
  const { user } = useAuthStore()

  const [courseForm, setCourseForm] = useState({
    title: '',
    slug: '',
    description: '',
    thumbnail_url: '',
  })
  const [chapterForm, setChapterForm] = useState({
    course_id: '',
    title: '',
    order: 1,
    description: '',
    video_playback_id: '',
    video_duration: '',
    transcript_url: '',
    thumbnail_url: '',
  })
  const [docForm, setDocForm] = useState({
    chapter_id: '',
    filename: '',
    storage_url: '',
    mime: 'application/pdf',
    size: '',
  })
  const [assignForm, setAssignForm] = useState({
    user_email: '',
    course_id: '',
  })

  const [success, setSuccess] = useState<SuccessState>(null)
  const [error, setError] = useState<ErrorState>(null)
  const [loading, setLoading] = useState(false)

  // Fetch courses for dropdowns
  const { data: courses } = useQuery<Course[]>('admin-courses', async () => {
    const res = await api.get('/courses')
    return res.data
  })

  const handleError = (err: any) => {
    const msg = err?.response?.data?.message || err?.message || 'Something went wrong'
    setError(msg)
  }

  const resetMessages = () => {
    setSuccess(null)
    setError(null)
  }

  const submitCourse = async (e: React.FormEvent) => {
    e.preventDefault()
    resetMessages()
    setLoading(true)
    try {
      await api.post('/admin/courses', courseForm)
      setSuccess('Course created')
    } catch (err: any) {
      handleError(err)
    } finally {
      setLoading(false)
    }
  }

  const submitChapter = async (e: React.FormEvent) => {
    e.preventDefault()
    resetMessages()
    setLoading(true)
    try {
      await api.post(`/admin/courses/${chapterForm.course_id}/chapters`, {
        title: chapterForm.title,
        order: Number(chapterForm.order),
        description: chapterForm.description,
        video_playback_id: chapterForm.video_playback_id || null,
        video_duration: chapterForm.video_duration ? Number(chapterForm.video_duration) : null,
        transcript_url: chapterForm.transcript_url || null,
        thumbnail_url: chapterForm.thumbnail_url || null,
      })
      setSuccess('Chapter created')
    } catch (err: any) {
      handleError(err)
    } finally {
      setLoading(false)
    }
  }

  const submitDocument = async (e: React.FormEvent) => {
    e.preventDefault()
    resetMessages()
    setLoading(true)
    try {
      await api.post('/admin/uploads/document', {
        chapter_id: docForm.chapter_id,
        filename: docForm.filename,
        storage_url: docForm.storage_url,
        mime: docForm.mime,
        size: docForm.size ? Number(docForm.size) : null,
      })
      setSuccess('Document added')
    } catch (err: any) {
      handleError(err)
    } finally {
      setLoading(false)
    }
  }

  const submitAssign = async (e: React.FormEvent) => {
    e.preventDefault()
    resetMessages()
    setLoading(true)
    try {
      await api.post('/admin/assign', {
        user_email: assignForm.user_email,
        course_id: assignForm.course_id,
      })
      setSuccess('User assigned to course')
    } catch (err: any) {
      handleError(err)
    } finally {
      setLoading(false)
    }
  }

  if (user?.role !== 'admin') {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-semibold text-gray-900">Access denied</h1>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Create courses, chapters, upload docs, and assign students.</p>
        </div>
        <div className="text-sm text-gray-500">Logged in as {user.email}</div>
      </div>

      {success && <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">{success}</div>}
      {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form className="card space-y-4" onSubmit={submitCourse}>
          <h2 className="text-xl font-semibold text-gray-900">Create Course</h2>
          <input
            className="input"
            placeholder="Title"
            value={courseForm.title}
            onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
            required
          />
          <input
            className="input"
            placeholder="Slug (unique)"
            value={courseForm.slug}
            onChange={(e) => setCourseForm({ ...courseForm, slug: e.target.value })}
            required
          />
          <textarea
            className="input"
            placeholder="Description"
            value={courseForm.description}
            onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
          />
          <input
            className="input"
            placeholder="Thumbnail URL"
            value={courseForm.thumbnail_url}
            onChange={(e) => setCourseForm({ ...courseForm, thumbnail_url: e.target.value })}
          />
          <button className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'Saving...' : 'Create Course'}
          </button>
        </form>

        <form className="card space-y-4" onSubmit={submitChapter}>
          <h2 className="text-xl font-semibold text-gray-900">Create Chapter</h2>
          <select
            className="input"
            value={chapterForm.course_id}
            onChange={(e) => setChapterForm({ ...chapterForm, course_id: e.target.value })}
            required
          >
            <option value="">Select course</option>
            {courses?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title} ({c.slug})
              </option>
            ))}
          </select>
          <input
            className="input"
            placeholder="Title"
            value={chapterForm.title}
            onChange={(e) => setChapterForm({ ...chapterForm, title: e.target.value })}
            required
          />
          <input
            className="input"
            type="number"
            placeholder="Order (number)"
            value={chapterForm.order}
            onChange={(e) => setChapterForm({ ...chapterForm, order: Number(e.target.value) })}
            required
          />
          <textarea
            className="input"
            placeholder="Description"
            value={chapterForm.description}
            onChange={(e) => setChapterForm({ ...chapterForm, description: e.target.value })}
          />
          <input
            className="input"
            placeholder="Video playback ID (Mux/Cloudflare)"
            value={chapterForm.video_playback_id}
            onChange={(e) => setChapterForm({ ...chapterForm, video_playback_id: e.target.value })}
          />
          <input
            className="input"
            type="number"
            placeholder="Video duration (seconds)"
            value={chapterForm.video_duration}
            onChange={(e) => setChapterForm({ ...chapterForm, video_duration: e.target.value })}
          />
          <input
            className="input"
            placeholder="Transcript URL (optional)"
            value={chapterForm.transcript_url}
            onChange={(e) => setChapterForm({ ...chapterForm, transcript_url: e.target.value })}
          />
          <input
            className="input"
            placeholder="Thumbnail URL (optional)"
            value={chapterForm.thumbnail_url}
            onChange={(e) => setChapterForm({ ...chapterForm, thumbnail_url: e.target.value })}
          />
          <button className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'Saving...' : 'Create Chapter'}
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form className="card space-y-4" onSubmit={submitDocument}>
          <h2 className="text-xl font-semibold text-gray-900">Add Document</h2>
          <input
            className="input"
            placeholder="Chapter ID (UUID)"
            value={docForm.chapter_id}
            onChange={(e) => setDocForm({ ...docForm, chapter_id: e.target.value })}
            required
          />
          <input
            className="input"
            placeholder="Filename"
            value={docForm.filename}
            onChange={(e) => setDocForm({ ...docForm, filename: e.target.value })}
            required
          />
          <input
            className="input"
            placeholder="Storage URL (e.g., S3/public link)"
            value={docForm.storage_url}
            onChange={(e) => setDocForm({ ...docForm, storage_url: e.target.value })}
            required
          />
          <input
            className="input"
            placeholder="MIME type (e.g., application/pdf)"
            value={docForm.mime}
            onChange={(e) => setDocForm({ ...docForm, mime: e.target.value })}
            required
          />
          <input
            className="input"
            type="number"
            placeholder="Size (bytes, optional)"
            value={docForm.size}
            onChange={(e) => setDocForm({ ...docForm, size: e.target.value })}
          />
          <button className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'Saving...' : 'Add Document'}
          </button>
        </form>

        <form className="card space-y-4" onSubmit={submitAssign}>
          <h2 className="text-xl font-semibold text-gray-900">Assign Course to User</h2>
          <input
            className="input"
            placeholder="User email"
            value={assignForm.user_email}
            onChange={(e) => setAssignForm({ ...assignForm, user_email: e.target.value })}
            required
          />
          <select
            className="input"
            value={assignForm.course_id}
            onChange={(e) => setAssignForm({ ...assignForm, course_id: e.target.value })}
            required
          >
            <option value="">Select course</option>
            {courses?.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title} ({c.slug})
              </option>
            ))}
          </select>
          <button className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'Assigning...' : 'Assign'}
          </button>
        </form>
      </div>
    </div>
  )
}


