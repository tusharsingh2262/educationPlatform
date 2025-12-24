import { useParams, Link } from 'react-router-dom'
import { useQuery } from 'react-query'
import { api } from '../lib/api'
import { useAuthStore } from '../store/authStore'
import { CheckCircle2, Circle, Play, FileText, Clock } from 'lucide-react'

interface Chapter {
  id: string
  title: string
  order: number
  description: string
  video_duration: number
  completed?: boolean
  last_position?: number
}

interface Course {
  id: string
  title: string
  description: string
  instructor: {
    name: string
  }
  chapters: Chapter[]
}

export default function CourseDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { user, isAuthenticated } = useAuthStore()

  const { data: course, isLoading } = useQuery<Course>(
    ['course', slug],
    () => api.get(`/courses/${slug}`).then(res => res.data)
  )

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-8"></div>
        </div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-gray-600">Course not found</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{course.title}</h1>
        <p className="text-lg text-gray-600 mb-4">{course.description}</p>
        <p className="text-sm text-gray-500">Instructor: {course.instructor.name}</p>
      </div>

      <div className="card">
        <h2 className="text-2xl font-semibold mb-6">Course Chapters</h2>
        
        <div className="space-y-4">
          {course.chapters.map((chapter, index) => (
            <Link
              key={chapter.id}
              to={`/courses/${slug}/chapters/${chapter.id}`}
              className="block p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all duration-200 group"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {chapter.completed ? (
                    <CheckCircle2 className="h-6 w-6 text-green-500" />
                  ) : (
                    <Circle className="h-6 w-6 text-gray-400 group-hover:text-primary-500" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-sm font-medium text-gray-500">
                      Chapter {chapter.order}
                    </span>
                    {chapter.completed && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                        Completed
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 mb-1">
                    {chapter.title}
                  </h3>
                  
                  {chapter.description && (
                    <p className="text-gray-600 text-sm mb-2">{chapter.description}</p>
                  )}
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{formatDuration(chapter.video_duration)}</span>
                    </div>
                    {chapter.last_position && chapter.last_position > 0 && !chapter.completed && (
                      <span className="text-primary-600">
                        Resume from {formatDuration(chapter.last_position)}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex-shrink-0">
                  <Play className="h-5 w-5 text-gray-400 group-hover:text-primary-600" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

