import { useEffect, useRef, useState } from 'react'
import videojs from 'video.js'
import 'video.js/dist/video-js.css'
import { api } from '../lib/api'
import { useAuthStore } from '../store/authStore'

interface VideoPlayerProps {
  playbackId: string
  chapterId: string
  transcriptUrl: string | null
}

export default function VideoPlayer({ playbackId, chapterId, transcriptUrl }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const playerRef = useRef<any>(null)
  const [loading, setLoading] = useState(true)
  const { isAuthenticated } = useAuthStore()
  const progressIntervalRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    if (!videoRef.current) return

    // Initialize Video.js player
    const player = videojs(videoRef.current, {
      controls: true,
      responsive: true,
      fluid: true,
      playbackRates: [0.5, 0.75, 1, 1.25, 1.5, 2],
      sources: [
        {
          src: `https://stream.mux.com/${playbackId}.m3u8`,
          type: 'application/x-mpegURL',
        },
      ],
    })

    playerRef.current = player

    // Load saved progress
    if (isAuthenticated()) {
      api.get(`/chapters/${chapterId}/progress`)
        .then((res) => {
          const progress = res.data
          if (progress && progress.last_position > 0) {
            player.currentTime(progress.last_position)
          }
        })
        .catch(() => {
          // Progress not found, start from beginning
        })
    }

    player.ready(() => {
      setLoading(false)
    })

    // Save progress periodically
    if (isAuthenticated()) {
      progressIntervalRef.current = setInterval(() => {
        try {
          const currentTime = player.currentTime()
          const duration = player.duration()

          if (currentTime > 0 && duration > 0) {
            api.post(`/chapters/${chapterId}/progress`, {
              last_position: Math.floor(currentTime),
              completed: currentTime >= duration * 0.95, // 95% watched = completed
            }).catch(() => {
              // Silently fail
            })
          }
        } catch (error) {
          // Player might not be ready yet
        }
      }, 10000) // Save every 10 seconds
    }

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current)
      }
      if (playerRef.current) {
        playerRef.current.dispose()
      }
    }
  }, [playbackId, chapterId, isAuthenticated])

  return (
    <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
      <div
        data-vjs-player
        className="absolute top-0 left-0 w-full h-full"
      >
        <video
          ref={videoRef}
          className="video-js vjs-big-play-centered"
          playsInline
        />
      </div>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="text-white">Loading video...</div>
        </div>
      )}
    </div>
  )
}

