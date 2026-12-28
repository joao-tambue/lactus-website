import { useCallback, useState } from 'react'

interface UseCarouselOptions {
  itemCount: number
  initialIndex?: number
  buffer?: number
}

export interface CarouselSlot {
  position: number
  itemIndex: number
  offset: number
}

export function useCarousel({
  itemCount,
  initialIndex = 0,
  buffer = 4,
}: UseCarouselOptions) {
  const [position, setPosition] = useState(initialIndex)

  const next = useCallback(() => setPosition((current) => current + 1), [])
  const prev = useCallback(() => setPosition((current) => current - 1), [])

  const slots: CarouselSlot[] =
    itemCount === 0
      ? []
      : Array.from({ length: buffer * 2 + 1 }, (_, i) => {
          const offset = i - buffer
          const slotPosition = position + offset
          return {
            position: slotPosition,
            itemIndex: ((slotPosition % itemCount) + itemCount) % itemCount,
            offset,
          }
        })

  return { slots, next, prev }
}
