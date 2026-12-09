import { useState } from 'react'
import { ArrowRight, Scale } from 'lucide-react'
import { Link } from 'react-router-dom'

type Option = {
  name: string
  purpose: string
  strengths: string[]
  limits: string[]
  fits: string[]
}

type Comparison = {
  id: string
  category: string
  title: string
  a: Option
  b: Option
  tradeoff: string
}

const comparisons: Comparison[] = [
  {
    id: 'react-angular',
    category: 'Frontend',
    title: 'React vs Angular',
    a: {
      name: 'React',
      purpose: 'A UI library for composing interfaces from components, usually with additional routing and state tools.',
      strengths: ['Large ecosystem and hiring pool', 'Flexible architecture and rendering targets', 'Strong fit for product teams iterating quickly'],
      limits: ['More architectural decisions are left to the team', 'Tooling choices can fragment without conventions', 'Requires discipline around state and performance'],
      fits: ['Product interfaces with evolving requirements', 'Teams that want to choose their own stack', 'Web and React Native product surfaces'],
    },
    b: {
      name: 'Angular',
      purpose: 'An opinionated application framework with routing, dependency injection and forms built into the core.',
      strengths: ['Coherent conventions across large teams', 'Batteries-included structure', 'Strong TypeScript and enterprise tooling support'],
      limits: ['Steeper framework-specific learning curve', 'Less flexible if the ecosystem does not fit', 'Upgrade discipline matters across long-lived apps'],
      fits: ['Large, form-heavy enterprise applications', 'Organisations standardising on one frontend framework', 'Teams that value built-in structure'],
    },
    tradeoff: 'React optimises for flexibility; Angular optimises for an integrated framework. The better choice depends on team conventions, hiring and how much architecture you want to own.',
  },
  {
    id: 'aws-azure',
    category: 'Cloud',
    title: 'AWS vs Azure',
    a: {
      name: 'AWS',
      purpose: 'A broad cloud platform spanning compute, storage, data, networking and managed services.',
      strengths: ['Very broad service catalogue', 'Mature ecosystem and documentation', 'Strong startup and internet-scale patterns'],
      limits: ['Service breadth can create complexity and cost drift', 'Identity and networking need deliberate design', 'Pricing requires active governance'],
      fits: ['Cloud-native products wanting broad managed services', 'Teams already fluent in AWS', 'Workloads needing specialised infrastructure options'],
    },
    b: {
      name: 'Azure',
      purpose: 'Microsoft’s cloud platform with deep integration into its identity, productivity and enterprise estate.',
      strengths: ['Strong Microsoft 365 and Entra ID integration', 'Familiar to many enterprise IT teams', 'Good hybrid and Windows workload support'],
      limits: ['Service naming and maturity vary across areas', 'Cost and governance still require dedicated ownership', 'Some patterns are shaped by Microsoft conventions'],
      fits: ['Microsoft-centred enterprises', 'Hybrid estates and directory integration', 'Teams with existing Azure governance'],
    },
    tradeoff: 'Choose the platform your team can operate safely and that fits existing identity, data and procurement constraints. Both can host serious production systems.',
  },
  {
    id: 'sql-nosql',
    category: 'Data',
    title: 'SQL vs NoSQL',
    a: {
      name: 'Relational SQL',
      purpose: 'Structured tables with schemas, constraints and transactional guarantees.',
      strengths: ['Clear integrity and relationships', 'Powerful querying and reporting', 'Well-understood transactions and recovery'],
      limits: ['Schema changes require migration discipline', 'Horizontal scale can need more design', 'Poor fit for rapidly shifting document shapes'],
      fits: ['Transactions and business records', 'Reporting and relational data', 'Systems where correctness is central'],
    },
    b: {
      name: 'NoSQL',
      purpose: 'A family of non-relational stores shaped around documents, keys, graphs or wide columns.',
      strengths: ['Flexible document or key access patterns', 'Horizontal scaling options', 'Good fit for specific access patterns and high write volume'],
      limits: ['Consistency and query trade-offs vary by database', 'Data modelling is access-pattern-led', 'Weaker ad hoc relational reporting in many cases'],
      fits: ['Event, document or key-value workloads', 'Access patterns known in advance', 'Polyglot systems with a relational core elsewhere'],
    },
    tradeoff: '“NoSQL” is not one technology. Model the access patterns and consistency requirements first; relational databases remain a strong default for transactional business data.',
  },
  {
    id: 'python-java',
    category: 'Backend',
    title: 'Python vs Java',
    a: {
      name: 'Python',
      purpose: 'A concise general-purpose language with a strong data, AI and automation ecosystem.',
      strengths: ['Fast to read and iterate', 'Excellent AI, data and scripting libraries', 'Strong fit for glue and analysis work'],
      limits: ['Runtime performance needs care in some workloads', 'Packaging and environment discipline matters', 'Large systems need deliberate typing and structure'],
      fits: ['Data and AI services', 'Automation and integration work', 'Products where iteration speed matters'],
    },
    b: {
      name: 'Java',
      purpose: 'A mature, statically typed language and JVM ecosystem built for long-lived server systems.',
      strengths: ['Strong performance and mature tooling', 'Explicit types across large codebases', 'Deep enterprise and transaction ecosystem'],
      limits: ['More ceremony for small services', 'Slower exploratory iteration', 'Framework and dependency complexity if unmanaged'],
      fits: ['Large transactional services', 'Long-lived enterprise platforms', 'Teams with established JVM operations'],
    },
    tradeoff: 'Language choice is a team and workload decision, not a ranking. Both can build reliable services; the surrounding platform and maintainability matter more than the syntax.',
  },
  {
    id: 'monolith-microservices',
    category: 'Architecture',
    title: 'Monolithic vs Microservices',
    a: {
      name: 'Monolith',
      purpose: 'One deployable application with internal modules and a shared runtime.',
      strengths: ['Simple deployment and local development', 'Straightforward transactions', 'Lower operational overhead early'],
      limits: ['Boundaries can erode without discipline', 'Scaling is often all-or-nothing', 'Large teams can contend in one codebase'],
      fits: ['Early products and unclear domain boundaries', 'Small teams optimising for speed', 'Workloads with strong transactional coupling'],
    },
    b: {
      name: 'Microservices',
      purpose: 'Independently deployable services organised around bounded business capabilities.',
      strengths: ['Independent scaling and deployment', 'Clear team and ownership boundaries', 'Failure isolation when designed well'],
      limits: ['Distributed systems complexity', 'Cross-service data consistency is harder', 'Requires mature observability and platform work'],
      fits: ['Clearly separated domains at scale', 'Multiple teams needing independent delivery', 'Systems with proven operational maturity'],
    },
    tradeoff: 'Start with the simplest architecture that preserves clear boundaries. Microservices add operational cost; they are a response to organisational and scaling pressure, not a default maturity badge.',
  },
]

export function TechnologyDecisionLab() {
  const [active, setActive] = useState(comparisons[0].id)
  const selected = comparisons.find(item => item.id === active) ?? comparisons[0]

  return (
    <section className="decision-lab section-pad" id="decisions" aria-labelledby="decision-title">
      <div className="section-kicker">
        <span>TECHNOLOGY DECISION LAB</span>
        <span>NEUTRAL COMPARISONS · CONTEXT FIRST</span>
      </div>

      <div className="decision-head">
        <h2 id="decision-title">
          There is rarely
          <br />
          <em>one right answer.</em>
        </h2>
        <p>
          Five common technology choices, compared by purpose, strengths, limits and fit. These are
          decision aids for a conversation — not universal rankings or procurement advice.
        </p>
      </div>

      <div className="decision-layout">
        <div className="decision-tabs" role="tablist" aria-label="Technology comparisons">
          {comparisons.map(item => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === active}
              className={item.id === active ? 'is-active' : undefined}
              onClick={() => setActive(item.id)}
            >
              <span>{item.category}</span>
              <b>{item.title}</b>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="decision-panel" role="tabpanel" aria-live="polite">
          <div className="decision-panel-head">
            <span className="eyebrow">{selected.category.toUpperCase()} / COMPARISON</span>
            <h3>{selected.title}</h3>
          </div>

          <div className="decision-columns">
            {[selected.a, selected.b].map((option, index) => (
              <article className="decision-option" key={option.name}>
                <div className="decision-option-head">
                  <span>{index === 0 ? 'A' : 'B'}</span>
                  <h4>{option.name}</h4>
                </div>
                <p>{option.purpose}</p>
                <div>
                  <span className="decision-label">STRENGTHS</span>
                  <ul>{option.strengths.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
                <div>
                  <span className="decision-label">LIMITATIONS</span>
                  <ul>{option.limits.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
                <div>
                  <span className="decision-label">TYPICAL FIT</span>
                  <ul>{option.fits.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>

          <div className="decision-tradeoff">
            <Scale size={17} aria-hidden="true" />
            <div>
              <span className="decision-label">THE TRADE-OFF</span>
              <p>{selected.tradeoff}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="decision-foot">
        <p>
          Technology choices are shaped by existing systems, team capability, regulation and
          operating constraints. Aetheron does not claim one stack is universally superior.
        </p>
        <Link to="/studio" className="text-link">
          Turn a direction into a brief <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  )
}
