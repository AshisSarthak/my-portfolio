import { useEffect, useRef, useState } from 'react'
import { career, recognition } from '../data/portfolio'
import { Container, Section, SectionHeading } from '../styles/PortfolioStyles'
import { CareerPanel, Recognition } from '../styles/CareerStyles'

export function Career() {
  const [selectedRole, setSelectedRole] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)

  const rafId = useRef(0)
  const hasInteractedRef = useRef(false)

  useEffect(() => {
    const list = listRef.current
    const indicator = indicatorRef.current
    if (!list || !indicator) return

    const updateIndicator = () => {
      rafId.current = 0
      const buttons = list.querySelectorAll<HTMLButtonElement>('button')
      const activeButton = buttons[selectedRole]
      if (!activeButton) return
      const top = activeButton.offsetTop
      const height = activeButton.offsetHeight
      if (height === 0) return
      indicator.style.transform = `translateY(${top}px)`
      indicator.style.height = `${height}px`
    }

    const scheduleUpdate = () => {
      if (!rafId.current) rafId.current = window.requestAnimationFrame(updateIndicator)
    }

    if (selectedRole !== 0 || hasInteractedRef.current) {
      hasInteractedRef.current = true
      scheduleUpdate()
    }

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => scheduleUpdate()) : null
    observer?.observe(list)
    window.addEventListener('resize', scheduleUpdate, { passive: true })
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', scheduleUpdate)
      if (rafId.current) {
        window.cancelAnimationFrame(rafId.current)
        rafId.current = 0
      }
    }
  }, [selectedRole])

  return (
    <Container>
      <Section id="career">
        <SectionHeading>
          <span className="section-index">Experience</span>
          <h2>A career built in chapters.</h2>
        </SectionHeading>
        <CareerPanel role="region" aria-label="Career index">
          <div className="index-layout">
            <div className="index-list-wrap">
              <span ref={indicatorRef} className="active-indicator" aria-hidden="true" />
              <ol ref={listRef} className="career-entries index-list" aria-label="Career timeline">
                {career.map((item, index) => (
                  <li className="career-entry" key={item.company}>
                    <button
                      type="button"
                      aria-pressed={selectedRole === index}
                      onClick={() => setSelectedRole(index)}
                    >
                      <time>{item.period}</time>
                      <span className="index-company-copy">
                        <span className="company-name">{item.company}</span>
                        <span className="company-role">{item.role}</span>
                      </span>
                      <span className="company-mark">
                        <img src={item.logo} alt="" width={112} height={36} loading="lazy" decoding="async" />
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            {/* Stacked in one CSS Grid cell so panel height never shifts across companies */}
            <div className="detail-stack">
              {career.map((role, index) => {
                const isActive = selectedRole === index
                return (
                  <aside
                    key={role.company}
                    className="index-detail"
                    data-active={isActive}
                    aria-hidden={!isActive}
                    aria-label={isActive ? 'Role overview' : undefined}
                    aria-live={isActive ? 'polite' : undefined}
                  >
                    <div className="detail-logo detail-step step-1">
                      <img
                        src={role.logo}
                        alt={isActive ? `${role.company} logo` : ''}
                        width={152}
                        height={26}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="index-heading detail-step step-2">
                      <h3>{role.company}</h3>
                      <p>{role.role}</p>
                      <div className="index-meta">
                        <time>{role.period}</time>
                        <span>{role.location}</span>
                      </div>
                    </div>
                    <section
                      className="index-overview detail-step step-3"
                      aria-labelledby={isActive ? 'career-overview-title' : undefined}
                    >
                      <h4 id={isActive ? 'career-overview-title' : undefined}>Overview</h4>
                      <p>{role.overview}</p>
                    </section>
                    <ul
                      className="index-highlights detail-step step-4"
                      aria-label={isActive ? 'Role highlights' : undefined}
                    >
                      {role.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                    <ul
                      className="index-focus detail-step step-5"
                      aria-label={isActive ? 'Role focus areas' : undefined}
                    >
                      {role.focus.map((focus) => (
                        <li key={focus}>{focus}</li>
                      ))}
                    </ul>
                  </aside>
                )
              })}
            </div>
          </div>
        </CareerPanel>
        <Recognition aria-label="Recognition">
          {recognition.map((award) => (
            <span key={award}>{award}</span>
          ))}
        </Recognition>
      </Section>
    </Container>
  )
}
