import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/siteContent'

const principles = [
  ['Intent', 'Start with the decision the business needs to make, not the technology it could buy.'],
  ['System', 'Design the smallest coherent system that changes what the team can actually do.'],
  ['Evidence', 'Test the uncertain parts early. Let what survives contact with reality set the direction.'],
]

const thinkingSteps = [
  {
    label: 'Understanding',
    title: 'Find the real constraint.',
    copy: 'We map the decision, handoff or system that is limiting the business. The first answer is rarely the useful one; the constraint behind it usually is.',
    note: 'Discovery / research / stakeholder interviews',
  },
  {
    label: 'Engineering',
    title: 'Make the path explicit.',
    copy: 'Architecture, sequence and ownership are agreed before the build accelerates. The plan should be legible to the people who will operate it after launch.',
    note: 'Architecture / delivery planning / quality',
  },
  {
    label: 'Intelligence',
    title: 'Apply judgement, not novelty.',
    copy: 'Data and AI earn their place only where they improve a decision or remove repeatable work. Evaluation, guardrails and human review are part of the design.',
    note: 'Data foundations / applied AI / evaluation',
  },
  {
    label: 'Innovation',
    title: 'Test before you commit.',
    copy: 'The uncertain parts get a short, honest experiment. We keep what works, discard what does not, and avoid turning a promising idea into an expensive assumption.',
    note: 'Prototypes / experiments / production readiness',
  },
]

const capabilities = [
  {
    slug: 'custom-software',
    title: 'Custom software',
    copy: 'Operational systems shaped around how your teams decide, hand over and deliver.',
  },
  {
    slug: 'artificial-intelligence',
    title: 'Applied intelligence',
    copy: 'Models with evaluation, guardrails and a credible route into everyday work.',
  },
  {
    slug: 'cloud-devops',
    title: 'Cloud and platform',
    copy: 'Foundations that stay observable, secure and economical as demand changes.',
  },
  {
    slug: 'data-analytics',
    title: 'Data and decisions',
    copy: 'A traceable path from raw events to conclusions people can defend.',
  },
  {
    slug: 'digital-transformation',
    title: 'Transformation',
    copy: 'A sequenced move from legacy constraints to a workable target state.',
  },
]

const workSummaries: Record<string, string> = {
  'northstar-care': 'A role-aware care workspace that keeps context close to the decision.',
  'forma-finance': 'A wealth experience that turns a fragmented journey into a clear narrative.',
  'terra-atlas': 'A map-led data platform that makes provenance part of the story.',
}

const reasons = [
  {
    number: '01',
    title: 'Senior judgement stays close.',
    copy: 'The people who shape the proposal remain close to the decisions and the build. Less translation, fewer surprises.',
  },
  {
    number: '02',
    title: 'Designed for the second year.',
    copy: 'We optimise for the team that will own the system after launch, not for the polish of a one-off demonstration.',
  },
  {
    number: '03',
    title: 'Trade-offs are named early.',
    copy: 'Cost, risk and compromise are discussed in language the business can use, while there is still room to choose.',
  },
]

function Philosophy() {
  return (
    <section id="philosophy" className="home-philosophy section-pad" aria-labelledby="home-philosophy-title">
      <div className="section-kicker">
        <span>01 / THE PREMISE</span>
        <span>INTENT BEFORE OUTPUT</span>
      </div>
      <div className="home-philosophy-grid">
        <h2 id="home-philosophy-title">
          Technology should make an organisation <em>more itself.</em>
        </h2>
        <div className="home-philosophy-copy">
          <p className="home-philosophy-lede">
            Most systems ask people to adapt to software. We start from the opposite direction: the decisions a business
            needs to make, the work its teams already do, and the constraints it cannot ignore.
          </p>
          <p>
            Then we build the smallest coherent system that changes what is possible — and leave the organisation more
            capable of the next move, not more dependent on the last one.
          </p>
        </div>
      </div>
      <div className="home-philosophy-frame" aria-label="Our working premise: intent, system, evidence">
        <span className="home-frame-label">WORKING PREMISE</span>
        {principles.map(([label, copy], index) => (
          <div className="home-frame-item" key={label}>
            <span>{String(index + 1).padStart(2, '0')} / {label.toUpperCase()}</span>
            <p>{copy}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Thinking() {
  const [active, setActive] = useState(0)
  const step = thinkingSteps[active]

  return (
    <section id="thinking" className="home-thinking section-pad" aria-labelledby="home-thinking-title">
      <div className="section-kicker">
        <span>02 / HOW WE THINK</span>
        <span>FOUR DISCIPLINES, ONE LINE OF REASONING</span>
      </div>
      <div className="home-thinking-head">
        <h2 id="home-thinking-title">
          Four disciplines.
          <br />
          <em>One line of reasoning.</em>
        </h2>
        <p>
          Good work is not a sequence of departments. It is a continuous argument between what the business needs, what
          the technology allows and what the evidence supports.
        </p>
      </div>
      <div className="home-thinking-body">
        <div className="home-thinking-tabs" role="tablist" aria-label="How we think">
          {thinkingSteps.map((item, index) => (
            <button
              key={item.label}
              type="button"
              role="tab"
              id={`thinking-tab-${index}`}
              aria-selected={active === index}
              aria-controls="thinking-panel"
              className={active === index ? 'is-active' : undefined}
              onClick={() => setActive(index)}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item.label}
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div
          className="home-thinking-panel"
          id="thinking-panel"
          role="tabpanel"
          aria-labelledby={`thinking-tab-${active}`}
          key={step.label}
        >
          <span className="home-thinking-index" aria-hidden="true">{String(active + 1).padStart(2, '0')}</span>
          <p className="eyebrow">{step.note}</p>
          <h3>{step.title}</h3>
          <p>{step.copy}</p>
          <Link className="text-link" to="/process">
            See how an engagement runs <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}

function Capabilities() {
  return (
    <section id="capabilities" className="home-capabilities section-pad" aria-labelledby="home-capabilities-title">
      <div className="section-kicker">
        <span>03 / SELECTED CAPABILITIES</span>
        <span>DEPTH WHERE IT COUNTS</span>
      </div>
      <div className="home-section-head">
        <h2 id="home-capabilities-title">
          A short list.
          <br />
          <em>Deep work.</em>
        </h2>
        <p>
          We keep the homepage brief. Each capability has a dedicated page for scope, methods and the questions worth
          asking before work begins.
        </p>
      </div>
      <div className="home-capability-list">
        {capabilities.map((item, index) => (
          <Link key={item.slug} className="home-capability-row" to={`/services/${item.slug}`}>
            <span className="home-capability-n">{String(index + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>
      <Link className="text-link home-section-more" to="/services">
        Compare all capabilities <ArrowRight size={15} />
      </Link>
    </section>
  )
}

function FeaturedWork() {
  return (
    <section id="work" className="home-work section-pad" aria-labelledby="home-work-title">
      <div className="section-kicker">
        <span>04 / FEATURED CONCEPTS</span>
        <span>FICTIONAL DEMONSTRATION WORK</span>
      </div>
      <div className="home-section-head">
        <h2 id="home-work-title">
          Ideas, made
          <br />
          <em>legible.</em>
        </h2>
        <p>
          Three compact previews of how we frame a problem and shape a product. The full case studies stay on the Work
          page, where the detail belongs.
        </p>
      </div>
      <div className="home-work-grid">
        {projects.slice(0, 3).map((project) => (
          <Link className="home-work-card" key={project.slug} to={`/work/${project.slug}`}>
            <div className={`home-work-art ${project.tone}`} aria-hidden="true">
              <span className="home-work-ring" />
              <span className="home-work-symbol">{project.symbol}</span>
              <span className="home-work-industry">{project.industry}</span>
            </div>
            <div className="home-work-meta">
              <span>{project.category}</span>
              <h3>{project.name}</h3>
              <p>{workSummaries[project.slug]}</p>
              <span className="home-work-link">View case study <ArrowRight size={14} /></span>
            </div>
          </Link>
        ))}
      </div>
      <div className="home-work-foot">
        <span>Illustrative concepts only. No client relationship or measured outcome is implied.</span>
        <Link className="text-link" to="/work">
          All concepts <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  )
}

function LabSpotlight() {
  return (
    <section id="lab" className="home-lab section-pad" aria-labelledby="home-lab-title">
      <div className="section-kicker">
        <span>05 / INNOVATION LAB</span>
        <span>ONE EXPERIMENT, NOT A CATALOGUE</span>
      </div>
      <div className="home-lab-layout">
        <div className="home-lab-copy">
          <h2 id="home-lab-title">
            A model you can <em>question.</em>
          </h2>
          <p>
            The Lab’s neural network explorer makes a small inference path visible: where confidence comes from, where it
            thins out, and why a plausible answer still needs a human judgement.
          </p>
          <Link className="button button-outline" to="/lab">
            Open the Lab <ArrowUpRight size={16} />
          </Link>
          <span className="home-lab-note">Interactive simulation · not a client deployment</span>
        </div>
        <div className="home-lab-visual" aria-hidden="true">
          <div className="home-lab-head">
            <span>NEURAL NETWORK EXPLORER</span>
            <span>SIM / 01</span>
          </div>
          <svg viewBox="0 0 420 320" role="presentation">
            <g className="home-lab-links">
              {[62, 120, 178, 236, 294].map((y) => (
                <g key={y}>
                  <line x1="74" y1={y} x2="210" y2="82" />
                  <line x1="74" y1={y} x2="210" y2="160" />
                  <line x1="74" y1={y} x2="210" y2="238" />
                  <line x1="210" y1="82" x2="346" y2={y} />
                  <line x1="210" y1="160" x2="346" y2={y} />
                  <line x1="210" y1="238" x2="346" y2={y} />
                </g>
              ))}
            </g>
            {[62, 120, 178, 236, 294].map((y) => (
              <circle key={`in-${y}`} className="home-lab-node" cx="74" cy={y} r="7" />
            ))}
            {[82, 160, 238].map((y) => (
              <circle key={`hid-${y}`} className="home-lab-node is-hidden-layer" cx="210" cy={y} r="10" />
            ))}
            {[62, 120, 178, 236, 294].map((y) => (
              <circle key={`out-${y}`} className="home-lab-node is-output" cx="346" cy={y} r="7" />
            ))}
          </svg>
          <div className="home-lab-axis">
            <span>INPUT</span>
            <span>INFERENCE</span>
            <span>JUDGEMENT</span>
          </div>
          <p>Confidence is a signal, not a conclusion.</p>
        </div>
      </div>
    </section>
  )
}

function WhyAetheron() {
  return (
    <section id="why" className="home-why section-pad" aria-labelledby="home-why-title">
      <div className="section-kicker">
        <span>06 / WHY AETHERON</span>
        <span>A DIFFERENT SET OF CONSTRAINTS</span>
      </div>
      <div className="home-why-head">
        <h2 id="home-why-title">
          The difference is in the <em>constraints.</em>
        </h2>
        <p>
          Anyone can promise ambition. The useful question is how a partner behaves when the budget, the legacy system or
          the deadline refuses to cooperate.
        </p>
      </div>
      <div className="home-why-grid">
        {reasons.map((reason) => (
          <div className="home-why-item" key={reason.number}>
            <span>{reason.number}</span>
            <h3>{reason.title}</h3>
            <p>{reason.copy}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section id="contact" className="home-closing section-pad" aria-labelledby="home-closing-title">
      <span className="eyebrow">START WITH THE PROBLEM</span>
      <h2 id="home-closing-title">
        Bring us the problem
        <br />
        <em>before the brief.</em>
      </h2>
      <p>
        Tell us what is stuck, what is changing, or what you cannot yet justify. A useful first conversation does not
        need a polished deck — just an honest description of the decision in front of you.
      </p>
      <div className="home-closing-actions">
        <Link className="button button-primary" to="/contact">
          Start a conversation <ArrowUpRight size={16} />
        </Link>
        <Link className="text-link" to="/studio">
          Build a project brief <ArrowRight size={15} />
        </Link>
      </div>
      <div className="home-closing-meta">
        <span>INDEPENDENT TECHNOLOGY PARTNER</span>
        <span>FICTIONAL DEMONSTRATION BRAND</span>
      </div>
    </section>
  )
}

export function HomePhilosophy() {
  return <Philosophy />
}

export function HomeThinking() {
  return <Thinking />
}

export function HomeCapabilities() {
  return <Capabilities />
}

export function HomeFeaturedWork() {
  return <FeaturedWork />
}

export function HomeLabSpotlight() {
  return <LabSpotlight />
}

export function HomeWhyAetheron() {
  return <WhyAetheron />
}

export function HomeClosing() {
  return <Closing />
}
