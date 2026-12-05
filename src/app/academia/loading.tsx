import React from 'react'
import { CardsGridSkeleton, HeroSkeleton } from '@/src/components/shared/pageSkeletons'

export default function AcademiaLoading() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center">
      <HeroSkeleton imagePosition="right" />
      <div className="mx-auto flex w-full max-w-[1440px] animate-pulse flex-wrap items-center justify-between gap-4 px-6 pt-10 lg:px-12 xl:px-[80px]">
        <div className="flex flex-wrap gap-2.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="h-10 w-24 rounded-full bg-[#02F4FF]/25" />
          ))}
        </div>
        <div className="h-11 w-full rounded-full bg-gray-200 lg:w-[300px]" />
      </div>
      <CardsGridSkeleton count={6} />
    </div>
  )
}
