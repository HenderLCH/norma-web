import React from 'react'
import { CardsGridSkeleton, HeroSkeleton } from '@/src/components/shared/pageSkeletons'

export default function HomeLoading() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center">
      <HeroSkeleton imagePosition="right" showCta />
      <CardsGridSkeleton count={3} />
    </div>
  )
}
