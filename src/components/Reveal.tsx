import { useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { useReveal } from '../hooks/effects'

interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode
  /** Stagger delay in milliseconds (only applied to the entrance, not to later hover effects). */
  delay?: number
  /** Render function that receives `true` once the block is on screen (used by skill bars and counters). */
  render?: (visible: boolean) => ReactNode
}

/** A div that fades/slides in when it scrolls into view (the original `.reveal` behaviour). */
export function Reveal({ children, delay = 0, className = '', style, render, onTransitionEnd, ...rest }: RevealProps) {
  const [ref, visible] = useReveal<HTMLDivElement>()
  const [settled, setSettled] = useState(false)
  const merged: CSSProperties = { ...style, transitionDelay: delay && !settled ? `${delay}ms` : undefined }

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} ${settled ? 'settled' : ''} ${className}`.replace(/\s+/g, ' ').trim()}
      style={merged}
      onTransitionEnd={(e) => {
        if (visible && e.target === e.currentTarget && e.propertyName === 'opacity') setSettled(true)
        onTransitionEnd?.(e)
      }}
      {...rest}
    >
      {render ? render(visible) : children}
    </div>
  )
}

/** An <img> that hides itself if the file is missing (replaces the inline onerror). */
export function OptionalImage({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      onError={(e) => {
        e.currentTarget.style.display = 'none'
      }}
    />
  )
}
