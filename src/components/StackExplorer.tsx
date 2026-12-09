import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { stackCategories } from '../data/stack'

export function StackExplorer() {
  const [activeId, setActiveId] = useState(stackCategories[0].id)
  const [shortlist, setShortlist] = useState<string[]>([])
  const [copied, setCopied] = useState(false)
  const active = stackCategories.find((category) => category.id === activeId) ?? stackCategories[0]

  const toggle = (name: string) => {
    setShortlist((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    )
    setCopied(false)
  }

  const copyShortlist = async () => {
    const text = `Aetheron technology shortlist\n\n${shortlist.join('\n')}\n\nSelected from the Aetheron demonstration technology stack.`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="stack-section section-pad" data-spotlight>
      <div className="section-kicker">
        <span>TECHNOLOGY STACK / NINE DISCIPLINES</span>
        <span>EXPLORE THE TOOL LANDSCAPE</span>
      </div>

      <div className="stack-heading">
        <div>
          <h2>
            A broad stack.
            <br />
            <em>A considered choice.</em>
          </h2>
          <p>
            Open a discipline to see the tools this demonstration site discusses, what each is
            typically used for, and the contexts where it tends to fit. Selecting tools builds a
            shortlist you can copy into a brief.
          </p>
        </div>
        <span className="stack-index">
          DISCIPLINES / 09
          <br />
          SELECTED / {String(shortlist.length).padStart(2, '0')}
        </span>
      </div>

      <div className="stack-tabs" role="tablist" aria-label="Technology disciplines">
        {stackCategories.map((category, index) => (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={category.id === active.id}
            className={`stack-tab${category.id === active.id ? ' is-active' : ''}`}
            onClick={() => setActiveId(category.id)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            {category.name}
            <ArrowUpRight size={13} aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="stack-panel" role="tabpanel" key={active.id}>
        <div className="stack-panel-head">
          <span className="stack-symbol" aria-hidden="true">
            {active.symbol}
          </span>
          <div>
            <span className="eyebrow">{active.name.toUpperCase()}</span>
            <p>{active.summary}</p>
          </div>
        </div>

        <div className="stack-usecases" aria-label="Typical use cases">
          {active.useCases.map((useCase) => (
            <span key={useCase}>{useCase}</span>
          ))}
        </div>

        <div className="stack-items">
          {active.items.map((item) => {
            const picked = shortlist.includes(item.name)
            return (
              <button
                type="button"
                key={item.name}
                className={`stack-item${picked ? ' is-picked' : ''}`}
                aria-pressed={picked}
                onClick={() => toggle(item.name)}
              >
                <span className="stack-item-mark" aria-hidden="true">
                  {picked ? <Check size={13} /> : item.name.slice(0, 1)}
                </span>
                <b>{item.name}</b>
                <small>{item.use}</small>
              </button>
            )
          })}
        </div>

        <div className="stack-foot">
          <p>
            Tool availability and fit depend on the engagement. Nothing here is a claim of a live
            client implementation.
          </p>
          <button
            type="button"
            className="stack-copy"
            onClick={copyShortlist}
            disabled={!shortlist.length}
          >
            <Copy size={14} /> {copied ? 'Shortlist copied' : `Copy shortlist (${shortlist.length})`}
          </button>
        </div>
        {shortlist.length > 0 && (
          <div className="stack-chosen" aria-label="Selected technologies">
            {shortlist.map((name) => (
              <button type="button" key={name} onClick={() => toggle(name)} title={`Remove ${name}`}>
                {name} <span aria-hidden="true">×</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
