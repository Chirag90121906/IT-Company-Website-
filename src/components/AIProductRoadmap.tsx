import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Copy, RotateCcw } from 'lucide-react'

type RoadmapInput = {
  idea: string
  objective: string
  audience: string
  features: string
  technology: string
  complexity: string
}

const empty: RoadmapInput = {
  idea: '',
  objective: '',
  audience: '',
  features: '',
  technology: 'React and TypeScript',
  complexity: 'Medium',
}

const stages = [
  { name: 'Discovery', weeks: 2, deliverables: ['Problem statement', 'Success measures', 'Risk list', 'Initial scope'] },
  { name: 'Research and planning', weeks: 2, deliverables: ['User journeys', 'Technical feasibility', 'Delivery plan', 'Evaluation approach'] },
  { name: 'UI/UX design', weeks: 3, deliverables: ['Wireframes', 'Interaction model', 'Prototype', 'Design system foundations'] },
  { name: 'Development', weeks: 6, deliverables: ['Working software', 'API integration', 'Automated tests', 'Documentation'] },
  { name: 'Testing', weeks: 2, deliverables: ['Functional tests', 'Accessibility review', 'Performance checks', 'Release readiness'] },
  { name: 'Deployment', weeks: 1, deliverables: ['Production release', 'Monitoring', 'Runbook', 'Handover'] },
  { name: 'Maintenance', weeks: 4, deliverables: ['Support plan', 'Improvement backlog', 'Usage review', 'Next iteration'] },
]

function scaleWeeks(base: number, complexity: string) {
  const factor = complexity === 'Low' ? 0.75 : complexity === 'High' ? 1.35 : 1
  return Math.max(1, Math.round(base * factor))
}

export function AIProductRoadmap() {
  const [input, setInput] = useState<RoadmapInput>(empty)
  const [generated, setGenerated] = useState(false)
  const [copied, setCopied] = useState(false)

  const roadmap = useMemo(() => {
    if (!generated || !input.idea.trim()) return null
    const featureList = input.features
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
    const totalWeeks = stages.reduce((sum, stage) => sum + scaleWeeks(stage.weeks, input.complexity), 0)
    return {
      title: input.idea.trim(),
      totalWeeks,
      stages: stages.map((stage, index) => ({
        ...stage,
        weeks: scaleWeeks(stage.weeks, input.complexity),
        dependencies: index === 0 ? ['Stakeholder alignment'] : [stages[index - 1].name],
        technology: index < 3 ? input.technology : `${input.technology} with evaluation and monitoring`,
        deliverables: stage.deliverables.map((item) => (featureList.length && index === 3 ? `${item} for ${featureList[0]}` : item)),
      })),
    }
  }, [generated, input])

  const update = (key: keyof RoadmapInput, value: string) => {
    setInput((current) => ({ ...current, [key]: value }))
    setGenerated(false)
    setCopied(false)
  }

  const text = roadmap
    ? [
        'AETHERON — PRODUCT ROADMAP (RULE-BASED DEMONSTRATION)',
        '',
        `Product idea: ${roadmap.title}`,
        `Business objective: ${input.objective || 'Not provided'}`,
        `Target audience: ${input.audience || 'Not provided'}`,
        `Preferred technology: ${input.technology}`,
        `Complexity: ${input.complexity}`,
        `Indicative duration: ${roadmap.totalWeeks} weeks`,
        '',
        ...roadmap.stages.flatMap((stage) => [
          `${stage.name} — ${stage.weeks} weeks`,
          `Dependencies: ${stage.dependencies.join(', ')}`,
          `Technology: ${stage.technology}`,
          `Deliverables: ${stage.deliverables.join(', ')}`,
          '',
        ]),
        'Next steps:',
        '1. Validate the riskiest assumption with a small prototype.',
        '2. Agree success measures before development accelerates.',
        '3. Review architecture, data and security constraints early.',
        '4. Plan handover and ownership before launch.',
        '',
        'This is a rule-based demonstration. It is not an AI-generated delivery plan, quotation or commitment.',
      ].join('\n')
    : ''

  const copy = async () => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="roadmap section-pad" aria-labelledby="roadmap-title">
      <div className="section-kicker">
        <span>AI PRODUCT ROADMAP GENERATOR</span>
        <span>RULE-BASED DEMONSTRATION</span>
      </div>
      <div className="roadmap-head">
        <h2 id="roadmap-title">
          From idea to
          <br />
          <em>sequenced plan.</em>
        </h2>
        <p>
          Enter a product idea and context. The roadmap is assembled from transparent rules in your browser. If an AI
          backend is configured later, this interface can call it without exposing keys.
        </p>
      </div>

      <div className="roadmap-form">
        <label>Product idea<textarea value={input.idea} onChange={(event) => update('idea', event.target.value)} placeholder="A service that helps teams..." /></label>
        <label>Business objective<input value={input.objective} onChange={(event) => update('objective', event.target.value)} placeholder="Reduce manual work by..." /></label>
        <label>Target audience<input value={input.audience} onChange={(event) => update('audience', event.target.value)} placeholder="Operations teams, customers, clinicians..." /></label>
        <label>Main features (comma separated)<input value={input.features} onChange={(event) => update('features', event.target.value)} placeholder="Portal, workflow automation, reporting" /></label>
        <label>Preferred technology<select value={input.technology} onChange={(event) => update('technology', event.target.value)}><option>React and TypeScript</option><option>Next.js and TypeScript</option><option>Python and FastAPI</option><option>Cloud-native services</option></select></label>
        <label>Project complexity<select value={input.complexity} onChange={(event) => update('complexity', event.target.value)}><option>Low</option><option>Medium</option><option>High</option></select></label>
      </div>

      <div className="roadmap-actions">
        <button type="button" className="button button-primary" onClick={() => setGenerated(true)} disabled={!input.idea.trim()}>
          Generate roadmap <ArrowUpRight size={16} />
        </button>
        <button type="button" className="text-link" onClick={() => { setInput(empty); setGenerated(false) }}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      {roadmap && (
        <div className="roadmap-output">
          <div className="roadmap-summary">
            <span>INDICATIVE DURATION</span>
            <b>{roadmap.totalWeeks} weeks</b>
            <p>{roadmap.title}</p>
          </div>
          <div className="roadmap-stages">
            {roadmap.stages.map((stage, index) => (
              <article key={stage.name}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{stage.name}</h3>
                <p>{stage.weeks} weeks · {stage.dependencies.join(', ')}</p>
                <div className="tag-list">{stage.deliverables.map((item) => <span key={item}>{item}</span>)}</div>
                <small>{stage.technology}</small>
              </article>
            ))}
          </div>
          <button type="button" className="button button-secondary" onClick={copy}>
            <Copy size={15} /> {copied ? 'Copied' : 'Copy roadmap'}
          </button>
          <Link className="text-link" to="/contact">
            Discuss this roadmap <ArrowRight size={15} />
          </Link>
        </div>
      )}
    </section>
  )
}