// SPDX-License-Identifier: MIT
import { nextTick, onBeforeUnmount, onMounted } from 'vue'

/**
 * Bidirectional scroll-reveal composable:
 * animates `[data-reveal]` elements smoothly when scrolling both downward and upward.
 */
export function useScrollReveal(): void {
  let observer: IntersectionObserver | null = null

  onMounted(async () => {
    await nextTick()
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (targets.length === 0) return

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      for (const el of targets) {
        el.classList.add('wnx-reveal-visible')
      }
      return
    }

    // Set initial direction based on position relative to current viewport
    const vh = window.innerHeight || 800
    for (const el of targets) {
      const rect = el.getBoundingClientRect()
      if (rect.top < vh * 0.96 && rect.bottom > 0) {
        el.classList.add('wnx-reveal-visible')
      } else {
        el.dataset.revealDir = rect.bottom <= 0 ? 'up' : 'down'
      }
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement
          if (entry.isIntersecting) {
            el.classList.add('wnx-reveal-visible')
          } else {
            el.classList.remove('wnx-reveal-visible')
            // Position-based direction so scrolling back UP animates from above
            // and scrolling DOWN animates from below
            el.dataset.revealDir = entry.boundingClientRect.top < 0 ? 'up' : 'down'
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -6% 0px',
      },
    )

    for (const el of targets) {
      observer.observe(el)
    }
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
  })
}
