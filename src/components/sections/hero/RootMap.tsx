import { useTranslation } from 'react-i18next'
import { Link } from '@tanstack/react-router'
import { areaSlug } from '@/data/areas'
import { areaIds, H, pct, rootlets, roots, soilSpecks, W } from '@/constants/rootMapConstant'

export function RootMap({ showPulses }: { showPulses: boolean }) {
  const { t } = useTranslation('home')

  return (
    <div className="relative hidden md:block">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full overflow-visible"
        role="img"
        aria-label={t('hero.rootsAria')}
      >
        <g fill="#c7d8b7" fillOpacity="0.12">
          {soilSpecks.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" />
          ))}
        </g>

        <g fill="none" stroke="#c7d8b7" strokeOpacity="0.18" strokeWidth="1.5" strokeLinecap="round">
          {rootlets.map((d) => (
            <path key={d} d={d} data-rootlet />
          ))}
        </g>

        <g fill="none" stroke="#93e14a" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round">
          {roots.map((root) => (
            <path key={root.id} id={`hero-root-${root.id}`} d={root.d} data-root />
          ))}
        </g>

        {/* Pulsos de energia: da origem para cada área */}
        {showPulses && (
          <g fill="#d7ffb1">
            {roots.map((root, index) => (
              <circle key={root.id} r="3.5">
                <animateMotion
                  dur="3.2s"
                  begin={`${1.8 + index * 0.6}s`}
                  repeatCount="indefinite"
                  path={root.d}
                />
              </circle>
            ))}
          </g>
        )}

        <ellipse cx="922" cy="6" rx="14" ry="6" fill="#93e14a" />

        {roots.map((root) => (
          <g key={root.id} data-node>
            <circle cx={root.node.x} cy={root.node.y} r="14" fill="#93e14a" fillOpacity="0.15" />
            <circle cx={root.node.x} cy={root.node.y} r="6.5" fill="#93e14a" />
          </g>
        ))}
      </svg>

      {roots.map((root) => (
        <Link
          key={root.id}
          to="/areas/$areaId"
          params={{ areaId: areaSlug(areaIds[root.id]) }}
          data-node-label
          style={{ left: pct(root.node.x, W), top: pct(root.node.y, H) }}
          className={`absolute mt-6 whitespace-nowrap rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/15 backdrop-blur-sm transition-colors hover:bg-leaf-400 hover:text-forest-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf-400 ${root.labelAnchor}`}
        >
          {t(`hero.areas.${root.id}`)}
        </Link>
      ))}
    </div>
  )
}

/** Versão mobile: um tronco vertical com as quatro áreas como ramos. */
export function RootList() {
  const { t } = useTranslation('home')

  return (
    <ul
      className="relative ml-5.5 flex flex-col gap-6 border-l-2 border-leaf-400/45 py-8 pl-8 md:hidden"
      aria-label={t('hero.rootsAria')}
    >
      {roots.map((root) => (
        <li key={root.id} className="relative" data-node-label>
          <span
            className="absolute -left-8 top-3 h-0.5 w-6 bg-leaf-400/45"
            aria-hidden="true"
          />
          <span
            className="absolute -left-2.5 top-2 size-3 rounded-full bg-leaf-400 ring-4 ring-forest-950"
            aria-hidden="true"
          />
          <Link
            to="/areas/$areaId"
            params={{ areaId: areaSlug(areaIds[root.id]) }}
            className="ml-4 text-lg font-medium text-white transition-colors hover:text-leaf-400"
          >
            {t(`hero.areas.${root.id}`)}
          </Link>
        </li>
      ))}
    </ul>
  )
}
