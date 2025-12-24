import { useQuery } from 'react-query'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'
import { Play, Clock, User } from 'lucide-react'

interface Course {
  id: string
  title: string
  slug: string
  description: string
  thumbnail_url: string | null
  instructor: {
    name: string
  }
  chapters_count: number
}

export default function Home() {
  const { data: courses, isLoading } = useQuery<Course[]>(
    'courses',
    () => api.get('/courses').then(res => res.data)
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Learn Something New Today
        </h1>
        <p className="text-xl text-gray-600">
          Explore our collection of courses with video chapters and downloadable materials
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses?.map((course) => (
            <Link
              key={course.id}
              to={`/courses/${course.slug}`}
              className="card hover:shadow-lg transition-shadow duration-200 group"
            >
              <div className="relative h-48 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg mb-4 overflow-hidden">
                {course.thumbnail_url ? (
                  <img
                    src={course.thumbnail_url}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Play className="h-16 w-16 text-white opacity-50" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-200"></div>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                {course.title}
              </h3>
              
              <p className="text-gray-600 mb-4 line-clamp-2">
                {course.description || 'No description available'}
              </p>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>{course.instructor.name}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.chapters_count} chapters</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {!isLoading && (!courses || courses.length === 0) && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No courses available yet. Check back soon!</p>
        </div>
      )}
    </div>
  )
}

