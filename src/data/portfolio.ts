import { appPath } from '../paths'

export const profile = {
  name: 'Ashis Sarthak Singh',
  role: 'Principal Engineer & UI Architect',
  email: 'ashissarthaksingh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ashissarthaksingh',
  github: 'https://github.com/ashissarthak',
  location: 'Hyderabad, India',
  resumeUrl: appPath('/ashis-sarthak-singh-resume.pdf'),
  canonicalUrl: 'https://ashis-sarthak.pages.dev',
  introduction:
    'I lead frontend architecture and build dependable, accessible product experiences. My work brings design, engineering, and product teams together to make complex software feel clear and fast.',
}

export interface WorkCaseStudy {
  number: string
  id: string
  category: string
  organization: string
  title: string
  challenge: string
  description: string
  decision: string
  tradeoff: string
  outcome: string
  contribution: string
  technologies: string[]
  visual: 'banking-team' | 'architecture' | 'collaboration'
}

export const work: WorkCaseStudy[] = [
  {
    number: '01',
    id: 'case-sberbank',
    category: 'Engineering leadership',
    organization: 'Sberbank',
    title: 'Leading end-to-end delivery of a banking module.',
    challenge:
      'Deliver a responsive banking experience as one vertical in a core enterprise platform, while keeping frontend and backend work aligned.',
    description:
      'Owned frontend delivery of a banking module within a core enterprise platform, guiding a team of four to five engineers across the vertical. Delivered responsive experiences with React, TypeScript, and GraphQL, while establishing modular architecture and frontend-backend integration patterns.',
    decision:
      'Adopted Feature-Sliced Design (FSD) with explicit public APIs per slice and typed GraphQL contracts shared between frontend and backend squads.',
    tradeoff:
      'More upfront discipline around slice boundaries and code reviews in exchange for fewer cross-team regressions as features expanded.',
    outcome:
      'Shipped responsive, high-performance banking experiences, established repeatable integration patterns for the vertical, and grew engineers through reviews and mentorship.',
    contribution: 'Module ownership · Frontend team leadership · Architecture',
    technologies: ['React', 'TypeScript', 'GraphQL', 'Feature-Sliced Design'],
    visual: 'banking-team',
  },
  {
    number: '02',
    id: 'case-apple',
    category: 'Platform architecture',
    organization: 'GlobalLogic · Apple Technologies',
    title: 'A modular frontend foundation for a complex dashboard.',
    challenge:
      'Make a data-heavy dashboard monorepo easier to evolve without sacrificing a consistent experience across product modules.',
    description:
      'Led module delivery and helped shape the architecture of a data-heavy dashboard monorepo. Focused on modular boundaries, rendering profiling, custom Material UI primitives, and a consistent experience across the product.',
    decision:
      'Separated domain feature packages from a shared Material UI component layer, backed by systematic runtime and asset profiling.',
    tradeoff:
      'Incremental refactoring inside a live monorepo moved more cautiously than a rewrite, but kept product teams shipping without disruption.',
    outcome:
      'Improved modularity and visual consistency across the dashboard, with profiling and shared UI patterns supporting ongoing module delivery.',
    contribution: 'Architecture · Module delivery · Performance',
    technologies: ['React', 'TypeScript', 'Monorepos', 'Material UI'],
    visual: 'architecture',
  },
  {
    number: '03',
    id: 'case-adia',
    category: 'Engineering enablement',
    organization: 'ADIA (via Intuitive)',
    title: 'Helping teams deliver frontend work faster with guardrails.',
    challenge:
      'Speed up frontend scaffolding and feature delivery across streams while preserving UI/UX principles, security, and long-term maintainability.',
    description:
      'Introduced AI-assisted workflows across frontend streams to speed up scaffolding and delivery while maintaining architecture review, UX, and code-quality standards.',
    decision:
      'Paired structured AI-assisted development workflows with Feature-Sliced Design conventions, GraphQL patterns, mandatory architecture reviews, and shared documentation.',
    tradeoff:
      'Keeping lightweight human review checkpoints added deliberate gates so faster scaffolding never degraded accessibility, security, or code clarity.',
    outcome:
      'Accelerated scaffolding and day-to-day frontend execution across streams under consistent governance and quality practices.',
    contribution: 'AI workflows · Technical governance · Mentorship',
    technologies: ['AI-assisted development', 'Feature-Sliced Design', 'GraphQL'],
    visual: 'collaboration',
  },
]

export const career = [
  {
    company: 'ADIA (via Intuitive)',
    logo: appPath('/company-logos/adia.svg'),
    role: 'Principal Architect',
    period: 'Mar 2026 — Present',
    location: 'Hyderabad, Telangana',
    overview:
      'Leads frontend architecture and governance across product streams, introducing AI-assisted workflows while protecting design quality, security, and long-term maintainability.',
    highlights: [
      'Introduced AI-assisted workflows across frontend streams to speed up scaffolding and delivery while maintaining architecture review, UX, and code-quality standards.',
      'Established modular frontend patterns with Feature-Sliced Design and GraphQL.',
      'Set architectural review, documentation, and code-quality practices across teams.',
    ],
    focus: ['Frontend architecture', 'AI-assisted workflows', 'Technical governance'],
  },
  {
    company: 'Sberbank',
    logo: appPath('/company-logos/sberbank.svg'),
    role: 'Lead Software Engineer',
    period: 'Aug 2024 — Feb 2026',
    location: 'Bangalore, Karnataka',
    overview:
      'Led frontend execution from initial design through production for core banking experiences, combining modular engineering with responsive, data-rich interfaces.',
    highlights: [
      'Guided four to five engineers shipping interactive banking dashboards with React, TypeScript, and GraphQL.',
      'Improved data visualization and responsiveness across key user flows.',
      'Aligned frontend implementation against architecture and performance standards.',
    ],
    focus: ['Engineering leadership', 'Banking platforms', 'React · GraphQL'],
  },
  {
    company: 'GlobalLogic',
    logo: appPath('/company-logos/globallogic.svg'),
    role: 'UI Engineering Consultant',
    period: 'Aug 2021 — Aug 2024',
    location: 'Hyderabad, Telangana',
    overview:
      'Shaped a complex Apple Technologies dashboard monorepo, improving modularity, rendering performance, and consistency across enterprise interfaces.',
    highlights: [
      'Led module delivery and architecture for a data-heavy dashboard ecosystem.',
      'Profiled rendering and tuned assets and runtime code for faster page loads.',
      'Unified custom Material UI components and mentored engineering peers.',
    ],
    focus: ['Platform architecture', 'Monorepos', 'Performance'],
  },
  {
    company: 'LogMeIn',
    logo: appPath('/company-logos/logmein.svg'),
    role: 'Senior Software Engineer',
    period: 'Dec 2020 — Jul 2021',
    location: 'Remote / Bangalore',
    overview:
      'Owned frontend delivery for business-critical SaaS features, balancing reusable product UI with reliable testing and release quality.',
    highlights: [
      'Built product features using React, TypeScript, Redux, and Storybook.',
      'Expanded automated testing with Jest and Enzyme to reduce regressions.',
      'Reinforced code health through reviews and consistent engineering practices.',
    ],
    focus: ['SaaS product engineering', 'React · Redux', 'Automated testing'],
  },
  {
    company: 'EPAM Systems',
    logo: appPath('/company-logos/epam.svg'),
    role: 'Senior Software Engineer',
    period: 'Feb 2019 — Dec 2020',
    location: 'Hyderabad, Telangana',
    overview:
      'Built reusable web components and partnered with product teams to turn enterprise requirements into maintainable, testable frontend work.',
    highlights: [
      'Developed cross-platform UI components with Lit Elements.',
      'Worked with product owners to clarify scope, complexity, and delivery dependencies.',
      'Created automated test frameworks and tracked quality with SonarQube.',
    ],
    focus: ['Component engineering', 'Lit Elements', 'Quality systems'],
  },
  {
    company: 'Catchpoint',
    logo: appPath('/company-logos/catchpoint.svg'),
    role: 'Software Engineer, Level 2',
    period: 'Apr 2017 — Nov 2018',
    location: 'Bangalore, Karnataka',
    overview:
      'Developed a greenfield Single Page Monitoring dashboard and improved the performance and reliability of its data-driven user experience.',
    highlights: [
      'Built monitoring interfaces with React, Redux, TypeScript, and JavaScript.',
      'Partnered with backend engineers on API contracts, schema bottlenecks, and CORS issues.',
      'Used performance data to improve rendering and client-side load paths.',
    ],
    focus: ['Monitoring dashboards', 'Frontend performance', 'API integration'],
  },
  {
    company: 'Numerify',
    logo: appPath('/company-logos/numerify.png'),
    role: 'Software Development Engineer',
    period: 'Jul 2016 — Mar 2017',
    location: 'Bangalore, Karnataka',
    overview:
      'Created interactive interfaces for an enterprise Business Intelligence product, strengthening analytical workflows and frontend stability.',
    highlights: [
      'Built BI experiences with Angular, React, JavaScript, and Material UI.',
      'Diagnosed and resolved systemic UI issues across analytical views.',
      'Improved full-stack integration and stabilized data rendering.',
    ],
    focus: ['Business intelligence', 'Data visualization', 'Angular · React'],
  },
  {
    company: 'Infosys',
    logo: appPath('/company-logos/infosys.svg'),
    role: 'Senior System Engineer',
    period: 'Apr 2013 — Jun 2016',
    location: 'Bhubaneswar / Hyderabad',
    overview:
      'Built and maintained web-tier features for enterprise applications, modernizing legacy interfaces and improving client-side responsiveness.',
    highlights: [
      'Developed with Java, Spring MVC, JavaScript, jQuery, and HTML/CSS.',
      'Refactored legacy presentation scripts to resolve user-experience bottlenecks.',
      'Reduced client-side processing latency while working in Agile teams.',
    ],
    focus: ['Enterprise applications', 'Java · Spring MVC', 'UI modernization'],
  },
]

export const recognition = [
  'League of Extraordinaire · Q1 2024',
  'Eminence Award · Q2 2023',
  'Interviewing Hero · Jan 2020',
  'Wow Quarterly Award · Oct 2019',
]
