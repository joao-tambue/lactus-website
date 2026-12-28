import { useCallback, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const PORTRAIT = 'team-portrait'

function canMorph() {
  return (
    typeof document.startViewTransition === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function useCardMorph<T>() {
  const [selected, setSelected] = useState<T | null>(null)
  const originRef = useRef<HTMLElement | null>(null)
  const isClosingRef = useRef(false)

  const open = useCallback((item: T, origin: HTMLElement) => {
    originRef.current = origin
    isClosingRef.current = false

    const portrait = origin.querySelector('img')
    if (!portrait || !canMorph()) {
      setSelected(item)
      return
    }

    portrait.style.viewTransitionName = PORTRAIT
    const transition = document.startViewTransition(() => {
      portrait.style.viewTransitionName = ''
      flushSync(() => setSelected(item))
    })
    transition.ready.catch(() => undefined)
  }, [])

  const close = useCallback(() => {
    if (isClosingRef.current) return
    isClosingRef.current = true
    const origin = originRef.current

    const unmount = () => {
      flushSync(() => setSelected(null))
      origin?.querySelector('button')?.focus({ preventScroll: true })
    }

    const portrait = origin?.isConnected ? origin.querySelector('img') : null
    if (!portrait || !canMorph()) {
      unmount()
      return
    }

    const transition = document.startViewTransition(() => {
      unmount()
      portrait.style.viewTransitionName = PORTRAIT
    })
    transition.ready.catch(() => undefined)
    void transition.finished.finally(() => {
      portrait.style.viewTransitionName = ''
    })
  }, [])

  return { selected, open, close }
}
