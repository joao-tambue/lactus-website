import { useCallback, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import TeamMemberCard from '@/components/ui/TeamMemberCard'
import { useCarousel } from '@/hooks/useCarousel'
import { teamMembers } from '@/data/teamMembers'
import type { TeamMember } from '@/types/types'
import { TeamMemberDialog } from './TeamMemberDialog'

export default function Team() {
  const { t } = useTranslation('home')
  const [selected, setSelected] = useState<TeamMember | null>(null)
  const closeDialog = useCallback(() => setSelected(null), [])

  const { slots, next, prev } = useCarousel({
    itemCount: teamMembers.length,
    initialIndex: 1,
  })

  return (
    <section id="team" className="scroll-mt-6 mx-auto w-full max-w-[1800px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-start">
        <h2 className="text-[2.75rem] text-balance font-semibold leading-[1.05] tracking-tight text-neutral-900 sm:text-[48px]">
          <Trans
            t={t}
            i18nKey="team.title"
            components={{ br: <br /> }}
          />
        </h2>

        <p className="max-w-md text-lg leading-relaxed text-neutral-600 lg:pt-2">
          {t('team.supporting')}
        </p>
      </div>

      <div className="relative grid justify-items-center overflow-clip py-12">
        {slots.map(({ position, itemIndex, offset }) => {
          const member = teamMembers[itemIndex]
          const isActive = offset === 0
          return (
            <div
              key={position}
              inert={Math.abs(offset) > 1}
              style={{ translate: `calc(${offset} * (100% + 24px))` }}
              className={`
                col-start-1 row-start-1 w-full
                sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]
                transition-[translate,scale,opacity] duration-700 ease-out
                motion-reduce:transition-none
                ${isActive ? 'z-10 scale-110 opacity-100' : 'scale-90 opacity-70'}
              `}
            >
              <TeamMemberCard member={member} onSelect={setSelected} />
            </div>
          )
        })}
      </div>

      <div className="mt-8 flex justify-end gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label={t('team.prevAria')}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition hover:bg-neutral-200"
        >
          <ArrowLeft size={20} />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label={t('team.nextAria')}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition hover:bg-neutral-200"
        >
          <ArrowRight size={20} />
        </button>
      </div>

      {selected && (
        <TeamMemberDialog member={selected} onClose={closeDialog} />
      )}
    </section>
  )
}
