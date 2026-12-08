'use client'

import React from 'react'

interface ListingPaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  className?: string
}

export function ListingPagination({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}: ListingPaginationProps) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav
      aria-label="Paginación"
      className={`mt-8 flex flex-wrap items-center justify-center gap-2 ${className}`}
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Página anterior"
        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#00204B]/20 bg-white text-[#00204B] shadow-sm transition hover:bg-[#00204B] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      {pages.map((page) => {
        const isActive = page === currentPage
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-label={`Página ${page}`}
            aria-current={isActive ? 'page' : undefined}
            className={`inline-flex h-10 min-w-[40px] cursor-pointer items-center justify-center rounded-full px-3 text-[14px] font-semibold transition ${
              isActive
                ? 'border border-[#02F4FF] bg-[#02F4FF] text-[#061D54] shadow-sm'
                : 'border border-[#02F4FF]/70 bg-white text-[#061D54] hover:bg-[#EBFBFF]'
            }`}
          >
            {page}
          </button>
        )
      })}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="Página siguiente"
        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#00204B]/20 bg-white text-[#00204B] shadow-sm transition hover:bg-[#00204B] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </nav>
  )
}
