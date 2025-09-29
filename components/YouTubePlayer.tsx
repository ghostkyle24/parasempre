import { useState, useRef, useEffect } from 'react'
import { PlayIcon, PauseIcon, SpeakerWaveIcon, SpeakerXMarkIcon } from '@heroicons/react/24/solid'

interface YouTubePlayerProps {
  videoId: string
  title?: string
}

export default function YouTubePlayer({ videoId, title = "Nossa música especial" }: YouTubePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [showPlayer, setShowPlayer] = useState(false)
  const [videoTitle, setVideoTitle] = useState(title)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [progress, setProgress] = useState(0)
  const playerRef = useRef<HTMLIFrameElement>(null)
  const progressInterval = useRef<NodeJS.Timeout | null>(null)

  // URL da thumbnail do YouTube
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`

  // Função para formatar tempo em mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }


  const handlePlay = () => {
    if (!showPlayer) {
      setShowPlayer(true)
      setIsLoading(true)
      setTimeout(() => {
        setIsLoading(false)
        setIsPlaying(true)
        startProgressTracking()
      }, 1500)
    } else {
      setIsPlaying(!isPlaying)
      // Enviar comando para o iframe do YouTube
      if (playerRef.current) {
        const command = isPlaying ? 'pauseVideo' : 'playVideo'
        playerRef.current.contentWindow?.postMessage(
          `{"event":"command","func":"${command}","args":""}`,
          '*'
        )
        
        if (isPlaying) {
          stopProgressTracking()
        } else {
          startProgressTracking()
        }
      }
    }
  }

  const startProgressTracking = () => {
    if (progressInterval.current) {
      clearInterval(progressInterval.current)
    }
    
    progressInterval.current = setInterval(() => {
      if (playerRef.current && isPlaying) {
        // Simular progresso baseado no tempo decorrido
        setCurrentTime(prev => {
          const newTime = prev + 1
          if (duration > 0) {
            setProgress((newTime / duration) * 100)
          }
          return newTime
        })
      }
    }, 1000)
  }

  const stopProgressTracking = () => {
    if (progressInterval.current) {
      clearInterval(progressInterval.current)
      progressInterval.current = null
    }
  }

  // Buscar duração do vídeo (estimativa baseada no YouTube)
  useEffect(() => {
    const fetchVideoDuration = async () => {
      try {
        const response = await fetch(`https://www.youtube.com/oembed?url=http://www.youtube.com/watch?v=${videoId}&format=json`)
        const data = await response.json()
        setVideoTitle(data.title)
        // Estimar duração (geralmente músicas têm entre 180-300 segundos)
        setDuration(240) // 4 minutos como padrão
      } catch (error) {
        console.error('Erro ao buscar dados do YouTube:', error)
        setVideoTitle('Nossa música especial')
        setDuration(240)
      }
    }
    fetchVideoDuration()
  }, [videoId])

  // Cleanup do interval
  useEffect(() => {
    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current)
      }
    }
  }, [])

  const handleMute = () => {
    setIsMuted(!isMuted)
    if (playerRef.current) {
      const command = isMuted ? 'unMute' : 'mute'
      playerRef.current.contentWindow?.postMessage(
        `{"event":"command","func":"${command}","args":""}`,
        '*'
      )
    }
  }

  return (
    <div className="music-player-container w-full px-4 md:px-6 lg:px-8">
      {/* Player estilo Spotify */}
      <div className="spotify-card">
        {isLoading && (
          <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-rose-50 flex items-center justify-center z-10 rounded-lg">
            <div className="text-center">
              <div className="music-loading rounded-full h-8 w-8 border-4 border-pink-200 border-t-pink-500 mx-auto mb-2"></div>
              <p className="text-gray-600 font-medium text-sm">Carregando...</p>
            </div>
          </div>
        )}
        
        {/* YouTube player oculto */}
        {showPlayer && (
          <iframe
            ref={playerRef}
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&rel=0&showinfo=0&modestbranding=1&iv_load_policy=3&enablejsapi=1&cc_load_policy=0&disablekb=1&fs=0`}
            title="YouTube Music Player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-0 opacity-0 pointer-events-none absolute"
            onLoad={() => setIsLoading(false)}
          />
        )}
        
        {/* Top section com visualizador */}
        <div className="top">
          <div className="pfp">
            {isPlaying && (
              <div className="playing">
                <div className="pinkline line-1"></div>
                <div className="pinkline line-2"></div>
                <div className="pinkline line-3"></div>
                <div className="pinkline line-4"></div>
                <div className="pinkline line-5"></div>
              </div>
            )}
            {!isPlaying && <div className="music-icon">🎵</div>}
          </div>
          <div className="texts">
            <p className="title-1">{videoTitle.length > 35 ? videoTitle.substring(0, 35) + '...' : videoTitle}</p>
            <p className="title-2">YouTube</p>
          </div>
        </div>

        {/* Controles */}
        <div className="controls">
          {/* Volume */}
          <svg
            className="volume_button"
            width="24"
            height="20"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            onClick={handleMute}
          >
            <path
              fillRule="evenodd"
              d="M11.26 3.691A1.2 1.2 0 0 1 12 4.8v14.4a1.199 1.199 0 0 1-2.048.848L5.503 15.6H2.4a1.2 1.2 0 0 1-1.2-1.2V9.6a1.2 1.2 0 0 1 1.2-1.2h3.103l4.449-4.448a1.2 1.2 0 0 1 1.308-.26Zm6.328-.176a1.2 1.2 0 0 1 1.697 0A11.967 11.967 0 0 1 22.8 12a11.966 11.966 0 0 1-3.515 8.485 1.2 1.2 0 0 1-1.697-1.697A9.563 9.563 0 0 0 20.4 12a9.565 9.565 0 0 0-2.812-6.788 1.2 1.2 0 0 1 0-1.697Zm-3.394 3.393a1.2 1.2 0 0 1 1.698 0A7.178 7.178 0 0 1 18 12a7.18 7.18 0 0 1-2.108 5.092 1.2 1.2 0 1 1-1.698-1.698A4.782 4.782 0 0 0 15.6 12a4.78 4.78 0 0 0-1.406-3.394 1.2 1.2 0 0 1 0-1.698Z"
              clipRule="evenodd"
            />
          </svg>
          
          {/* Volume slider */}
          <div className="volume">
            <div className="slider">
              <div className={`pink ${isMuted ? 'w-0' : 'w-4/5'}`}></div>
            </div>
            <div className="circle"></div>
          </div>
          
          {/* Play/Pause */}
          <svg
            width="24"
            height="24"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            onClick={handlePlay}
            className="cursor-pointer"
          >
            {isPlaying ? (
              <path
                fillRule="evenodd"
                d="M21.6 12a9.6 9.6 0 1 1-19.2 0 9.6 9.6 0 0 1 19.2 0ZM8.4 9.6a1.2 1.2 0 1 1 2.4 0v4.8a1.2 1.2 0 1 1-2.4 0V9.6Zm6-1.2a1.2 1.2 0 0 0-1.2 1.2v4.8a1.2 1.2 0 1 0 2.4 0V9.6a1.2 1.2 0 0 0-1.2-1.2Z"
                clipRule="evenodd"
              />
            ) : (
              <path
                fillRule="evenodd"
                d="M12 21.6a9.6 9.6 0 1 0 0-19.2 9.6 9.6 0 0 0 0 19.2Zm-2.4-6.267V8.667a1.2 1.2 0 0 1 1.836-1.016l4.8 3.333a1.2 1.2 0 0 1 0 2.032l-4.8 3.333A1.2 1.2 0 0 1 9.6 15.333Z"
                clipRule="evenodd"
              />
            )}
          </svg>
          
          <div className="air"></div>
          
          {/* Heart */}
          <svg
            width="24"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            className="cursor-pointer"
          >
            <path d="M3.343 7.778a4.5 4.5 0 0 1 7.339-1.46L12 7.636l1.318-1.318a4.5 4.5 0 1 1 6.364 6.364L12 20.364l-7.682-7.682a4.501 4.501 0 0 1-.975-4.904Z" />
          </svg>
        </div>
        
        {/* Progress bar */}
        <div className="time">
          <div className="elapsed" style={{ width: `${Math.min(progress, 100)}%` }}></div>
        </div>
        <p className="timetext time_now">{formatTime(currentTime)}</p>
        <p className="timetext time_full">{formatTime(duration)}</p>
      </div>
    </div>
  )
}
