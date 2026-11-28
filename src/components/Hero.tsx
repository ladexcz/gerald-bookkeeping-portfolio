import { CHECKLIST, HERO_FEATURES } from '../data'
import { ripple } from '../hooks/effects'
import { ArrowRightIcon, CheckIcon, CircleChevronIcon } from './Icons'

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container">
        <div className="hero-copy">
          <div className="eyebrow">Accurate Books. Confident Decisions.</div>
          <h1>Bookkeeping Support That Keeps Your <em>Numbers Clear.</em></h1>
          <p className="lead">
            I am a Bookkeeper Virtual Assistant trained in QuickBooks Online. I help businesses, startups, and accounting firms keep clean, reconciled, and up-to-date books so they can make confident decisions.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-gold" onClick={ripple}>
              Book a Discovery Call
              <ArrowRightIcon />
            </a>
            <a href="#services" className="btn btn-outline" onClick={ripple}>
              My Services
              <CircleChevronIcon />
            </a>
          </div>

          <div className="hero-features">
            {HERO_FEATURES.map(({ icon: Icon, title, text }) => (
              <div className="hero-feature" key={title}>
                <div className="icon-circle">
                  <Icon />
                </div>
                <div>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Month-end snapshot card */}
        <div className="snapshot">
          <div className="snapshot-head">
            <h3>Month-End Close Checklist</h3>
            <span className="pill">Sample</span>
          </div>
          <div className="snapshot-sub">What a finished month looks like when I handle your books</div>

          {CHECKLIST.map((item, i) => (
            <div className="check-row" key={item} style={{ animationDelay: `${600 + i * 180}ms` }}>
              <span className="label">
                <span className="tick"><CheckIcon /></span>
                {item}
              </span>
              <span className="status">Done</span>
            </div>
          ))}

          <div className="snapshot-total">
            <div>
              <small>Uncategorized transactions</small>
              <strong>0</strong>
            </div>
            <div className="diff">
              <small>Reconciliation difference</small>
              $0.00
            </div>
          </div>
          <p className="snapshot-note">Sample checklist for illustration only.</p>
        </div>
      </div>
    </section>
  )
}
