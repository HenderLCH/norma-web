'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import type { AcademyCategoryDto, AcademyEventDto } from '@/src/models/academyPage'
import { ListingPagination } from '@/src/components/shared/listingPagination'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'

const MOBILE_PAGE_SIZE = 10
const DESKTOP_PAGE_SIZE = 12

interface AcademyListingClientProps {
  allLabel: string
  searchPlaceholder: string
  categories: AcademyCategoryDto[]
  events: AcademyEventDto[]
}

function normalizeText(value?: string): string {
  return (value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function singularizeCategory(value: string): string {
  const n = normalizeText(value)
  if (n === 'talleres') return 'taller'
  if (n === 'webinars') return 'webinar'
  if (n === 'cursos') return 'curso'
  if (n === 'charlas') return 'charla'
  return n.replace(/es$/, '').replace(/s$/, '')
}

function CalendarIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function ClockIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  )
}

function SearchIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.65" y2="16.65" />
    </svg>
  )
}

function CircleArrowIcon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="12.5" stroke="#2D8CFF" strokeWidth="1.5" />
      <path d="M10.5 14H17.5M17.5 14L14.2 10.7M17.5 14L14.2 17.3" stroke="#2D8CFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function AcademyListingClient({
  allLabel,
  searchPlaceholder,
  categories,
  events,
}: AcademyListingClientProps) {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('categoria') || allLabel

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory)
  const [query, setQuery] = useState<string>('')
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [isMobile, setIsMobile] = useState<boolean>(false)
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const sync = () => setIsMobile(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const categoryNames = useMemo(() => {
    const names = categories?.map((c) => c.name).filter(Boolean) || []
    return [allLabel, ...names.filter((n) => normalizeText(n) !== normalizeText(allLabel))]
  }, [allLabel, categories])

  const filteredEvents = useMemo(() => {
    const tokens = normalizeText(query).split(/\s+/).filter(Boolean)
    return (events || [])
      .filter((ev) => {
        const matchesCat =
          normalizeText(selectedCategory) === normalizeText(allLabel) ||
          singularizeCategory(ev.category) === singularizeCategory(selectedCategory)

        if (!matchesCat) return false
        if (tokens.length === 0) return true

        const searchable = normalizeText(
          `${ev.title} ${ev.excerpt} ${ev.category} ${ev.seo?.keywords || ''}`,
        )
        return tokens.every((token) => searchable.includes(token))
      })
      .sort((a, b) => {
        if (tokens.length === 0) return 0
        const titleA = normalizeText(a.title)
        const titleB = normalizeText(b.title)
        const scoreA = tokens.filter((t) => titleA.includes(t)).length
        const scoreB = tokens.filter((t) => titleB.includes(t)).length
        return scoreB - scoreA
      })
  }, [events, selectedCategory, allLabel, query])

  const pageSize = isMobile ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE
  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / pageSize))

  const safePage = Math.min(currentPage, totalPages)

  const visibleEvents = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return filteredEvents.slice(start, start + pageSize)
  }, [filteredEvents, pageSize, safePage])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      ref={sectionRef}
      className="mx-auto w-full max-w-[1440px] px-6 py-10 lg:px-12 lg:py-12 xl:px-[80px]"
    >
      {/* Barra de Filtros + Buscador */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {categoryNames.map((cat) => {
            const isActive =
              normalizeText(selectedCategory) === normalizeText(cat) ||
              (normalizeText(selectedCategory) !== normalizeText(allLabel) &&
                singularizeCategory(selectedCategory) === singularizeCategory(cat))
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat)
                  setCurrentPage(1)
                }}
                className={`h-[42px] cursor-pointer rounded-full px-5 text-[14px] font-semibold transition sm:text-[15px] ${
                  isActive
                    ? 'border border-[#02F4FF] bg-[#02F4FF] text-[#061D54] shadow-sm'
                    : 'border border-[#02F4FF] bg-white text-[#061D54] hover:bg-[#EBFBFF]'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div className="relative w-full lg:w-[300px] xl:w-[320px]">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#061D54]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setCurrentPage(1)
            }}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="h-[44px] w-full rounded-full border border-[#061D54]/50 bg-white pr-4 pl-11 text-[14px] text-[#061D54] outline-none placeholder:text-[#6B7280] focus:border-[#02F4FF] focus:ring-2 focus:ring-[#02F4FF]/30"
          />
        </div>
      </div>

      {/* Grilla de Actividades */}
      {filteredEvents.length === 0 ? (
        <div className="mt-14 rounded-[24px] border border-[#02F4FF]/40 bg-[#F7FDFF] px-6 py-14 text-center">
          <p className="text-[18px] font-semibold text-[#00204B]">
            No encontramos actividades que coincidan con tu búsqueda.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory(allLabel)
              setQuery('')
            }}
            className="mt-5 inline-flex h-[42px] cursor-pointer items-center justify-center rounded-full bg-[#02F4FF] px-6 text-[14px] font-semibold text-[#061D54] transition hover:brightness-105"
          >
            Ver todas las actividades
          </button>
        </div>
      ) : (
        <>
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visibleEvents.map((ev) => (
            <Link
              key={ev.id || ev.slug}
              href={`/academia/${ev.slug}`}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-gray-100 bg-white shadow-[0px_4px_18px_rgba(0,32,75,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#02F4FF] hover:shadow-[0px_12px_28px_rgba(2,244,255,0.18)]"
            >
              {/* Portada + badge */}
              <div className="relative h-[210px] w-full overflow-hidden bg-[#061D54]">
                {ev.coverImageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={ev.coverImageUrl}
                    alt={ev.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                )}
                {ev.category && (
                  <span className="absolute bottom-3 left-4 inline-flex items-center rounded-full bg-[#02F4FF] px-3.5 py-1 text-[12px] font-semibold text-[#061D54] shadow-sm">
                    {ev.category}
                  </span>
                )}
              </div>

              {/* Cuerpo */}
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-[18px] font-bold leading-[1.28] text-[#00204B] transition group-hover:text-[#0D40BA]">
                  {ev.title}
                </h2>

                <RichTextBlock
                  text={ev.excerpt}
                  className="mt-2.5 flex-1 text-[13.5px] font-normal leading-[1.5] text-[#4A5568]"
                />

                {/* Pie: fecha, duración y flecha */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-gray-100 pt-3.5 text-[12.5px] text-[#4A5568]">
                  <div className="flex flex-wrap items-center gap-3.5">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarIcon className="h-4 w-4 shrink-0 text-[#00204B]" />
                      <span>{ev.eventDate}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ClockIcon className="h-4 w-4 shrink-0 text-[#00204B]" />
                      <span>{ev.duration}</span>
                    </span>
                  </div>

                  <span className="shrink-0 transition group-hover:translate-x-0.5">
                    <CircleArrowIcon />
                  </span>
                </div>
              </div>
            </Link>
            ))}
          </div>

          <ListingPagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  )
}
