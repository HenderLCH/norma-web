'use client'

import React from 'react'
import Link from 'next/link'

interface ChatActionLinkProps {
  href?: string
  label: string
  className?: string
  children: React.ReactNode
}

function shouldOpenChat(href?: string, label?: string): boolean {
  const normalizedLabel = (label || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

  const normalizedHref = (href || '').trim().toLowerCase()

  return (
    normalizedLabel.includes('habla con norma') ||
    !normalizedHref ||
    normalizedHref === '#asesoria' ||
    normalizedHref === '/#asesoria' ||
    normalizedHref === '#contacto' ||
    normalizedHref === '/#contacto' ||
    normalizedHref === '#chat' ||
    normalizedHref === '/#chat'
  )
}

export function ChatActionLink({
  href,
  label,
  className,
  children,
}: ChatActionLinkProps) {
  if (shouldOpenChat(href, label)) {
    return (
      <button
        type="button"
        onClick={() => {
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('norma:open-chat'))
          }
        }}
        className={`cursor-pointer ${className || ''}`}
      >
        {children}
      </button>
    )
  }

  return (
    <Link href={href || '/'} className={className}>
      {children}
    </Link>
  )
}
