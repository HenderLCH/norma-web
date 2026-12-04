import React from 'react'

export function HeroSkeleton({
  imagePosition = 'right',
  showCta = false,
}: {
  imagePosition?: 'left' | 'right'
  showCta?: boolean
}) {
  const isImageLeft = imagePosition === 'left'
  return (
    <section
      aria-busy="true"
      aria-label="Cargando contenido"
      className="relative w-full overflow-hidden bg-gradient-to-l from-[#0d40ba] via-[#061d54] via-[52.88%] to-[#061d54]"
    >
      <div
        className={`mx-auto flex min-h-[480px] max-w-[1440px] flex-col justify-center gap-10 px-6 py-14 lg:items-center lg:justify-between lg:px-12 xl:px-[80px] ${
          isImageLeft ? 'lg:flex-row-reverse' : 'lg:flex-row'
        }`}
      >
        <div className="w-full max-w-[640px] animate-pulse space-y-5">
          <div className="h-11 w-4/5 rounded-xl bg-white/15 sm:h-14" />
          <div className="h-11 w-3/5 rounded-xl bg-[#02F4FF]/25 sm:h-14" />
          <div className="h-1.5 w-10 rounded-full bg-[#02F4FF]/60" />
          <div className="space-y-3 pt-2">
            <div className="h-4 w-full rounded-lg bg-white/15" />
            <div className="h-4 w-5/6 rounded-lg bg-white/15" />
          </div>
          {showCta && (
            <div className="pt-4">
              <div className="h-12 w-52 rounded-full bg-[#02F4FF]/30" />
            </div>
          )}
        </div>

        <div className="hidden h-[360px] w-[42%] max-w-[520px] animate-pulse rounded-[32px] bg-white/10 lg:block" />
      </div>
    </section>
  )
}

export function CardsGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 py-14 lg:px-12 xl:px-[80px]">
      <div className="animate-pulse">
        <div className="h-9 w-72 rounded-xl bg-[#061D54]/12" />
        <div className="mt-2.5 h-1.5 w-10 rounded-full bg-[#02F4FF]/50" />
        <div className="mt-4 h-4 w-full max-w-[560px] rounded-lg bg-gray-200" />

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: count }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-[22px] border border-gray-100 bg-white shadow-sm"
            >
              <div className="h-[200px] w-full bg-gray-200/80" />
              <div className="space-y-3 p-5">
                <div className="h-5 w-4/5 rounded-lg bg-[#061D54]/12" />
                <div className="h-3.5 w-full rounded-md bg-gray-200" />
                <div className="h-3.5 w-5/6 rounded-md bg-gray-200" />
                <div className="flex items-center justify-between pt-4">
                  <div className="h-3.5 w-28 rounded-md bg-gray-200" />
                  <div className="h-7 w-7 rounded-full bg-[#02F4FF]/30" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SplitSectionSkeleton({
  imagePosition = 'right',
}: {
  imagePosition?: 'left' | 'right'
}) {
  const isImageLeft = imagePosition === 'left'
  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 py-12 lg:px-12 xl:px-[80px]">
      <div className="grid animate-pulse items-center gap-10 lg:grid-cols-2 xl:gap-14">
        <div className={`space-y-4 ${isImageLeft ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="h-10 w-3/4 rounded-xl bg-[#061D54]/12" />
          <div className="h-1.5 w-10 rounded-full bg-[#02F4FF]/50" />
          <div className="space-y-2.5 pt-2">
            <div className="h-4 w-full rounded-lg bg-gray-200" />
            <div className="h-4 w-11/12 rounded-lg bg-gray-200" />
            <div className="h-4 w-4/5 rounded-lg bg-gray-200" />
          </div>
        </div>
        <div
          className={`h-[280px] w-full rounded-[32px] bg-gray-200/80 sm:h-[340px] ${
            isImageLeft ? 'lg:order-1' : 'lg:order-2'
          }`}
        />
      </div>
    </section>
  )
}

export function ArticleDetailSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Cargando artículo"
      className="mx-auto w-full max-w-[1440px] animate-pulse px-6 pt-8 pb-20 lg:px-12 xl:px-[80px]"
    >
      <div className="h-4 w-72 rounded-md bg-gray-200" />
      <div className="mt-6 h-6 w-24 rounded-full bg-[#02F4FF]/40" />
      <div className="mt-4 h-11 w-full max-w-[780px] rounded-xl bg-[#061D54]/15" />
      <div className="mt-3 h-5 w-full max-w-[620px] rounded-lg bg-gray-200" />
      <div className="mt-5 flex gap-5">
        <div className="h-4 w-28 rounded-md bg-gray-200" />
        <div className="h-4 w-28 rounded-md bg-gray-200" />
      </div>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <div className="aspect-[16/9] w-full rounded-[28px] bg-gray-200/85" />
          <div className="space-y-3">
            <div className="h-4 w-full rounded-md bg-gray-200" />
            <div className="h-4 w-11/12 rounded-md bg-gray-200" />
            <div className="h-4 w-4/5 rounded-md bg-gray-200" />
          </div>
          <div className="aspect-video w-full rounded-[24px] bg-[#061D54]/12" />
        </div>

        <aside className="space-y-8">
          <div className="rounded-[22px] border border-[#02F4FF]/40 bg-[#F2FEFF] p-6">
            <div className="mx-auto h-6 w-48 rounded-lg bg-[#061D54]/15" />
            <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-[#02F4FF]/50" />
            <div className="mt-5 space-y-2.5">
              <div className="h-3.5 w-full rounded bg-gray-200" />
              <div className="h-3.5 w-11/12 rounded bg-gray-200" />
              <div className="h-3.5 w-4/5 rounded bg-gray-200" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="h-6 w-48 rounded-lg bg-[#061D54]/15" />
            {[0, 1].map((i) => (
              <div key={i} className="flex items-center gap-3.5">
                <div className="h-16 w-24 shrink-0 rounded-xl bg-gray-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-full rounded bg-gray-200" />
                  <div className="h-3 w-2/3 rounded bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}

export function ServiceDetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Cargando servicio" className="w-full">
      <HeroSkeleton />
      <div className="mx-auto grid w-full max-w-[1440px] animate-pulse gap-12 px-6 py-14 lg:grid-cols-[1.55fr_1fr] lg:px-12 xl:px-[90px]">
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="h-10 w-3/4 rounded-xl bg-[#061D54]/12" />
            <div className="h-1.5 w-10 rounded-full bg-[#02F4FF]/50" />
            <div className="h-4 w-full rounded bg-gray-200" />
            <div className="h-4 w-5/6 rounded bg-gray-200" />
          </div>
          <div className="space-y-4">
            <div className="h-8 w-64 rounded-xl bg-[#061D54]/12" />
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-5 w-4/5 rounded-lg bg-gray-200" />
            ))}
          </div>
          <div className="h-[280px] w-full max-w-[742px] rounded-[34px] bg-[#061D54]/15" />
        </div>
        <div className="space-y-6">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-[200px] rounded-[20px] border border-[#02F4FF]/40 bg-[#F4FAFF]" />
          ))}
        </div>
      </div>
    </div>
  )
}

export function JoinFormSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Cargando registro"
      className="w-full bg-gradient-to-br from-[#061D54] via-[#072C82] to-[#0044C9]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] animate-pulse items-start gap-10 px-6 pt-12 pb-20 lg:grid-cols-[0.82fr_1.18fr] lg:px-12 xl:px-[85px]">
        <div className="space-y-4 lg:pt-6">
          <div className="h-14 w-64 rounded-xl bg-white/15" />
          <div className="h-14 w-56 rounded-xl bg-[#02F4FF]/25" />
          <div className="h-1.5 w-10 rounded-full bg-white/50" />
          <div className="space-y-2.5 pt-3">
            <div className="h-4 w-full max-w-[380px] rounded bg-white/15" />
            <div className="h-4 w-4/5 max-w-[320px] rounded bg-white/15" />
          </div>
        </div>

        <div className="w-full rounded-[32px] border-2 border-[#02F4FF]/60 bg-white p-8 sm:p-10 lg:ml-auto lg:max-w-[740px]">
          <div className="mx-auto h-8 w-64 rounded-xl bg-[#061D54]/12" />
          <div className="mx-auto mt-3 h-4 w-72 rounded bg-gray-200" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-12 w-full rounded-xl bg-gray-200/80" />
            ))}
          </div>
          <div className="mt-5 h-12 w-full rounded-xl bg-gray-200/80" />
          <div className="mt-5 h-12 w-full rounded-xl bg-gray-200/80" />
          <div className="mx-auto mt-8 h-12 w-60 rounded-full bg-[#02F4FF]/40" />
        </div>
      </div>
    </section>
  )
}

export function LegalPageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Cargando documento legal"
      className="mx-auto w-full max-w-[1440px] animate-pulse px-6 pt-8 pb-20 lg:px-12 xl:px-[85px]"
    >
      <div className="h-4 w-56 rounded bg-gray-200" />
      <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_380px] xl:gap-16">
        <div className="space-y-4">
          <div className="h-11 w-80 rounded-xl bg-[#061D54]/15" />
          <div className="h-1.5 w-10 rounded-full bg-[#02F4FF]/50" />
          <div className="h-4 w-96 rounded bg-gray-200" />
          <div className="h-4 w-64 rounded bg-gray-200" />
          <div className="my-6 h-px w-full bg-[#02F4FF]/40" />
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-2.5 pt-4">
              <div className="h-7 w-72 rounded-lg bg-[#061D54]/12" />
              <div className="h-4 w-full rounded bg-gray-200" />
              <div className="h-4 w-11/12 rounded bg-gray-200" />
            </div>
          ))}
        </div>
        <div className="rounded-[24px] border border-[#02F4FF]/50 bg-[#F7FDFF] p-6">
          <div className="h-7 w-40 rounded-lg bg-[#061D54]/15" />
          <div className="mt-5 space-y-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-9 w-full rounded-lg bg-[#D2E2FA]/60" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
