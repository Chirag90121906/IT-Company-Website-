import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

type CopyState = 'idle' | 'copied' | 'error'

/** Copies a public contact address with a clipboard fallback and an inline confirmation. */
export function CopyEmail({ email, className = '' }: { email: string; className?: string }) {
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    let copied = false
    try {
      await navigator.clipboard.writeText(email)
      copied = true
    } catch {
      try {
        const field = document.createElement('textarea')
        field.value = email
        field.setAttribute('readonly', '')
        field.style.position = 'fixed'
        field.style.opacity = '0'
        document.body.append(field)
        field.select()
        copied = document.execCommand('copy')
        field.remove()
      } catch {
        copied = false
      }
    }

    setState(copied ? 'copied' : 'error')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 2600)
  }

  return (
    <button
      type="button"
      className={`copy-email ${className}`.trim()}
      onClick={() => void copy()}
      aria-label={`Copy email address ${email}`}
    >
      {state === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span aria-live="polite">
        {state === 'copied' ? 'Copied' : state === 'error' ? 'Copy failed' : 'Copy email'}
      </span>
    </button>
  )
}
