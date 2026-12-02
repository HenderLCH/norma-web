'use client'

import React from 'react'

export function ScrollToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="flex w-full items-center justify-end bg-white px-5 py-[20px] lg:hidden">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Volver al inicio"
        className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#02F4FF] text-[#061D54] shadow-[0_4px_12px_rgba(6,29,84,0.2)] transition active:scale-95 hover:brightness-105"
      >
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m17 11-5-5-5 5" />
          <path d="m17 17-5-5-5 5" />
        </svg>
      </button>
    </div>
  )
}
