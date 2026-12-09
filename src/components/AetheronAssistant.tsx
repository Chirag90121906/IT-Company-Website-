import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, MessageSquare, Send, Sparkles, X } from 'lucide-react'

type ChatMessage = { role: 'user' | 'assistant'; content: string }

const greeting: ChatMessage = {
  role: 'assistant',
  content:
    'Hello — I’m the Aetheron Guide. I can explain the capabilities on this site, suggest a starting point for a project, or walk through the seven-stage process. This is a fictional demonstration brand, so I won’t invent clients or results.',
}

const quickPrompts = [
  'Which service fits an internal dashboard?',
  'How does the development process work?',
  'Help me choose between AI and automation.',
]

export function AetheronAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([greeting])
  const [input, setInput] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const closeAssistant = () => {
    setOpen(false)
    window.requestAnimationFrame(() => buttonRef.current?.focus())
  }

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120)
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const node = scrollRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [messages, pending, open])

  const send = async (text: string) => {
    const content = text.trim()
    if (!content || pending) return
    if (content.length > 1200) {
      setError('That message is a little long. Keep it under 1,200 characters.')
      return
    }

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content }]
    setMessages(nextMessages)
    setInput('')
    setPending(true)
    setError('')

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages.slice(-10) }),
      })

      if (!response.ok) {
        if (response.status === 503) {
          setError(
            'The AI connection is not configured on this deployment yet. You can still explore the site or start a project enquiry.',
          )
        } else if (response.status === 429) {
          setError('Too many messages just now. Please wait a minute and try again.')
        } else {
          setError('The assistant could not answer that just now. Please try again or use the contact page.')
        }
        return
      }

      if (!response.body) {
        setError('The assistant returned an empty answer. Please try again.')
        return
      }

      setMessages((current) => [...current, { role: 'assistant', content: '' }])
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let reply = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })

        let boundary
        while ((boundary = buffer.indexOf('\n\n')) >= 0) {
          const chunk = buffer.slice(0, boundary)
          buffer = buffer.slice(boundary + 2)
          for (const line of chunk.split('\n')) {
            if (!line.startsWith('data:')) continue
            const data = line.slice(5).trim()
            if (!data || data === '[DONE]') continue
            let parsed: { text?: string; error?: string }
            try {
              parsed = JSON.parse(data)
            } catch {
              continue
            }
            if (parsed.error) {
              setError('The assistant could not answer that just now. Please try again or use the contact page.')
              return
            }
            if (typeof parsed.text === 'string') {
              reply += parsed.text
              setMessages((current) => {
                const next = [...current]
                const last = next[next.length - 1]
                if (last?.role === 'assistant') last.content = reply
                return next
              })
            }
          }
        }
      }

      if (!reply.trim()) {
        setError('The assistant returned an empty answer. Please try again.')
        setMessages((current) => current.filter((_, index) => index !== current.length - 1 || current[current.length - 1].content.trim()))
      }
    } catch {
      setError('The assistant is unreachable right now. Check your connection or use the contact page.')
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={`assistant-launcher${open ? ' is-open' : ''}`}
        aria-label={open ? 'Close the Aetheron Guide' : 'Open the Aetheron Guide'}
        aria-expanded={open}
        aria-controls="aetheron-assistant"
        onClick={() => {
          if (open) closeAssistant()
          else setOpen(true)
        }}
      >
        {open ? <X size={19} /> : <MessageSquare size={19} />}
        <span>Guide</span>
      </button>

      <div
        id="aetheron-assistant"
        className={`assistant-panel${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="false"
        aria-label="Aetheron Guide assistant"
      >
        <div className="assistant-head">
          <span className="assistant-avatar" aria-hidden="true">
            <Sparkles size={17} />
          </span>
          <div>
            <b>Aetheron Guide</b>
            <small>AI assistant · answers from site content</small>
          </div>
          <button type="button" aria-label="Close assistant" onClick={closeAssistant}>
            <X size={16} />
          </button>
        </div>

        <div className="assistant-log" ref={scrollRef} aria-live="polite">
          {messages.map((message, index) => (
            <div key={`${message.role}-${index}`} className={`assistant-msg is-${message.role}`}>
              <span>{message.role === 'assistant' ? 'AG' : 'YOU'}</span>
              <p>{message.content}</p>
            </div>
          ))}
          {pending && (
            <div className="assistant-msg is-assistant">
              <span>AG</span>
              <p className="assistant-typing" aria-label="Assistant is typing">
                <i />
                <i />
                <i />
              </p>
            </div>
          )}
          {error && (
            <div className="assistant-error" role="alert">
              <p>{error}</p>
              <Link to="/contact" onClick={closeAssistant}>
                Go to contact <ArrowUpRight size={13} />
              </Link>
            </div>
          )}
        </div>

        {messages.length <= 2 && (
          <div className="assistant-prompts">
            {quickPrompts.map((prompt) => (
              <button type="button" key={prompt} onClick={() => send(prompt)} disabled={pending}>
                {prompt}
              </button>
            ))}
          </div>
        )}

        <form
          className="assistant-form"
          onSubmit={(event) => {
            event.preventDefault()
            void send(input)
          }}
        >
          <label className="sr-only" htmlFor="assistant-input">
            Ask the Aetheron Guide
          </label>
          <input
            id="assistant-input"
            ref={inputRef}
            value={input}
            maxLength={1200}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about services, process or technology…"
            autoComplete="off"
          />
          <button type="submit" aria-label="Send message" disabled={pending || !input.trim()}>
            <Send size={15} />
          </button>
        </form>
        <p className="assistant-foot">
          Answers are generated when the server is configured with an AI key. Never share sensitive
          information. <Link to="/contact" onClick={closeAssistant}>Contact instead</Link>
        </p>
      </div>
    </>
  )
}
