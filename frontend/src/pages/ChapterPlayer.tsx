import { useParams, Link } from 'react-router-dom'
import { useQuery } from 'react-query'
import { api } from '../lib/api'
import VideoPlayer from '../components/VideoPlayer'
import DocumentViewer from '../components/DocumentViewer'
import { ArrowLeft, FileText } from 'lucide-react'

interface Document {
  id: string
  filename: string
  storage_url: string
  mime: string
}

interface Chapter {
  id: string
  title: string
  description: string
  video_playback_id: string
  video_duration: number
  transcript_url: string | null
  course: {
    slug: string
    title: string
  }
  documents: Document[]
}

export default function ChapterPlayer() {
  const { slug, chapterId } = useParams<{ slug: string; chapterId: string }>()

  const { data: chapter, isLoading } = useQuery<Chapter>(
    ['chapter', chapterId],
    () => api.get(`/chapters/${chapterId}`).then(res => res.data)
  )

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-96 bg-gray-200 rounded mb-4"></div>
        </div>
      </div>
    )
  }

  if (!chapter) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-gray-600">Chapter not found</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to={`/courses/${slug}`}
        className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Course</span>
      </Link>

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{chapter.title}</h1>
        {chapter.description && (
          <p className="text-gray-600">{chapter.description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card p-0 overflow-hidden">
            <VideoPlayer
              playbackId={chapter.video_playback_id}
              chapterId={chapter.id}
              transcriptUrl={chapter.transcript_url}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Course Materials</h2>
            {chapter.documents.length > 0 ? (
              <div className="space-y-2">
                {chapter.documents.map((doc) => (
                  <DocumentViewer key={doc.id} document={doc} />
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No documents available for this chapter</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

