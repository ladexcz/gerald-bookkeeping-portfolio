import { CERTIFICATIONS, EDUCATION, JOBS, SERVICES, SKILL_BARS, STATS, STEPS, TAG_GROUPS, TOOLS, WORKS, type Cred, type Stat } from '../data'
import { ripple, tiltHandlers, useCountUp } from '../hooks/effects'
import { ArrowRightIcon, ImageIcon } from './Icons'
import { OptionalImage, Reveal } from './Reveal'

const STAGGER = 90
const tilt = tiltHandlers()

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="section-title">{title}</h2>
      <div className="title-line"></div>
    </div>
  )
}

/* ===================== SERVICES ===================== */
export function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <Reveal className="services-top">
          <SectionHeading eyebrow="What I Do" title="Bookkeeping Services for Growing Businesses" />
          <div>
            <p>From daily transaction recording to month-end reports, I keep your QuickBooks Online file clean, accurate, and ready for your CPA at tax time.</p>
            <a href="#contact" className="link-gold">Let us talk about your needs
              <ArrowRightIcon width={14} height={14} />
            </a>
          </div>
        </Reveal>

        <div className="service-grid">
          {SERVICES.map(({ icon: Icon, title, text, items }, i) => (
            <Reveal className="service-card tilt" key={title} delay={(i % 3) * STAGGER} {...tilt}>
              <div className="service-icon">
                <Icon />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul>
                {items.map((li) => <li key={li}>{li}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ===================== ABOUT ===================== */
function StatItem({ stat, visible }: { stat: Stat; visible: boolean }) {
  const value = useCountUp(stat.value, visible)
  const Icon = stat.icon
  return (
    <div className="stat">
      <Icon />
      <div><strong>{value}</strong><span>{stat.label}</span></div>
    </div>
  )
}

export function About() {
  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <Reveal className="about-card">
          <div className="about-photo">
            {/* EDIT: put your photo in public/images named profile.jpg.
                If no photo is found, your initial is shown instead. */}
            <div className="initials">G</div>
            <OptionalImage src="images/profile.jpg" alt="Gerald, Bookkeeper VA" />
          </div>
          <div className="about-text">
            <div className="eyebrow" style={{ marginBottom: 8 }}>About Me</div>
            <h3>More Than Just Data Entry</h3>
            <p>I am Gerald, a Bookkeeper VA from the Philippines. For over 5 years, I handled the funds of a local government youth council as SK Treasurer, recording receipts and disbursements, preparing financial reports, and supporting COA audits.</p>
            <p>Today, I bring that same care and accuracy to businesses, startups, and accounting firms using QuickBooks Online.</p>
            <a href="#experience" className="btn btn-gold" onClick={ripple}>
              View My Experience
              <ArrowRightIcon />
            </a>
          </div>
        </Reveal>

        <Reveal
          className="stats"
          delay={STAGGER}
          render={(visible) => STATS.map((s) => <StatItem key={s.label} stat={s} visible={visible} />)}
        />
      </div>
    </section>
  )
}

/* ===================== SKILLS ===================== */
export function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow="My Skills" title="Skills I Bring to Your Business" />
        </Reveal>

        <div className="skills-grid">
          <Reveal
            className="skill-bars"
            render={(visible) =>
              SKILL_BARS.map((s, i) => (
                <div className="skill" key={s.name}>
                  <div className="skill-top"><span>{s.name}</span><span>{s.note}</span></div>
                  <div className="bar">
                    <div style={{ width: visible ? s.width : 0, transitionDelay: `${i * 120}ms` }}></div>
                  </div>
                </div>
              ))
            }
          />

          <Reveal className="skill-tags" delay={STAGGER}>
            {TAG_GROUPS.map((group) => (
              <div key={group.title}>
                <h4>{group.title}</h4>
                <div className="tags">
                  {group.tags.map((tag) => (
                    <span className={`tag ${group.gold ? 'gold' : ''}`.trim()} key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ===================== PORTFOLIO ===================== */
export function Portfolio() {
  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <Reveal className="portfolio-top">
          <SectionHeading eyebrow="My Work" title="Portfolio and Work Samples" />
          <p>Samples of QuickBooks Online work I completed during my bookkeeping training. Each sample shows a real bookkeeping task from start to finish.</p>
        </Reveal>

        <div className="portfolio-grid">
          {WORKS.map((w, i) => (
            <Reveal className="work-card tilt" key={w.file} delay={(i % 3) * STAGGER} {...tilt}>
              <div className="work-img">
                <div><ImageIcon />Add screenshot: {w.file}</div>
                <OptionalImage src={`images/${w.file}`} alt={w.alt} />
              </div>
              <div className="work-body">
                <span className="cat">{w.cat}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="portfolio-note">All samples come from training practice files. No real client data is shown.</p>
      </div>
    </section>
  )
}

/* ===================== EXPERIENCE ===================== */
function CredCard({ title, creds }: { title: string; creds: Cred[] }) {
  return (
    <Reveal className="cred-card">
      <h3>{title}</h3>
      {creds.map(({ icon: Icon, title: t, lines }) => (
        <div className="cred" key={t}>
          <Icon />
          <div>
            <strong>{t}</strong>
            <span>
              {lines.map((line, i) => (
                <span key={line}>{i > 0 && <br />}{line}</span>
              ))}
            </span>
          </div>
        </div>
      ))}
    </Reveal>
  )
}

export function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow="Experience and Education" title="My Background" />
        </Reveal>

        <div className="exp-grid">
          <div className="timeline">
            {JOBS.map((job) => (
              <Reveal className="t-item" key={job.title}>
                <span className="t-date">{job.date}</span>
                <h3>{job.title}</h3>
                <div className="t-org">{job.org}</div>
                <ul>
                  {job.items.map((li) => <li key={li}>{li}</li>)}
                </ul>
                {job.value && (
                  <div className="t-skill"><strong>Bookkeeping value:</strong> {job.value}</div>
                )}
              </Reveal>
            ))}
          </div>

          <div>
            <CredCard title="Training and Certifications" creds={CERTIFICATIONS} />
            <CredCard title="Education" creds={EDUCATION} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ===================== HOW I WORK ===================== */
export function Process() {
  return (
    <section className="process">
      <div className="container">
        <Reveal className="process-top">
          <SectionHeading eyebrow="How I Work" title="A Simple Process You Can Trust" />
          <p>I follow your company's bookkeeping policies and accounting method. Your financial data stays private and secure at all times.</p>
        </Reveal>

        <div className="process-grid">
          {STEPS.map((step, i) => (
            <Reveal className="step" key={step.num} delay={i * STAGGER}>
              <div className="step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ===================== TOOLS ===================== */
export function Tools() {
  return (
    <div className="tools">
      <div className="container">
        <p>TOOLS I WORK WITH</p>
        <div className="tools-row">
          {TOOLS.map(({ icon: Icon, name }) => (
            <span className="tool" key={name}><Icon />{name}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
