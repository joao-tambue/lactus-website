export const topics = ['pilot', 'partnership', 'sponsorship', 'other'] as const
export type Topic = (typeof topics)[number]

export const roots = [
  'M120 320 C120 250 90 210 60 170 C40 140 38 110 44 80',
  'M120 320 C126 260 170 230 210 200 C240 178 252 150 250 118',
  'M120 320 C118 280 140 250 150 214',
  'M980 320 C980 262 1010 226 1050 196 C1080 172 1090 140 1086 104',
  'M980 320 C972 270 930 244 900 222',
]
export const rootNodes = [
  [44, 80],
  [250, 118],
  [150, 214],
  [1086, 104],
  [900, 222],
]