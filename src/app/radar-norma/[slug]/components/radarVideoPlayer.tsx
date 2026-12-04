'use client'

import React, { useMemo } from 'react'

interface RadarVideoPlayerProps {
  videoUrl?: string
  videoTitle?: string
}

function getEmbedInfo(url?: string): { type: 'iframe' | 'video' | 'none'; src: string } {
  const raw = (url || '').trim()
  if (!raw) return { type: 'none', src: '' }

  // Archivo de video directo (MP4 / WebM / OGG / MOV)
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(raw)) {
    return { type: 'video', src: raw }
  }

  // YouTube (watch?v=, youtu.be/, embed/, shorts/)
  const ytMatch = raw.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  )
  if (ytMatch?.[1]) {
    return {
      type: 'iframe',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
    }
  }

  // Vimeo
  const vimeoMatch = raw.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeoMatch?.[1]) {
    return {
      type: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
    }
  }

  // URL embebible genérica
  if (/^https?:\/\//i.test(raw)) {
    return { type: 'iframe', src: raw }
  }

  return { type: 'none', src: '' }
}

export function RadarVideoPlayer({ videoUrl, videoTitle }: RadarVideoPlayerProps) {
  const embed = useMemo(() => getEmbedInfo(videoUrl), [videoUrl])

  if (embed.type === 'none') {
    return null
  }

  if (embed.type === 'video') {
    return (
      <div className="mt-10 overflow-hidden rounded-[24px] bg-[#001433] shadow-[0px_8px_28px_rgba(0,32,75,0.16)] lg:rounded-[28px]">
        <div className="relative aspect-video w-full">
          <video controls playsInline preload="metadata" className="h-full w-full object-cover">
            <source src={embed.src} />
            Tu navegador no soporta la reproducción de video HTML5.
          </video>
        </div>
      </div>
    )
  }

  return (
    <div className="mt-10 overflow-hidden rounded-[24px] bg-[#001433] shadow-[0px_8px_28px_rgba(0,32,75,0.16)] lg:rounded-[28px]">
      <div className="relative aspect-video w-full">
        <iframe
          src={embed.src}
          title={videoTitle || 'Video de Radar NORMA'}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
    </div>
  )
}
