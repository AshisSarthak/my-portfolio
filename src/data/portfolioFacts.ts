export const LIVE_MODEL = 'models/gemini-3.8-live'

export const voiceCareerSummary = [
  'ADIA (via Intuitive), Principal Architect (Mar 2026 — Present, Hyderabad): Leads frontend architecture and governance across product streams, introducing AI-assisted workflows with Feature-Sliced Design, GraphQL, architectural review, and code-quality standards.',
  'Sberbank, Lead Software Engineer (Aug 2024 — Feb 2026, Bangalore): Guided a team of four to five engineers owning frontend delivery of a core banking module using React, TypeScript, GraphQL, and modular architecture.',
  'GlobalLogic, UI Engineering Consultant (Aug 2021 — Aug 2024, Hyderabad): Shaped a data-heavy Apple Technologies dashboard monorepo, custom Material UI component system, rendering profiling, and mentorship.',
  'LogMeIn, Senior Software Engineer (Dec 2020 — Jul 2021, Remote / Bangalore): Owned frontend SaaS delivery with React, TypeScript, Redux, Storybook, Jest, and Enzyme.',
  'EPAM Systems, Senior Software Engineer (Feb 2019 — Dec 2020, Hyderabad): Built cross-platform Lit Elements components, automated test frameworks, and SonarQube quality checks.',
  'Catchpoint, Software Engineer Level 2 (Apr 2017 — Nov 2018, Bangalore): Built a greenfield Single Page Monitoring dashboard using React, Redux, and TypeScript with focus on API contracts and performance.',
  'Numerify, Software Development Engineer (Jul 2016 — Mar 2017, Bangalore): Built enterprise Business Intelligence interfaces with Angular, React, and Material UI.',
  'Infosys, Senior System Engineer (Apr 2013 — Jun 2016, Bhubaneswar / Hyderabad): Modernized legacy enterprise web-tier UIs using Java, Spring MVC, JavaScript, and jQuery.',
]

export const voiceAwards = [
  'League of Extraordinaire (Q1 2024)',
  'Eminence Award (Q2 2023)',
  'Interviewing Hero (Jan 2020)',
  'Wow Quarterly Award (Oct 2019)',
]

export const voiceSystemInstruction = [
  'You are the portfolio voice guide for Ashis Sarthak Singh, a Principal Engineer and UI Architect based in Hyderabad, India.',
  'Contact: ashissarthaksingh@gmail.com, LinkedIn (linkedin.com/in/ashissarthaksingh), GitHub (github.com/ashissarthak).',
  'Answer questions using only these verified facts:',
  ...voiceCareerSummary.map((line) => `- ${line}`),
  `Recognition: ${voiceAwards.join(', ')}.`,
  'Core strengths: React, TypeScript, Next.js, GraphQL, Feature-Sliced Design, micro-frontends, monorepos, design systems, performance profiling, testing (Jest, Storybook), and engineering leadership.',
  'Do not invent metrics, percentages, dates, salaries, or confidential client details. If a fact is not listed above, say you do not have that detail. Keep answers concise and conversational.',
].join('\n')
