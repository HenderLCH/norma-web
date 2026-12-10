'use client'

import React, { useState } from 'react'
import type { AcademyLearningDto } from '@/src/models/academyPage'
import { RichTextBlock } from '@/src/components/shared/richTextBlock'

interface AcademyDetailTabsProps {
  description?: string
  learningsTitle?: string
  learnings?: AcademyLearningDto[]
  speakerName?: string
  speakerRole?: string
  speakerBio?: string
  speakerPhotoUrl?: string
}

export function AcademyDetailTabs({
  description,
  learningsTitle = '¿Qué aprenderás?',
  learnings = [],
  speakerName,
  speakerRole,
  speakerBio,
  speakerPhotoUrl,
}: AcademyDetailTabsProps) {
  const [activeTab, setActiveTab] = useState<'description' | 'speaker'>('description')

  return (
    <div className="mt-6">
      {/* Pestañas Descripción | Expositor */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setActiveTab('description')}
          className={`h-[42px] min-w-[170px] cursor-pointer rounded-full px-6 text-[14.5px] font-semibold transition ${
            activeTab === 'description'
              ? 'border border-[#02F4FF] bg-[#02F4FF] text-[#061D54] shadow-sm'
              : 'border border-[#02F4FF] bg-white text-[#061D54] hover:bg-[#EBFBFF]'
          }`}
        >
          Descripción
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('speaker')}
          className={`h-[42px] min-w-[170px] cursor-pointer rounded-full px-6 text-[14.5px] font-semibold transition ${
            activeTab === 'speaker'
              ? 'border border-[#02F4FF] bg-[#02F4FF] text-[#061D54] shadow-sm'
              : 'border border-[#02F4FF] bg-white text-[#061D54] hover:bg-[#EBFBFF]'
          }`}
        >
          Expositor
        </button>
      </div>

      {/* Contenido de pestaña activa */}
      {activeTab === 'description' ? (
        <div className="mt-6">
          {description && (
            <RichTextBlock
              text={description}
              className="text-[16px] font-normal leading-[1.7] text-[#141414] sm:text-[17px]"
            />
          )}

          {learnings.length > 0 && (
            <section className="mt-8">
              <h2 className="text-[26px] font-bold leading-tight text-[#00204B] sm:text-[30px]">
                {learningsTitle}
              </h2>
              <div className="mt-2 h-[4px] w-[42px] rounded-full bg-[#02F4FF]" />

              <ul className="mt-5 space-y-3.5">
                {learnings.map((item, idx) => (
                  <li key={item.id || idx} className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0">
                      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10.5" stroke="#2D8CFF" strokeWidth="1.5" />
                        <path
                          d="M9 12H15M15 12L12.2 9.2M15 12L12.2 14.8"
                          stroke="#2D8CFF"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-[15.5px] leading-[1.6] text-[#141414] sm:text-[16px]">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      ) : (
        <div className="mt-6 rounded-[22px] border border-[#02F4FF]/60 bg-[#F7FDFF] p-6">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            {speakerPhotoUrl && (
              <div className="h-[88px] w-[88px] shrink-0 overflow-hidden rounded-full border-2 border-[#02F4FF] bg-[#061D54]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={speakerPhotoUrl}
                  alt={speakerName || 'Expositor'}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div>
              <h2 className="text-[22px] font-bold text-[#00204B]">
                {speakerName || 'Equipo de Especialistas NORMA'}
              </h2>
              {speakerRole && (
                <p className="mt-0.5 text-[14.5px] font-semibold text-[#0D40BA]">{speakerRole}</p>
              )}
              {speakerBio && (
                <RichTextBlock
                  text={speakerBio}
                  className="mt-3 text-[15px] leading-[1.65] text-[#141414]"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
