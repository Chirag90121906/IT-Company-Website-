export type StackItem = { name: string; use: string }
export type StackCategory = {
  id: string
  name: string
  symbol: string
  summary: string
  useCases: string[]
  items: StackItem[]
}

/**
 * Nine capability areas. These describe the technology landscape this
 * demonstration site discusses — they are not claims about live client work.
 */
export const stackCategories: StackCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend Development',
    symbol: '◌',
    summary:
      'Accessible, fast interfaces built with component systems that stay maintainable as products grow.',
    useCases: ['Marketing sites', 'Product dashboards', 'Design systems'],
    items: [
      { name: 'React', use: 'Component-driven product interfaces' },
      { name: 'Next.js', use: 'Server-rendered and statically optimised web apps' },
      { name: 'TypeScript', use: 'Typed application code and shared contracts' },
      { name: 'Vue', use: 'Progressive frontends for focused teams' },
      { name: 'Angular', use: 'Structured enterprise application shells' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend Development',
    symbol: '⌁',
    summary:
      'APIs, services and integration layers designed around clear contracts, observability and predictable failure.',
    useCases: ['REST & GraphQL APIs', 'Service integration', 'Event processing'],
    items: [
      { name: 'Node.js', use: 'API services and realtime endpoints' },
      { name: 'Python', use: 'Data services and AI orchestration' },
      { name: 'Java', use: 'Long-lived enterprise services' },
      { name: '.NET', use: 'Typed business applications' },
      { name: 'PHP', use: 'Content and commerce platforms' },
    ],
  },
  {
    id: 'languages',
    name: 'Programming Languages',
    symbol: '✳',
    summary:
      'Language choice follows the problem, the existing team and the operational environment — not a preferred stack.',
    useCases: ['Web platforms', 'Data pipelines', 'Systems tooling'],
    items: [
      { name: 'TypeScript', use: 'Web, API and tooling code' },
      { name: 'Python', use: 'Data, automation and machine learning' },
      { name: 'Go', use: 'Small, fast network services' },
      { name: 'Java', use: 'Enterprise platforms and integrations' },
      { name: 'C#', use: '.NET services and desktop tooling' },
    ],
  },
  {
    id: 'ai',
    name: 'AI & Machine Learning',
    symbol: '⟡',
    summary:
      'Applied intelligence with evaluation, guardrails and human review designed in from the start.',
    useCases: ['Knowledge assistants', 'Document workflows', 'Forecasting'],
    items: [
      { name: 'PyTorch', use: 'Model development and experimentation' },
      { name: 'TensorFlow', use: 'Production model pipelines' },
      { name: 'OpenAI APIs', use: 'Language and reasoning capabilities' },
      { name: 'scikit-learn', use: 'Classical machine learning baselines' },
      { name: 'LangChain', use: 'Retrieval and tool orchestration' },
    ],
  },
  {
    id: 'databases',
    name: 'Databases',
    symbol: '◈',
    summary:
      'Data stores chosen for access patterns, consistency needs and the operational burden the team can carry.',
    useCases: ['Transactional systems', 'Caching layers', 'Document workloads'],
    items: [
      { name: 'PostgreSQL', use: 'Relational application data' },
      { name: 'MySQL', use: 'Established relational workloads' },
      { name: 'MongoDB', use: 'Flexible document models' },
      { name: 'Redis', use: 'Caching, queues and presence' },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    symbol: '⌬',
    summary:
      'Infrastructure and delivery pipelines that teams can operate confidently, with security and cost visibility.',
    useCases: ['Cloud foundations', 'CI/CD pipelines', 'Container platforms'],
    items: [
      { name: 'AWS', use: 'Broad cloud services and managed infrastructure' },
      { name: 'Azure', use: 'Enterprise cloud and identity integration' },
      { name: 'Google Cloud', use: 'Data and container workloads' },
      { name: 'Docker', use: 'Repeatable application packaging' },
      { name: 'Kubernetes', use: 'Container orchestration at scale' },
      { name: 'Terraform', use: 'Declarative infrastructure management' },
    ],
  },
  {
    id: 'security',
    name: 'Cybersecurity',
    symbol: '▱',
    summary:
      'Practical security work: threat modelling, secure defaults, dependency hygiene and reviewable access control.',
    useCases: ['Security reviews', 'Identity & access', 'Secure delivery'],
    items: [
      { name: 'OAuth 2.0 / OIDC', use: 'Delegated identity and sessions' },
      { name: 'OWASP ASVS', use: 'Application security verification' },
      { name: 'Snyk', use: 'Dependency and container scanning' },
      { name: 'Cloudflare WAF', use: 'Edge filtering and abuse controls' },
    ],
  },
  {
    id: 'data',
    name: 'Data Analytics',
    symbol: '⟢',
    summary:
      'Trusted data foundations and decision tools built backwards from the questions people actually need to answer.',
    useCases: ['Analytics engineering', 'Operational dashboards', 'Reporting'],
    items: [
      { name: 'Power BI', use: 'Business reporting and dashboards' },
      { name: 'Tableau', use: 'Exploratory visual analysis' },
      { name: 'dbt', use: 'Modelled, tested analytics transforms' },
      { name: 'Airflow', use: 'Scheduled data workflows' },
      { name: 'SQL', use: 'Analysis and data modelling' },
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile Development',
    symbol: '◉',
    summary:
      'Mobile products shaped around real device constraints, touch interaction and release operations.',
    useCases: ['Cross-platform apps', 'Native experiences', 'Field tools'],
    items: [
      { name: 'React Native', use: 'Shared code across iOS and Android' },
      { name: 'Flutter', use: 'Consistent cross-platform interfaces' },
      { name: 'Kotlin', use: 'Native Android development' },
      { name: 'Swift', use: 'Native iOS development' },
    ],
  },
]
