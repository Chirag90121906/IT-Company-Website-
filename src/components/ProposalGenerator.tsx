import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Copy, RotateCcw } from 'lucide-react'

type Proposal = {
  client: string
  project: string
  challenge: string
  solution: string
  deliverables: string
  technology: string
  timeline: string
  budget: string
}

const empty: Proposal = {
  client: '',
  project: '',
  challenge: '',
  solution: '',
  deliverables: '',
  technology: 'React, TypeScript, cloud hosting, automated tests',
  timeline: '12 weeks',
  budget: 'Indicative range to be agreed after discovery',
}

export function ProposalGenerator() {
  const [form, setForm] = useState<Proposal>(empty)
  const [generated, setGenerated] = useState(false)
  const [copied, setCopied] = useState(false)

  const proposal = useMemo(() => {
    if (!generated || !form.project.trim()) return ''
    return [
      'AETHERON — PROJECT PROPOSAL (DEMONSTRATION DRAFT)',
      '',
      `Client: ${form.client || 'Not provided'}`,
      `Project: ${form.project}`,
      '',
      '1. Project overview',
      form.challenge || 'The project responds to a business need identified during discovery.',
      '',
      '2. Proposed solution',
      form.solution || 'A focused digital product or platform, shaped around the users and constraints involved.',
      '',
      '3. Scope and deliverables',
      form.deliverables || 'Discovery, design, implementation, testing, deployment and handover.',
      '',
      '4. Technology recommendations',
      form.technology,
      '',
      '5. Timeline',
      form.timeline,
      '',
      '6. Indicative pricing assumptions',
      form.budget,
      '',
      '7. Next steps',
      '- Confirm the problem, users and success measures.',
      '- Agree the first release and the risks to test.',
      '- Run a short discovery phase before fixing scope.',
      '- Review security, data and operational requirements.',
      '',
      'This is a demonstration draft. It is not a quotation, contract or delivery commitment.',
    ].join('\n')
  }, [generated, form])

  const update = (key: keyof Proposal, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
    setGenerated(false)
    setCopied(false)
  }

  const copy = async () => {
    if (!proposal) return
    try {
      await navigator.clipboard.writeText(proposal)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const download = () => {
    if (!proposal) return
    const blob = new Blob([proposal], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'aetheron-proposal-draft.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className="proposal section-pad" aria-labelledby="proposal-title">
      <div className="section-kicker">
        <span>PROPOSAL GENERATOR</span>
        <span>DEMONSTRATION DRAFT</span>
      </div>
      <div className="proposal-head">
        <h2 id="proposal-title">
          Draft a
          <br />
          <em>structured proposal.</em>
        </h2>
        <p>
          Assemble a reviewable proposal outline in your browser. It is a starting point for a real conversation, not a
          contract or quotation.
        </p>
      </div>

      <div className="proposal-form">
        <label>Client or organisation<input value={form.client} onChange={(event) => update('client', event.target.value)} /></label>
        <label>Project name<input value={form.project} onChange={(event) => update('project', event.target.value)} /></label>
        <label>Challenge<textarea value={form.challenge} onChange={(event) => update('challenge', event.target.value)} /></label>
        <label>Proposed solution<textarea value={form.solution} onChange={(event) => update('solution', event.target.value)} /></label>
        <label>Deliverables<textarea value={form.deliverables} onChange={(event) => update('deliverables', event.target.value)} /></label>
        <label>Technology recommendations<input value={form.technology} onChange={(event) => update('technology', event.target.value)} /></label>
        <label>Indicative timeline<input value={form.timeline} onChange={(event) => update('timeline', event.target.value)} /></label>
        <label>Pricing assumptions<input value={form.budget} onChange={(event) => update('budget', event.target.value)} /></label>
      </div>

      <div className="proposal-actions">
        <button type="button" className="button button-primary" onClick={() => setGenerated(true)} disabled={!form.project.trim()}>
          Generate proposal <ArrowUpRight size={16} />
        </button>
        <button type="button" className="text-link" onClick={() => { setForm(empty); setGenerated(false) }}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      {proposal && (
        <div className="proposal-output">
          <pre>{proposal}</pre>
          <div className="proposal-buttons">
            <button type="button" className="button button-secondary" onClick={copy}>
              <Copy size={15} /> {copied ? 'Copied' : 'Copy'}
            </button>
            <button type="button" className="button button-secondary" onClick={download}>
              Download
            </button>
          </div>
          <Link className="text-link" to="/contact">
            Discuss this proposal <ArrowRight size={15} />
          </Link>
        </div>
      )}
    </section>
  )
}