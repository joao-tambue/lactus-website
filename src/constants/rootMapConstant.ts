import type { InitiativeId } from "@/data/initiatives"

// Cada raiz termina na página da sua área
export const areaIds: Record<HeroAreaId, InitiativeId> = {
  energy: 'sustainableEnergy',
  health: 'digitalHealth',
  environment: 'environmentalTech',
  iot: 'smartSystems',
}

export type HeroAreaId = 'energy' | 'health' | 'environment' | 'iot'

export const W = 1230
export const H = 300

type Root = {
  id: HeroAreaId
  d: string
  node: { x: number; y: number }
  /** Como a etiqueta se ancora ao nó, para não sair do ecrã nas pontas */
  labelAnchor: string
}

export const roots: Root[] = [
  {
    id: 'energy',
    d: 'M922 4 C922 60 862 82 760 90 L262 110 C182 113 120 140 120 200',
    node: { x: 120, y: 200 },
    labelAnchor: '-translate-x-1/4',
  },
  {
    id: 'health',
    d: 'M922 4 C920 82 880 132 760 140 L522 150 C452 153 420 190 420 250',
    node: { x: 420, y: 250 },
    labelAnchor: '-translate-x-1/2',
  },
  {
    id: 'environment',
    d: 'M922 4 C918 50 900 80 820 95 C742 110 690 130 690 170',
    node: { x: 690, y: 170 },
    labelAnchor: '-translate-x-1/2',
  },
  {
    id: 'iot',
    d: 'M922 4 C930 60 1000 90 1060 110 C1100 125 1110 170 1110 230',
    node: { x: 1110, y: 230 },
    labelAnchor: '-translate-x-3/4',
  },
]

// Raízes finas, só decorativas
export const rootlets = [
  'M560 98 C548 118 540 140 538 160',
  'M330 108 C320 128 300 140 280 146',
  'M640 146 C630 170 612 185 590 192',
  'M1000 90 C1020 118 1050 132 1080 136',
  'M852 87 C862 110 882 128 906 138',
  'M190 124 C170 130 150 128 132 120',
]

export const soilSpecks = [
  [60, 60], [210, 40], [300, 230], [520, 60], [600, 270], [780, 230],
  [880, 190], [980, 270], [1180, 80], [1170, 170], [400, 30], [700, 40],
]

export const pct = (value: number, total: number) => `${(value / total) * 100}%`