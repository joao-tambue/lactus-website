import { useLayoutEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import {
  FacebookLogo,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
} from '@phosphor-icons/react'
import { CloseIcon } from '@/components/icons'
import type { TeamMember } from '@/types/types'

const socialNetworks = [
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedinLogo },
  { key: 'instagram', label: 'Instagram', Icon: InstagramLogo },
  { key: 'facebook', label: 'Facebook', Icon: FacebookLogo },
  { key: 'github', label: 'GitHub', Icon: GithubLogo },
] as const

const reveal =
  'transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-y-5 starting:opacity-0 motion-reduce:transition-none'

interface TeamMemberDialogProps {
  member: TeamMember
  onClose: () => void
}

export function TeamMemberDialog({ member, onClose }: TeamMemberDialogProps) {
  const { t } = useTranslation('home')
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const [firstName, ...otherNames] = member.name.split(' ')

  const socials = socialNetworks.flatMap(({ key, label, Icon }) => {
    const href = member.socials[key]
    return href ? [{ key, label, Icon, href }] : []
  })

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="team-member-name"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClose={onClose}
      onClick={(event) => {
        if (!(event.target as Element).closest('[data-team-card]')) onClose()
      }}
      className="
        h-dvh max-h-none w-full max-w-none overflow-y-auto bg-transparent text-left
        backdrop:bg-white/75 backdrop:backdrop-blur-xl
      "
    >
      <div className="grid min-h-full place-items-center px-4 pb-6 pt-16 sm:px-8 sm:pt-24">
        <div
          data-team-card
          className="
            relative grid w-full max-w-md rounded-[2.25rem] bg-white p-3
            shadow-[0_50px_100px_-30px_rgba(0,63,46,0.28),0_12px_32px_-16px_rgba(0,63,46,0.12)]
            ring-1 ring-forest-950/5 [view-transition-name:team-card]
            md:max-w-4xl md:grid-cols-[5fr_7fr] md:rounded-[2.75rem]
          "
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t('team.closeAria')}
            className="
              absolute right-6 top-6 z-10 flex size-11 items-center justify-center rounded-full
              bg-white text-neutral-950 transition-colors hover:bg-forest-950 hover:text-white
              focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-leaf-400
              md:bg-neutral-100
            "
          >
            <CloseIcon className="size-5" />
          </button>

          <div className="relative -mt-12 h-84 md:-mt-20 md:h-140">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 top-12 rounded-[1.75rem] bg-linear-to-b from-[#f3f7ee] to-leaf-200 md:top-20 md:rounded-[2.25rem]"
            />
            <img
              src={member.imageSrc}
              alt={t(`team.members.${member.id}.imageAlt`)}
              className="absolute inset-x-0 bottom-0 mx-auto h-full w-auto object-cover object-bottom [view-transition-name:team-portrait] md:w-full md:rounded-b-[2.25rem]"
            />
          </div>

          <div className="flex flex-col justify-between gap-8 px-4 pb-6 pt-7 md:gap-12 md:px-10 md:pb-8 md:pt-10">
            <div className={`${reveal} delay-150`}>
              <h3
                id="team-member-name"
                className="text-[2.75rem] font-semibold leading-[0.95] tracking-[-0.035em] text-neutral-950 md:pr-10 md:text-[4rem]"
              >
                {firstName}
                <span className="block text-forest-700">{otherNames.join(' ')}</span>
              </h3>
              <p className="mt-5 flex items-baseline gap-2.5 text-base font-medium text-neutral-950 md:text-lg">
                <span className="size-2 shrink-0 -translate-y-px rounded-full bg-leaf-400" aria-hidden="true" />
                {t(`team.members.${member.id}.role`)}
              </p>
            </div>

            <div className={`${reveal} delay-250`}>
              <p className="max-w-md text-pretty text-lg leading-relaxed text-ink-700 md:text-xl md:leading-relaxed">
                {t(`team.members.${member.id}.bio`)}
              </p>

              {socials.length > 0 && (
                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {socials.map(({ key, label, Icon, href }) => (
                    <li key={key}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t('team.socialAria', {
                          network: label,
                          name: member.name,
                        })}
                        className="
                          flex h-11 items-center gap-2 rounded-full border border-line-200 pl-3.5 pr-5
                          text-sm font-medium text-neutral-950 transition-colors
                          hover:border-forest-950 hover:bg-forest-950 hover:text-white
                          focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-leaf-400
                        "
                      >
                        <Icon size={20} />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}
