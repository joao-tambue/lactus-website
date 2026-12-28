import { useEffect, useRef } from 'react'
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

interface TeamMemberDialogProps {
  member: TeamMember
  onClose: () => void
}

export function TeamMemberDialog({ member, onClose }: TeamMemberDialogProps) {
  const { t } = useTranslation('home')
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const close = () => dialogRef.current?.close()

  const socials = socialNetworks.flatMap(({ key, label, Icon }) => {
    const href = member.socials[key]
    return href ? [{ key, label, Icon, href }] : []
  })

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="team-member-name"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
      className="
        m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto
        rounded-4xl bg-white text-left shadow-2xl
        transition-[opacity,translate] duration-300 ease-out
        starting:translate-y-6 starting:opacity-0 motion-reduce:transition-none
        backdrop:bg-forest-950/70 backdrop:backdrop-blur-sm
      "
    >
      <div className="relative grid sm:grid-cols-[2fr_3fr]">
        <div className="relative h-64 overflow-hidden bg-[radial-gradient(130%_120%_at_18%_18%,#e9e9e9_0%,#cacacd_45%,#a8a8ac_100%)] sm:h-auto sm:min-h-104">
          <img
            src={member.imageSrc}
            alt={t(`team.members.${member.id}.imageAlt`)}
            className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-full object-contain object-bottom"
          />
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-10">
          <h3
            id="team-member-name"
            className="text-3xl font-semibold leading-tight tracking-tight text-neutral-950"
          >
            {member.name}
          </h3>
          <p className="mt-3 self-start rounded-2xl bg-leaf-200 px-4 py-1.5 text-sm font-medium text-forest-950">
            {t(`team.members.${member.id}.role`)}
          </p>
          <p className="mt-6 text-base leading-relaxed text-ink-700">
            {t(`team.members.${member.id}.bio`)}
          </p>

          {socials.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-3">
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
                    className="flex size-11 items-center justify-center rounded-full bg-forest-950 text-white transition-colors hover:bg-leaf-400 hover:text-forest-950"
                  >
                    <Icon size={22} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="button"
          onClick={close}
          aria-label={t('team.closeAria')}
          className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white text-neutral-950 transition-colors hover:bg-neutral-100"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>
    </dialog>
  )
}
