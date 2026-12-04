import { useEffect, useRef, useState } from 'react'
import { LINKEDIN_URL, MY_EMAIL, NAV_LINKS, ONLINEJOBS_URL } from '../data'
import { ripple } from '../hooks/effects'
import { ArrowRightIcon, BriefcaseIcon, ClockIcon, CloseIcon, LinkedInIcon, MailIcon, MenuIcon, PinIcon } from './Icons'

export function Logo() {
  return (
    <a href="#home" className="logo">
      <div className="logo-mark"><span></span><span></span><span></span><span></span></div>
      <div>
        <div className="logo-name">Gerald</div>
        <div className="logo-tag">Bookkeeper VA | QuickBooks Online</div>
      </div>
    </a>
  )
}

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <div className="topbar-info">
          <span className="hide-xs">
            <PinIcon />
            Iligan City, Philippines (Remote)
          </span>
          <span className="hide-sm">
            <ClockIcon />
            Available US Eastern Time (EST) hours
          </span>
          <span>
            <MailIcon />
            <a href={`mailto:${MY_EMAIL}`}>{MY_EMAIL}</a>
          </span>
        </div>
        <div className="topbar-social">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href={ONLINEJOBS_URL} target="_blank" rel="noopener noreferrer" aria-label="OnlineJobs.ph profile">
            <BriefcaseIcon />
          </a>
        </div>
      </div>
    </div>
  )
}

export function Nav({ active, scrolled }: { active: string; scrolled: boolean }) {
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const desktopQuery = window.matchMedia('(min-width: 1101px)')
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    desktopQuery.addEventListener('change', handleDesktopChange)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', handleDesktopChange)
    }
  }, [open])

  return (
    <header ref={navRef} className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <Logo />

        <nav className={`menu ${open ? 'open' : ''}`} id="menu" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={link.href === `#${active}` ? 'active' : undefined}
              aria-current={link.href === `#${active}` ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-gold nav-cta" onClick={ripple}>
          Hire Me
          <ArrowRightIcon />
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className="menu-toggle"
          id="menuToggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
