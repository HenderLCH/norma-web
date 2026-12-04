import React from 'react'
import {
  CardsGridSkeleton,
  HeroSkeleton,
  SplitSectionSkeleton,
} from '@/src/components/shared/pageSkeletons'

export default function ConocenosLoading() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center">
      <HeroSkeleton imagePosition="left" />
      <SplitSectionSkeleton imagePosition="left" />
      <CardsGridSkeleton count={3} />
    </div>
  )
}
