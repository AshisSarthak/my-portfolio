import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { work, type WorkCaseStudy } from '../data/portfolio'
import { lockBodyScroll } from '../utils/scrollLock'
import { Container, Section, SectionHeading } from '../styles/PortfolioStyles'
import {
  AdrButton,
  AdrClose,
  AdrDialog,
  AdrOverlay,
  AdrSection,
  AdrTags,
  CaseStudy,
  CaseStudyCopy,
  CaseStudyIndex,
  CaseStudyList,
  WorkArtwork,
} from '../styles/WorkStyles'
import { WorkArtwork as WorkArtworkIllustration } from './WorkArtwork'

export function SelectedWork() {
  const [activeCase, setActiveCase] = useState<WorkCaseStudy | null>(null)
  const [renderedCase, setRenderedCase] = useState<WorkCaseStudy | null>(null)
  const [dialogVisible, setDialogVisible] = useState(false)
  const [prevCase, setPrevCase] = useState<WorkCaseStudy | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  if (prevCase !== activeCase) {
    setPrevCase(activeCase)
    if (activeCase) {
      setRenderedCase(activeCase)
    } else {
      setDialogVisible(false)
    }
  }

  useEffect(() => {
    if (activeCase) {
      const frame = window.requestAnimationFrame(() => setDialogVisible(true))
      return () => window.cancelAnimationFrame(frame)
    }
    const timer = window.setTimeout(() => setRenderedCase(null), 260)
    return () => window.clearTimeout(timer)
  }, [activeCase])

  function handleCardPointerMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  useEffect(() => {
    if (!activeCase) return
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const unlockScroll = lockBodyScroll()
    closeRef.current?.focus({ preventScroll: true })

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setActiveCase(null)
        return
      }
      if (event.key !== 'Tab') return
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]')
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      unlockScroll()
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus({ preventScroll: true })
    }
  }, [activeCase])

  return (
    <Container>
      <Section id="work">
        <SectionHeading>
          <span className="section-index">Selected work</span>
          <h2>Not just what I built—how I made it better.</h2>
        </SectionHeading>
        <CaseStudyList>
          {work.map((item) => (
            <CaseStudy key={item.id} id={item.id} onPointerMove={handleCardPointerMove}>
              <WorkArtwork>
                <WorkArtworkIllustration type={item.visual} title={item.title} />
              </WorkArtwork>
              <CaseStudyCopy>
                <CaseStudyIndex>{item.category}</CaseStudyIndex>
                <span className="case-org">{item.organization}</span>
                <h3>{item.title}</h3>
                <div className="case-story">
                  <p>
                    <strong>Challenge</strong>
                    {item.challenge}
                  </p>
                  <p>
                    <strong>Approach</strong>
                    {item.description}
                  </p>
                  <p>
                    <strong>Outcome</strong>
                    {item.outcome}
                  </p>
                </div>
                <div className="case-footer">
                  <small>
                    <strong>My role:</strong> {item.contribution}
                    {item.technologies.length > 0 && (
                      <>
                        <br />
                        <strong>Built with:</strong> {item.technologies.join(' · ')}
                      </>
                    )}
                  </small>
                  <AdrButton type="button" onClick={() => setActiveCase(item)}>
                    Read decision note <span aria-hidden="true">↗</span>
                  </AdrButton>
                </div>
              </CaseStudyCopy>
            </CaseStudy>
          ))}
        </CaseStudyList>
      </Section>

      {renderedCase && (
        <AdrOverlay
          data-open={dialogVisible && Boolean(activeCase)}
          data-interactive={Boolean(activeCase)}
          aria-hidden={!activeCase}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveCase(null)
          }}
        >
          <AdrDialog
            ref={dialogRef}
            role={activeCase ? 'dialog' : undefined}
            aria-modal={activeCase ? 'true' : undefined}
            aria-labelledby={activeCase ? 'adr-dialog-title' : undefined}
          >
            <div className="adr-header">
              <div>
                <p className="adr-kicker">
                  ADR · CASE {renderedCase.number} · {renderedCase.organization}
                </p>
                <h3 id="adr-dialog-title">{renderedCase.title}</h3>
              </div>
              <AdrClose ref={closeRef} type="button" onClick={() => setActiveCase(null)}>
                Close ×
              </AdrClose>
            </div>
            <div className="adr-body">
              <AdrTags aria-label="Technologies used">
                {renderedCase.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </AdrTags>
              <AdrSection>
                <h4>Context</h4>
                <p>{renderedCase.challenge}</p>
              </AdrSection>
              <AdrSection>
                <h4>Architectural decision</h4>
                <p>{renderedCase.decision}</p>
              </AdrSection>
              <AdrSection>
                <h4>Key trade-off</h4>
                <p>{renderedCase.tradeoff}</p>
              </AdrSection>
              <AdrSection className="adr-outcome">
                <h4>Outcome</h4>
                <p>{renderedCase.outcome}</p>
              </AdrSection>
            </div>
          </AdrDialog>
        </AdrOverlay>
      )}
    </Container>
  )
}
