'use client'

import { useEffect, useState } from 'react'

type ScrollDirection = 'up' | 'down'

export function useScrollDirection(
  initialDirection: ScrollDirection = 'up',
  thresholdPixels = 10,
): ScrollDirection {
  const [scrollDirection, setScrollDirection] =
    useState<ScrollDirection>(initialDirection)

  useEffect(() => {
    let lastScrollY = window.scrollY
    let ticking = false

    const updateScrollDirection = () => {
      const scrollY = window.scrollY
      const distance = scrollY - lastScrollY

      if (Math.abs(distance) < thresholdPixels) {
        ticking = false
        return
      }

      setScrollDirection(distance > 0 ? 'down' : 'up')
      lastScrollY = scrollY > 0 ? scrollY : 0
      ticking = false
    }

    const handleScroll = () => {
      if (ticking) {
        return
      }

      window.requestAnimationFrame(updateScrollDirection)
      ticking = true
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [initialDirection, thresholdPixels])

  return scrollDirection
}
