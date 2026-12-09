import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CornerDownLeft, Terminal, X } from 'lucide-react'

type Line = {
  kind: 'system' | 'input' | 'output' | 'error'
  text: string
}

const commands = [
  { name: 'help', note: 'list available commands' },
  { name: 'home', note: 'return to the homepage', to: '/' },
  { name: 'services', note: 'explore capabilities', to: '/services' },
  { name: 'work', note: 'open concept work', to: '/work' },
  { name: 'labs', note: 'enter the Innovation Lab', to: '/lab' },
  { name: 'experiences', note: 'open the signature experiences', to: '/experiences' },
  { name: 'technology', note: 'open the technology ecosystem', to: '/technology' },
  { name: 'studio', note: 'build a project brief', to: '/studio' },
  { name: 'command', note: 'open the digital universe', to: '/command' },
  { name: 'mission', note: 'open Mission Control', to: '/mission-control' },
  { name: 'opportunity', note: 'map a business opportunity', to: '/opportunity' },
  { name: 'about', note: 'read about Aetheron', to: '/about' },
  { name: 'contact', note: 'start a conversation', to: '/contact' },
  { name: 'clear', note: 'clear the terminal' },
  { name: 'close', note: 'close the terminal' },
] as const

const welcome: Line[] = [
  { kind: 'system', text: 'AETHERON TERMINAL / DEMO INTERFACE' },
  { kind: 'output', text: 'Type “help” for commands. This is an optional navigation shortcut, not a live system shell.' },
]

function suggestionFor(input: string) {
  const needle = input.trim().toLowerCase()
  if (!needle) return ''
  const match = commands.find(command => command.name.startsWith(needle))
  return match ? match.name : ''
}

export function AetheronTerminal() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [lines, setLines] = useState<Line[]>(welcome)
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const logRef = useRef<HTMLDivElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen(current => !current)
      }
      if (event.key === 'Escape' && open) {
        setOpen(false)
        launcherRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80)
    return () => window.clearTimeout(timer)
  }, [open])

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [lines, open])

  const append = (next: Line[]) => setLines(current => [...current, ...next])

  const run = (raw: string) => {
    const command = raw.trim().toLowerCase()
    if (!command) return
    setHistory(current => [...current, command])
    setHistoryIndex(-1)
    setValue('')

    if (command === 'clear') {
      setLines([])
      return
    }
    if (command === 'close' || command === 'exit') {
      setOpen(false)
      return
    }
    if (command === 'help') {
      append([
        { kind: 'input', text: `> ${command}` },
        { kind: 'system', text: 'AVAILABLE COMMANDS' },
        ...commands.map(item => ({ kind: 'output' as const, text: `  ${item.name.padEnd(13)} ${item.note}` })),
        { kind: 'output', text: 'Tip: use ↑ / ↓ for history. The terminal is also available with Ctrl/Cmd + Shift + K.' },
      ])
      return
    }

    const match = commands.find(item => item.name === command)
    if (!match) {
      const suggestion = suggestionFor(command)
      append([
        { kind: 'input', text: `> ${command}` },
        { kind: 'error', text: `Unknown command “${command}”.${suggestion ? ` Did you mean “${suggestion}”?` : ''}` },
        { kind: 'output', text: 'Type “help” to see the available routes.' },
      ])
      return
    }

    const destination = (match as { to?: string }).to
    if (!destination) return
    append([
      { kind: 'input', text: `> ${command}` },
      { kind: 'output', text: `Navigating to ${destination}…` },
    ])
    window.setTimeout(() => {
      navigate(destination)
      setOpen(false)
    }, 220)
  }

  const goHistory = (direction: -1 | 1) => {
    if (!history.length) return
    const next = historyIndex < 0 ? history.length - 1 : Math.max(0, Math.min(history.length - 1, historyIndex + direction))
    setHistoryIndex(next)
    setValue(history[next])
  }

  const suggestion = suggestionFor(value).startsWith(value.trim().toLowerCase()) && value.trim() ? suggestionFor(value) : ''

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        className="terminal-launcher"
        aria-label="Open Aetheron terminal"
        aria-expanded={open}
        aria-controls="aetheron-terminal"
        onClick={() => setOpen(true)}
      >
        <span aria-hidden="true">&gt;_</span>
        <span>Terminal</span>
        <kbd>⌘⇧K</kbd>
      </button>

      <div className={`terminal-overlay${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <div className="terminal-scrim" onClick={() => setOpen(false)} />
        <section
          id="aetheron-terminal"
          className="terminal-window"
          role="dialog"
          aria-modal="true"
          aria-label="Aetheron terminal navigation"
        >
          <header className="terminal-head">
            <div>
              <span className="terminal-dots" aria-hidden="true"><i /><i /><i /></span>
              <b>AETHERON / TERMINAL</b>
            </div>
            <span className="terminal-meta">NAVIGATION DEMO · NOT A SHELL</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close terminal">
              <X size={16} />
            </button>
          </header>

          <div className="terminal-log" ref={logRef} aria-live="polite">
            {lines.map((line, index) => (
              <p key={`${line.kind}-${index}`} className={`is-${line.kind}`}>{line.text}</p>
            ))}
          </div>

          <form
            className="terminal-form"
            onSubmit={event => {
              event.preventDefault()
              run(value)
            }}
          >
            <label htmlFor="terminal-input" className="sr-only">Terminal command</label>
            <span aria-hidden="true">aetheron:~$</span>
            <input
              id="terminal-input"
              ref={inputRef}
              value={value}
              onChange={event => setValue(event.target.value)}
              onKeyDown={event => {
                if (event.key === 'ArrowUp') {
                  event.preventDefault()
                  goHistory(-1)
                }
                if (event.key === 'ArrowDown') {
                  event.preventDefault()
                  goHistory(1)
                }
                if (event.key === 'Tab' && suggestion) {
                  event.preventDefault()
                  setValue(suggestion)
                }
              }}
              placeholder="Type help…"
              autoComplete="off"
              spellCheck={false}
            />
            <button type="submit" aria-label="Run command">
              <CornerDownLeft size={15} />
            </button>
            {suggestion && <small>{suggestion}</small>}
          </form>

          <footer className="terminal-foot">
            <div>
              {['help', 'labs', 'experiences', 'studio', 'contact'].map(command => (
                <button key={command} type="button" onClick={() => run(command)}>{command}</button>
              ))}
            </div>
            <span><Terminal size={12} /> Esc to close · ↑↓ history · Tab to complete</span>
          </footer>
        </section>
      </div>
    </>
  )
}
