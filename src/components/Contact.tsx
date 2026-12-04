import { useState, type FormEvent } from 'react'
import { FOOTER_SERVICES, LINKEDIN_URL, MY_EMAIL, MY_PHONE, MY_PHONE_LINK, NAV_LINKS, ONLINEJOBS_URL, SERVICE_OPTIONS } from '../data'
import { ripple, useReveal } from '../hooks/effects'
import { ArrowRightIcon, BriefcaseIcon, CalendarIcon, ClockIcon, LinkedInIcon, MailIcon, PhoneIcon, PinIcon } from './Icons'
import { Logo } from './Header'
import { Reveal } from './Reveal'

/* ===================== CTA BAND ===================== */
export function CtaBand() {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-left">
          <div className="cta-icon">
            <CalendarIcon />
          </div>
          <div>
            <h2>Let Us Keep Your Books Clean and Current</h2>
            <p>Book a free discovery call and let us talk about how I can support your business.</p>
          </div>
        </div>
        <div className="cta-buttons">
          <a href="#contact" className="btn btn-gold" onClick={ripple}>
            Book a Discovery Call
            <ArrowRightIcon />
          </a>
          <a href={`mailto:${MY_EMAIL}`} className="btn btn-outline" onClick={ripple}>
            <MailIcon />
            Email Me
          </a>
        </div>
      </div>
    </section>
  )
}

/* ===================== CONTACT ===================== */
// Shows the LinkedIn URL without "https://www." (falls back to a label while the URL is still a placeholder).
const LINKEDIN_LABEL = LINKEDIN_URL.startsWith('http')
  ? LINKEDIN_URL.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
  : 'LinkedIn profile'

interface FormState {
  name: string
  email: string
  business: string
  service: string
  message: string
}

const EMPTY: FormState = { name: '', email: '', business: '', service: SERVICE_OPTIONS[0], message: '' }

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [sent, setSent] = useState(false)
  const [formRef, formVisible] = useReveal<HTMLFormElement>()

  const set = (key: keyof FormState) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  // Opens a Gmail compose window in a new tab with the message filled in. No server is needed.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const subject = 'Bookkeeping Inquiry: ' + form.service
    const body = [
      'Name: ' + form.name,
      'Email: ' + form.email,
      'Business: ' + form.business,
      'Service: ' + form.service,
      '',
      form.message,
    ].join('\r\n')
    const gmailUrl =
      'https://mail.google.com/mail/?view=cm&fs=1' +
      `&to=${encodeURIComponent(MY_EMAIL)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`
    const tab = window.open(gmailUrl, '_blank')
    if (tab) tab.opener = null
    // If a popup blocker stopped the new tab, open Gmail in this tab instead.
    else window.location.href = gmailUrl
    setSent(true)
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <Reveal>
          <div className="eyebrow">Contact</div>
          <h2 className="section-title">Let Us Work Together</h2>
          <div className="title-line"></div>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-info">
            <p>Looking for a reliable bookkeeper for your business, startup, or accounting firm? Send me a message and I will reply within 24 hours.</p>

            <div className="c-item">
              <div className="c-icon"><MailIcon /></div>
              <div><small>Email</small><strong><a href={`mailto:${MY_EMAIL}`}>{MY_EMAIL}</a></strong></div>
            </div>
            <div className="c-item">
              <div className="c-icon"><PhoneIcon /></div>
              <div><small>Phone</small><strong><a href={`tel:${MY_PHONE_LINK}`}>{MY_PHONE}</a></strong></div>
            </div>
            <div className="c-item">
              <div className="c-icon"><LinkedInIcon /></div>
              <div><small>LinkedIn</small><strong><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">{LINKEDIN_LABEL}</a></strong></div>
            </div>
            <div className="c-item">
              <div className="c-icon"><ClockIcon /></div>
              <div><small>Working Hours</small><strong>Mon to Fri, US Eastern Time (EST)</strong></div>
            </div>
            <div className="c-item">
              <div className="c-icon"><PinIcon /></div>
              <div><small>Location</small><strong>Iligan City, Philippines (Remote)</strong></div>
            </div>
          </Reveal>

          <form
            ref={formRef}
            className={`contact-form reveal ${formVisible ? 'visible' : ''}`}
            id="contactForm"
            style={{ transitionDelay: '90ms' }}
            onSubmit={onSubmit}
          >
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" name="name" autoComplete="name" required placeholder="John Smith" value={form.name} onChange={set('name')} />
              </div>
              <div className="field">
                <label htmlFor="email">Your Email</label>
                <input type="email" id="email" name="email" autoComplete="email" required placeholder="john@company.com" value={form.email} onChange={set('email')} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="business">Business Name</label>
              <input type="text" id="business" name="business" autoComplete="organization" placeholder="Smith Landscaping LLC" value={form.business} onChange={set('business')} />
            </div>
            <div className="field">
              <label htmlFor="service">Service Needed</label>
              <select id="service" name="service" value={form.service} onChange={set('service')}>
                {SERVICE_OPTIONS.map((opt) => <option key={opt}>{opt}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required placeholder="Tell me about your business and what you need help with." value={form.message} onChange={set('message')}></textarea>
            </div>
            <button type="submit" className="btn btn-gold" onClick={ripple}>
              Send Message
              <ArrowRightIcon />
            </button>
            <p className="form-msg" id="formMsg" role="status" style={sent ? { display: 'block' } : undefined}>
              Gmail is opening in a new tab. Please press Send to finish.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ===================== FOOTER ===================== */
export function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-about">Accurate, reliable, and organized bookkeeping support for businesses, startups, and accounting firms using QuickBooks Online.</p>
          <div className="footer-social">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
            <a href={ONLINEJOBS_URL} target="_blank" rel="noopener noreferrer" aria-label="OnlineJobs.ph profile"><BriefcaseIcon /></a>
            <a href={`mailto:${MY_EMAIL}`} aria-label="Email"><MailIcon /></a>
          </div>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            {NAV_LINKS.filter((l) => l.href !== '#home').map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Services</h4>
          <ul>
            {FOOTER_SERVICES.map((s) => (
              <li key={s}><a href="#services">{s}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact Me</h4>
          <ul className="f-contact">
            <li><PinIcon />Iligan City, Philippines (Remote)</li>
            <li><MailIcon /><a href={`mailto:${MY_EMAIL}`}>{MY_EMAIL}</a></li>
            <li><PhoneIcon /><a href={`tel:${MY_PHONE_LINK}`}>{MY_PHONE}</a></li>
            <li><ClockIcon />Mon to Fri, US EST hours</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <span>&copy; <span id="year">{new Date().getFullYear()}</span> Gerald | Bookkeeper VA. All Rights Reserved.</span>
          <span>Bookkeeping services only. For tax or legal advice, please consult a licensed CPA.</span>
        </div>
      </div>
    </footer>
  )
}
