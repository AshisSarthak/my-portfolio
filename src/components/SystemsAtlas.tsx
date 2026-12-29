import { useEffect, useState, type PointerEvent } from 'react'
import { atlasAreas } from '../data/atlas'
import { profile } from '../data/portfolio'
import { Container } from '../styles/PortfolioStyles'
import {
  AtlasActions,
  AtlasHero,
  AtlasIntro,
  HeroLead,
  HeroStatus,
  PillarBody,
  PillarColumn,
  PillarDescription,
  PillarLink,
  PillarProgress,
  PillarStrip,
  PillarTrigger,
} from '../styles/AtlasStyles'

const CYCLE_DURATION_MS = 6000

function getIstTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    }).format(new Date())
  } catch {
    return ''
  }
}

export function SystemsAtlas() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [cycleToken, setCycleToken] = useState(0)
  const [paused, setPaused] = useState(false)
  const [copied, setCopied] = useState(false)
  const [localTime, setLocalTime] = useState(getIstTime)
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => setLocalTime(getIstTime()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  function selectArea(index: number) {
    setActiveIndex(index)
    setCycleToken((token) => token + 1)
  }

  function advanceArea() {
    setActiveIndex((current) => (current + 1) % atlasAreas.length)
    setCycleToken((token) => token + 1)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  async function handleCopyEmail() {
    if (!navigator.clipboard?.writeText) return
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked in restricted browser contexts.
    }
  }

  const gridTracks = atlasAreas
    .map((_, index) => (index === activeIndex ? '2.75fr' : '1fr'))
    .join(' ')

  return (
    <Container>
      <AtlasHero id="top">
        <AtlasIntro>
          <div className="hero-copy">
            <HeroStatus>
              <span className="status-role">
                <span className="live-dot" aria-hidden="true" />
                Principal Engineer · UI Architect
              </span>
              <span className="sep" aria-hidden="true" />
              <span>{profile.location}</span>
              {localTime && (
                <>
                  <span className="sep" aria-hidden="true" />
                  <span className="status-time">{localTime} IST</span>
                </>
              )}
            </HeroStatus>
            <HeroLead>I help teams build clear, fast frontend products.</HeroLead>
            <p className="hero-description">{profile.introduction}</p>
            <AtlasActions>
              <a className="primary" href="#work">
                Explore selected work <span className="arrow" aria-hidden="true">↘</span>
              </a>
              <a href="#contact">
                Talk through a challenge <span className="arrow" aria-hidden="true">↗</span>
              </a>
              <button type="button" onClick={() => void handleCopyEmail()} data-copied={copied}>
                {copied ? 'Email copied ✓' : 'Copy email'}
              </button>
            </AtlasActions>
          </div>
        </AtlasIntro>

        <PillarStrip
          role="region"
          aria-label="Core focus areas"
          style={{ ['--pillar-tracks' as string]: gridTracks }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPaused(false)
            }
          }}
          onPointerMove={handlePointerMove}
        >
          {atlasAreas.map((area, index) => {
            const isActive = index === activeIndex
            const isDone = index < activeIndex

            return (
              <PillarColumn
                key={area.id}
                $active={isActive}
                onMouseEnter={() => {
                  if (typeof window.matchMedia === 'function' && window.matchMedia('(min-width: 761px)').matches) {
                    selectArea(index)
                  }
                }}
                onClick={(event) => {
                  if ((event.target as HTMLElement).closest('a, button')) return
                  selectArea(index)
                }}
              >
                <PillarTrigger
                  type="button"
                  $active={isActive}
                  aria-pressed={isActive}
                  aria-controls={`pillar-panel-${area.id}`}
                  onClick={() => selectArea(index)}
                >
                  {area.label}
                </PillarTrigger>

                <PillarBody
                  id={`pillar-panel-${area.id}`}
                  $active={isActive}
                  aria-hidden={!isActive}
                >
                  <PillarDescription>{area.detail}</PillarDescription>
                  <PillarLink
                    href={area.destination}
                    tabIndex={isActive ? 0 : -1}
                  >
                    {area.link} <span aria-hidden="true">↗</span>
                  </PillarLink>
                </PillarBody>

                <PillarProgress
                  aria-hidden="true"
                  $active={isActive}
                  $done={isDone}
                  $paused={paused || reducedMotion}
                  $durationMs={CYCLE_DURATION_MS}
                >
                  <span
                    key={isActive ? `${index}-${cycleToken}` : index}
                    onAnimationEnd={isActive && !reducedMotion ? advanceArea : undefined}
                  />
                </PillarProgress>
              </PillarColumn>
            )
          })}
        </PillarStrip>
      </AtlasHero>
    </Container>
  )
}
