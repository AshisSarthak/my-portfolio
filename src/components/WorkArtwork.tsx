interface WorkArtworkProps {
  type: string
  title: string
}

export function WorkArtwork({ type, title }: WorkArtworkProps) {
  if (type === 'banking-team') {
    return (
      <svg
        viewBox="0 0 400 220"
        role="img"
        aria-label={`${title}: banking module and frontend team illustration`}
      >
        <text className="art-heading" x="24" y="24">CORE BANKING VERTICAL</text>
        <rect className="art-boundary" x="20" y="34" width="360" height="168" rx="10" />

        {/* Vertical feature slices */}
        <rect className="art-frame" x="36" y="50" width="98" height="58" rx="7" />
        <rect className="art-frame-accent" x="151" y="50" width="98" height="58" rx="7" />
        <rect className="art-frame" x="266" y="50" width="98" height="58" rx="7" />

        <circle className="art-accent" cx="50" cy="66" r="3.5" />
        <text className="art-label" x="60" y="70">Accounts</text>
        <rect className="art-skeleton" x="48" y="81" width="54" height="4" rx="2" />
        <rect className="art-skeleton" x="48" y="91" width="72" height="4" rx="2" />

        <circle className="art-accent" cx="165" cy="66" r="3.5" />
        <text className="art-label-accent" x="175" y="70">Guarantees</text>
        <rect className="art-skeleton" x="163" y="81" width="66" height="4" rx="2" />
        <rect className="art-skeleton" x="163" y="91" width="48" height="4" rx="2" />

        <circle className="art-accent" cx="280" cy="66" r="3.5" />
        <text className="art-label" x="290" y="70">Transfers</text>
        <rect className="art-skeleton" x="278" y="81" width="58" height="4" rx="2" />
        <rect className="art-skeleton" x="278" y="91" width="74" height="4" rx="2" />

        {/* Clean vertical connectors */}
        <path className="art-wire" d="M85 108 V128 M200 108 V128 M315 108 V128" />
        <circle className="art-dot art-dot-v" cx="85" cy="108" r="3" />
        <circle className="art-dot art-dot-v art-delay-1" cx="200" cy="108" r="3" />
        <circle className="art-dot art-dot-v art-delay-2" cx="315" cy="108" r="3" />

        {/* Typed GraphQL contract layer */}
        <rect className="art-frame-accent" x="36" y="128" width="328" height="32" rx="7" />
        <text className="art-label-accent" x="200" y="148" textAnchor="middle">
          GraphQL · Typed Contracts
        </text>

        {/* FSD foundation */}
        <path className="art-wire" d="M200 160 V172" />
        <rect className="art-frame" x="92" y="172" width="216" height="20" rx="5" />
        <text className="art-caption" x="200" y="185" textAnchor="middle">
          Feature-Sliced Design · 4–5 Engineers
        </text>
      </svg>
    )
  }

  if (type === 'architecture') {
    return (
      <svg
        viewBox="0 0 400 220"
        role="img"
        aria-label={`${title}: frontend monorepo with independent feature modules, shared UI components, and a GraphQL data layer`}
      >
        <text className="art-heading" x="24" y="24">FRONTEND MONOREPO</text>
        <rect className="art-boundary" x="20" y="34" width="360" height="92" rx="10" />
        <text className="art-caption" x="36" y="51">FEATURE PACKAGES</text>

        <rect className="art-frame" x="36" y="60" width="98" height="52" rx="7" />
        <rect className="art-frame" x="151" y="60" width="98" height="52" rx="7" />
        <rect className="art-frame" x="266" y="60" width="98" height="52" rx="7" />

        <text className="art-label" x="85" y="79" textAnchor="middle">Dashboard</text>
        <rect className="art-skeleton" x="50" y="88" width="44" height="4" rx="2" />
        <rect className="art-skeleton" x="50" y="97" width="68" height="4" rx="2" />

        <text className="art-label" x="200" y="79" textAnchor="middle">Insights</text>
        <rect className="art-skeleton" x="165" y="88" width="56" height="4" rx="2" />
        <rect className="art-skeleton" x="165" y="97" width="40" height="4" rx="2" />

        <text className="art-label" x="315" y="79" textAnchor="middle">Workspace</text>
        <rect className="art-skeleton" x="280" y="88" width="50" height="4" rx="2" />
        <rect className="art-skeleton" x="280" y="97" width="70" height="4" rx="2" />

        {/* Orthogonal bus */}
        <path className="art-wire" d="M85 112 V140 H315 V112 M200 112 V140 M114 140 V156 M286 140 V156" />
        <circle className="art-dot art-dot-bus-left" cx="85" cy="112" r="3" />
        <circle className="art-dot art-dot-bus-right" cx="315" cy="112" r="3" />

        <circle className="art-accent" cx="114" cy="156" r="3.5" />
        <circle className="art-accent" cx="286" cy="156" r="3.5" />

        <rect className="art-frame-accent" x="36" y="156" width="156" height="44" rx="7" />
        <rect className="art-frame" x="208" y="156" width="156" height="44" rx="7" />

        <text className="art-label-accent" x="114" y="175" textAnchor="middle">Shared UI · MUI</text>
        <text className="art-caption" x="114" y="190" textAnchor="middle">Design system primitives</text>

        <text className="art-label" x="286" y="175" textAnchor="middle">GraphQL Layer</text>
        <text className="art-caption" x="286" y="190" textAnchor="middle">Typed data & caching</text>
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 400 220"
      role="img"
      aria-label={`${title}: collaborative engineering illustration`}
    >
      <text className="art-heading" x="24" y="24">DELIVERY WORKFLOW & GUARDRAILS</text>
      <rect className="art-boundary" x="20" y="34" width="360" height="168" rx="10" />

      {/* 3 stage pipeline */}
      <rect className="art-frame" x="34" y="64" width="94" height="68" rx="8" />
      <rect className="art-frame-accent" x="153" y="64" width="94" height="68" rx="8" />
      <rect className="art-frame" x="272" y="64" width="94" height="68" rx="8" />

      <circle className="art-soft" cx="81" cy="84" r="7" />
      <circle className="art-accent" cx="81" cy="84" r="2.8" />
      <text className="art-label" x="81" y="106" textAnchor="middle">Scaffold</text>
      <text className="art-caption" x="81" y="120" textAnchor="middle">AI-assisted</text>

      <circle className="art-soft" cx="200" cy="84" r="7" />
      <circle className="art-accent" cx="200" cy="84" r="2.8" />
      <text className="art-label-accent" x="200" y="106" textAnchor="middle">Review</text>
      <text className="art-caption" x="200" y="120" textAnchor="middle">Arch & UX gates</text>

      <circle className="art-soft" cx="319" cy="84" r="7" />
      <circle className="art-accent" cx="319" cy="84" r="2.8" />
      <text className="art-label" x="319" y="106" textAnchor="middle">Ship</text>
      <text className="art-caption" x="319" y="120" textAnchor="middle">A11y & security</text>

      {/* Directional connectors */}
      <path className="art-wire" d="M128 98 H153 M247 98 H272" />
      <path className="art-wire-accent" d="M148 94 L153 98 L148 102 M267 94 L272 98 L267 102" />
      <circle className="art-dot art-dot-h" cx="128" cy="98" r="3" />
      <circle className="art-dot art-dot-h art-delay-h" cx="247" cy="98" r="3" />

      {/* Shared foundation bar */}
      <path className="art-wire" d="M81 132 V154 M200 132 V154 M319 132 V154" />
      <rect className="art-frame" x="34" y="154" width="332" height="32" rx="7" />
      <text className="art-caption" x="200" y="174" textAnchor="middle">
        FSD Conventions · Shared Docs · Quality Standards
      </text>
    </svg>
  )
}
