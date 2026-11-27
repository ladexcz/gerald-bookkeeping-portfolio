import { useEffect, useRef, useState, type MouseEvent, type RefObject } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Becomes true (once) when the element scrolls into view. Mirrors the original IntersectionObserver. */
export function useReveal<T extends HTMLElement>(threshold = 0.15): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, visible]
}

/** Scroll position helpers: progress (0..1), the active section id, and whether we've scrolled past `offset`. */
export function useScrollState(sectionIds: string[]) {
  const [state, setState] = useState({ progress: 0, active: 'home', scrollY: 0 })

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      let current = sectionIds[0] ?? 'home'
      sectionIds.forEach((id) => {
        const sec = document.getElementById(id)
        if (sec && y >= sec.offsetTop - 120) current = id
      })
      // At the very bottom the last section may be too short to reach the threshold.
      if (max > 0 && y >= max - 2) current = sectionIds[sectionIds.length - 1] ?? current
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
      setState((prev) =>
        prev.progress === progress && prev.active === current && prev.scrollY === y
          ? prev
          : { progress, active: current, scrollY: y },
      )
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [sectionIds])

  return state
}

/**
 * Counts up the leading number of a label (e.g. "5+", "₱1M+") when `start` becomes true.
 * The final text is always exactly the original label.
 */
export function useCountUp(label: string, start: boolean, duration = 1400): string {
  const match = label.match(/^(\D*)(\d+)(.*)$/)
  const [text, setText] = useState(match ? `${match[1]}0${match[3]}` : label)

  useEffect(() => {
    if (!match) return
    if (!start) return
    if (prefersReducedMotion()) {
      setText(label)
      return
    }
    const [, prefix, num, suffix] = match
    const target = Number(num)
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setText(`${prefix}${Math.round(target * eased)}${suffix}`)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, label, duration])

  return match ? text : label
}

/** Mouse handlers for a subtle 3D tilt + spotlight glow that follows the cursor. */
export function tiltHandlers(maxDeg = 6) {
  return {
    onMouseMove(e: MouseEvent<HTMLElement>) {
      if (prefersReducedMotion()) return
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      el.style.setProperty('--mx', `${x * 100}%`)
      el.style.setProperty('--my', `${y * 100}%`)
      el.style.setProperty('--rx', `${(0.5 - y) * maxDeg}deg`)
      el.style.setProperty('--ry', `${(x - 0.5) * maxDeg}deg`)
    },
    onMouseLeave(e: MouseEvent<HTMLElement>) {
      const el = e.currentTarget
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    },
  }
}

/** Click handler that spawns a ripple inside a `.btn`. */
export function ripple(e: MouseEvent<HTMLElement>) {
  if (prefersReducedMotion()) return
  const btn = e.currentTarget
  const r = btn.getBoundingClientRect()
  const size = Math.max(r.width, r.height) * 2
  const span = document.createElement('span')
  span.className = 'ripple'
  span.style.width = span.style.height = `${size}px`
  span.style.left = `${e.clientX - r.left - size / 2}px`
  span.style.top = `${e.clientY - r.top - size / 2}px`
  btn.appendChild(span)
  span.addEventListener('animationend', () => span.remove())
}
