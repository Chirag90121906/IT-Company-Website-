import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle, ArrowUpRight, Check, Loader2, Paperclip } from 'lucide-react'
import { applicationSchema } from '../forms'
import type { ApplicationValues } from '../forms'

type Status = 'idle' | 'sending' | 'success' | 'error' | 'notice'

const MAX_BYTES = 2.5 * 1024 * 1024
const ACCEPTED = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']

function readFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '')
    reader.onerror = () => reject(new Error('read_failed'))
    reader.readAsDataURL(file)
  })
}

export function ApplicationForm({ role, id, className = 'contact-form' }: { role?: string; id?: string; className?: string }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
  })
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const [savedResume, setSavedResume] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)

  const onFile = (event: ChangeEvent<HTMLInputElement>) => {
    setFileError('')
    const selected = event.target.files?.[0] ?? null
    if (!selected) {
      setFile(null)
      return
    }
    if (!ACCEPTED.includes(selected.type)) {
      setFileError('Use a PDF, DOC or DOCX file.')
      setFile(null)
      if (fileInput.current) fileInput.current.value = ''
      return
    }
    if (selected.size > MAX_BYTES) {
      setFileError('That file is larger than 2.5 MB.')
      setFile(null)
      if (fileInput.current) fileInput.current.value = ''
      return
    }
    setFile(selected)
  }

  const submit = handleSubmit(async (values) => {
    setStatus('sending')
    setMessage('')
    try {
      let resume: { type: string; name: string; data: string } | undefined
      if (file) {
        resume = { type: file.type, name: file.name, data: await readFile(file) }
      }
      const response = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, role: role ?? '', resume }),
      })
      if (response.status === 503 || response.status === 404) {
        setStatus('notice')
        setMessage('Applications are not connected to storage yet, so nothing was sent. Email hello@aetheron.example to get in touch.')
        return
      }
      if (response.status === 413) {
        setStatus('error')
        setMessage('That resume is too large. Use a file under 2.5 MB.')
        return
      }
      if (response.status === 415) {
        setStatus('error')
        setMessage('That file type is not accepted. Use PDF, DOC or DOCX.')
        return
      }
      if (response.status === 429) {
        setStatus('error')
        setMessage('Too many attempts. Please wait a minute and try again.')
        return
      }
      if (!response.ok) {
        setStatus('error')
        setMessage('The application could not be recorded. Please try again later, or email hello@aetheron.example.')
        return
      }
      const data = (await response.json().catch(() => null)) as { resumeStored?: boolean } | null
      setSavedResume(Boolean(data?.resumeStored))
      setStatus('success')
      setMessage('Thank you. Your details were received.')
      reset()
      setFile(null)
      if (fileInput.current) fileInput.current.value = ''
    } catch {
      setStatus('error')
      setMessage('The application service could not be reached. Please email hello@aetheron.example instead.')
    }
  })

  return (
    <form className={className} id={id} onSubmit={submit} noValidate>
      <span className="eyebrow">APPLICATION</span>
      {role && <p className="application-role">Role of interest · {role}</p>}
      <label>
        Your name
        <input {...register('name')} placeholder="Your name" autoComplete="name" aria-invalid={!!errors.name} />
        {errors.name && <small className="field-error">{errors.name.message}</small>}
      </label>
      <label>
        Email
        <input type="email" {...register('email')} placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} />
        {errors.email && <small className="field-error">{errors.email.message}</small>}
      </label>
      <label>
        Short introduction
        <textarea {...register('note')} rows={4} placeholder="Tell us a little about yourself and what draws you to this work." aria-invalid={!!errors.note} />
        {errors.note && <small className="field-error">{errors.note.message}</small>}
      </label>
      <label className="upload-label">
        <span className="upload-title"><Paperclip size={14} /> Resume (optional)</span>
        <input ref={fileInput} name="resume" type="file" accept=".pdf,.doc,.docx" onChange={onFile} />
        <small>
          {file ? `${file.name} · ${(file.size / 1024).toFixed(0)} KB ready to upload` : 'PDF, DOC or DOCX up to 2.5 MB. Stored privately; only administrators can open it.'}
        </small>
      </label>
      {fileError && <small className="field-error" role="alert">{fileError}</small>}
      {status === 'success' && (
        <div className="form-success" role="status">
          <Check size={18} />
          <p>{message}{savedResume ? ' Your resume was uploaded securely.' : ''}</p>
        </div>
      )}
      {status === 'error' && <p className="form-notice" role="alert"><AlertCircle size={15} /> {message}</p>}
      {status === 'notice' && <p className="form-notice" role="status">{message}</p>}
      <button type="submit" className="button button-primary" disabled={status === 'sending'}>
        {status === 'sending' ? <><Loader2 className="spin" size={16} /> Sending…</> : <>Send application <ArrowUpRight size={16} /></>}
      </button>
      <small>This demonstration site has no live hiring programme. Applications are stored only when the backend is configured, and are not reviewed by a real team. Do not include sensitive personal information.</small>
    </form>
  )
}
