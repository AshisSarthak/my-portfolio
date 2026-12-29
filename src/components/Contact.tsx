import { useState } from 'react'
import { profile } from '../data/portfolio'
import { Container, Eyebrow } from '../styles/PortfolioStyles'
import { ContactLinks, CopyButton, Footer, FooterWordmark, PrimaryLink } from '../styles/ContactStyles'
import { ContactBlock } from '../styles/WorkStyles'

export function Contact() {
  const [copied, setCopied] = useState(false)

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

  return (
    <Container>
      <ContactBlock id="contact">
        <div>
          <Eyebrow>Have a product challenge?</Eyebrow>
          <h2>Let&apos;s make the complex feel clear.</h2>
          <ContactLinks aria-label="Ways to get in touch">
            <a href={`mailto:${profile.email}?subject=${encodeURIComponent('Frontend product challenge')}`}>
              {profile.email}
            </a>
            <CopyButton type="button" data-copied={copied} onClick={() => void handleCopyEmail()}>
              {copied ? 'Copied ✓' : 'Copy email'}
            </CopyButton>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume PDF ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a>
            <a href={profile.github} target="_blank" rel="noreferrer">Explore GitHub ↗</a>
          </ContactLinks>
        </div>
        <PrimaryLink href={`mailto:${profile.email}?subject=${encodeURIComponent('Frontend product challenge')}`}>
          Start a conversation <span aria-hidden="true">↗</span>
        </PrimaryLink>
      </ContactBlock>
      <Footer>
        <div className="footer-brand">
          <FooterWordmark href="#top" aria-label={`${profile.name}, return to top`}>
            {profile.name}<span>.</span>
          </FooterWordmark>
          <span className="footer-meta">{profile.role} · {profile.location}</span>
        </div>
        <div className="social-links">
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </Footer>
    </Container>
  )
}
