import React from 'react'
import { CardsGridSkeleton, HeroSkeleton } from '@/src/components/shared/pageSkeletons'

export default function ServiciosLoading() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center">
      <HeroSkeleton imagePosition="left" />
      <CardsGridSkeleton count={3} />
    </div>
  )
}
