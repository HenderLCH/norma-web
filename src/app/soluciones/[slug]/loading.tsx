import React from 'react'
import {
  CardsGridSkeleton,
  HeroSkeleton,
  SplitSectionSkeleton,
} from '@/src/components/shared/pageSkeletons'

export default function SolucionesLoading() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center">
      <HeroSkeleton imagePosition="right" />
      <SplitSectionSkeleton imagePosition="right" />
      <SplitSectionSkeleton imagePosition="left" />
      <CardsGridSkeleton count={3} />
    </div>
  )
}
