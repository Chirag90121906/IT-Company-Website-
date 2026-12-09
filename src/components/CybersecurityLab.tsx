import { useMemo, useState } from 'react'
import { Check, Eye, EyeOff, RotateCcw, ShieldAlert, ShieldCheck } from 'lucide-react'

type EmailSample = {
  id: string
  from: string
  subject: string
  preview: string
  verdict: 'phishing' | 'legitimate'
  explanation: string
  clues: string[]
}

const emails: EmailSample[] = [
  {
    id: 'password',
    from: 'IT Service Desk <support@aetheron-security-check.example>',
    subject: 'ACTION REQUIRED: your password expires in 2 hours',
    preview:
      'Your mailbox will be disabled today. Confirm your current password at the secure link below to keep access. This request is urgent and must be completed immediately.',
    verdict: 'phishing',
    explanation:
      'A real IT team does not ask for your current password by email. Urgency, a look-alike domain and a credential request are classic warning signs.',
    clues: ['Look-alike sender domain', 'Artificial urgency', 'Asks for an existing password', 'Threatens account loss'],
  },
  {
    id: 'invoice',
    from: 'Accounts <billing@vendor-payments.example>',
    subject: 'Updated bank details for invoice 8841',
    preview:
      'Please note our bank details have changed. Use the attached PDF for the new account and confirm once the transfer is scheduled. Reply if you need the details in another format.',
    verdict: 'phishing',
    explanation:
      'Unexpected payment-detail changes are a common fraud pattern. Verify through a known contact channel, never by replying to the message or using details in an attachment.',
    clues: ['Unexpected bank-detail change', 'Attachment as the source of truth', 'Pressure to confirm quickly', 'No verifiable prior context'],
  },
  {
    id: 'newsletter',
    from: 'Design Systems Weekly <hello@designsystems.example>',
    subject: 'Issue 42: accessible component states',
    preview:
      'This week: focus-visible patterns, empty states that explain themselves, and a short note on colour contrast. You are receiving this because you subscribed. Unsubscribe at any time.',
    verdict: 'legitimate',
    explanation:
      'This message matches a subscription the recipient expects, asks for nothing sensitive and provides a normal unsubscribe path. That does not prove every newsletter is safe — links should still be inspected.',
    clues: ['Expected subscription', 'No credential or payment request', 'Clear unsubscribe route', 'No unusual urgency'],
  },
]

type QuizQuestion = {
  question: string
  options: string[]
  answer: number
  explanation: string
}

const quiz: QuizQuestion[] = [
  {
    question: 'A colleague sends an unexpected file asking you to enable macros. What is the safest first step?',
    options: ['Enable macros so you can preview it', 'Verify with the colleague through a separate known channel', 'Forward it to the whole team for a second opinion', 'Upload it to a public scanner and open it'],
    answer: 1,
    explanation: 'Verify unexpected requests out-of-band. Opening or forwarding the file can spread a payload, and public scanners may expose confidential material.',
  },
  {
    question: 'Which authentication change gives the largest practical improvement for most accounts?',
    options: ['Changing the password every week', 'Adding a second letter to the password', 'Enabling phishing-resistant multi-factor authentication', 'Using the same long password everywhere'],
    answer: 2,
    explanation: 'Phishing-resistant MFA, such as a security key or passkey, blocks many credential-theft attacks. Frequent forced rotation often encourages weaker reuse.',
  },
  {
    question: 'What should happen when a suspicious login alert is received?',
    options: ['Ignore it until the next monthly review', 'Reply to the alert email with your password', 'Follow the alert link and sign in immediately', 'Open the service directly, review sessions and report through the known process'],
    answer: 3,
    explanation: 'Navigate to the service yourself rather than trusting a link. Review active sessions, revoke anything unexpected and report through the organisation’s known channel.',
  },
]

function PhishingLab() {
  const [answers, setAnswers] = useState<Record<string, 'phishing' | 'legitimate'>>({})
  const score = emails.filter(email => answers[email.id] === email.verdict).length

  return (
    <div className="cyber-panel">
      <div className="cyber-panel-head">
        <div>
          <span className="eyebrow">SIMULATION / PHISHING DETECTION</span>
          <h3>Read the message, not just the logo.</h3>
          <p>Classify each illustrative email, then reveal the warning signs. Nothing here is a real message.</p>
        </div>
        <span className="cyber-score">{score} / {emails.length} correct</span>
      </div>

      <div className="cyber-emails">
        {emails.map(email => {
          const answer = answers[email.id]
          return (
            <article key={email.id} className={`cyber-email${answer ? ' is-answered' : ''}`}>
              <div className="cyber-email-meta">
                <span>FROM</span>
                <b>{email.from}</b>
              </div>
              <h4>{email.subject}</h4>
              <p>{email.preview}</p>
              <div className="cyber-email-actions" role="group" aria-label={`Classify email: ${email.subject}`}>
                <button
                  type="button"
                  className={answer === 'phishing' ? 'is-selected' : undefined}
                  aria-pressed={answer === 'phishing'}
                  onClick={() => setAnswers(current => ({ ...current, [email.id]: 'phishing' }))}
                >
                  <ShieldAlert size={14} /> Phishing
                </button>
                <button
                  type="button"
                  className={answer === 'legitimate' ? 'is-selected' : undefined}
                  aria-pressed={answer === 'legitimate'}
                  onClick={() => setAnswers(current => ({ ...current, [email.id]: 'legitimate' }))}
                >
                  <ShieldCheck size={14} /> Legitimate
                </button>
              </div>
              {answer && (
                <div className={`cyber-feedback${answer === email.verdict ? ' is-correct' : ' is-wrong'}`} role="status">
                  <b>{answer === email.verdict ? 'Correct.' : `Not quite — this is ${email.verdict}.`}</b>
                  <p>{email.explanation}</p>
                  <ul>{email.clues.map(clue => <li key={clue}>{clue}</li>)}</ul>
                </div>
              )}
            </article>
          )
        })}
      </div>
      <button type="button" className="cyber-reset" onClick={() => setAnswers({})}>
        <RotateCcw size={13} /> Reset exercise
      </button>
    </div>
  )
}

function PasswordLab() {
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)

  const result = useMemo(() => {
    const checks = [
      { label: 'At least 12 characters', pass: password.length >= 12 },
      { label: 'Upper and lower case', pass: /[a-z]/.test(password) && /[A-Z]/.test(password) },
      { label: 'At least one number', pass: /\d/.test(password) },
      { label: 'At least one symbol', pass: /[^A-Za-z0-9]/.test(password) },
      { label: 'Not a common pattern', pass: password.length > 0 && !/password|qwerty|1234|letmein|admin/i.test(password) },
      { label: 'Longer than 16 characters', pass: password.length > 16 },
    ]
    const score = checks.filter(check => check.pass).length
    const label = score <= 2 ? 'Weak' : score <= 4 ? 'Moderate' : score === 5 ? 'Strong' : 'Very strong'
    return { checks, score, label }
  }, [password])

  return (
    <div className="cyber-panel">
      <div className="cyber-panel-head">
        <div>
          <span className="eyebrow">SIMULATION / PASSWORD STRENGTH</span>
          <h3>Test characteristics, not a guarantee.</h3>
          <p>
            This check runs entirely in your browser. The value is not stored, logged, sent or
            compared with a breach database.
          </p>
        </div>
      </div>

      <label className="cyber-password">
        <span>Test password</span>
        <div>
          <input
            type={visible ? 'text' : 'password'}
            value={password}
            onChange={event => setPassword(event.target.value)}
            placeholder="Type a sample password…"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="button" onClick={() => setVisible(current => !current)} aria-label={visible ? 'Hide password' : 'Show password'}>
            {visible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </label>

      <div className={`cyber-meter is-${result.score <= 2 ? 'weak' : result.score <= 4 ? 'medium' : 'strong'}`}>
        <span style={{ width: `${(result.score / result.checks.length) * 100}%` }} />
      </div>
      <div className="cyber-meter-label">
        <b>{password ? result.label : 'Waiting for input'}</b>
        <span>{result.score} / {result.checks.length} characteristics</span>
      </div>

      <ul className="cyber-checklist">
        {result.checks.map(check => (
          <li key={check.label} className={check.pass ? 'is-pass' : undefined}>
            <span>{check.pass ? <Check size={12} /> : '—'}</span>
            {check.label}
          </li>
        ))}
      </ul>

      <p className="cyber-note">
        A strong-looking password can still be exposed through reuse or phishing. Use a password
        manager, unique credentials per service and multi-factor authentication where available.
      </p>
    </div>
  )
}

function AwarenessLab() {
  const [answers, setAnswers] = useState<Record<number, number>>({})

  return (
    <div className="cyber-panel">
      <div className="cyber-panel-head">
        <div>
          <span className="eyebrow">SIMULATION / SECURITY AWARENESS</span>
          <h3>Three decisions that change the outcome.</h3>
          <p>Choose an answer to reveal the reasoning. This is a learning exercise, not a certification.</p>
        </div>
        <span className="cyber-score">
          {quiz.filter((question, index) => answers[index] === question.answer).length} / {quiz.length} correct
        </span>
      </div>

      <div className="cyber-quiz">
        {quiz.map((question, index) => {
          const answer = answers[index]
          return (
            <article key={question.question}>
              <span className="cyber-quiz-index">0{index + 1}</span>
              <h4>{question.question}</h4>
              <div className="cyber-quiz-options">
                {question.options.map((option, optionIndex) => (
                  <button
                    key={option}
                    type="button"
                    className={
                      answer === undefined
                        ? undefined
                        : optionIndex === question.answer
                          ? 'is-correct'
                          : optionIndex === answer
                            ? 'is-wrong'
                            : undefined
                    }
                    aria-pressed={answer === optionIndex}
                    onClick={() => setAnswers(current => ({ ...current, [index]: optionIndex }))}
                  >
                    <span>{String.fromCharCode(65 + optionIndex)}</span>
                    {option}
                  </button>
                ))}
              </div>
              {answer !== undefined && (
                <p className="cyber-quiz-explanation" role="status">
                  {answer === question.answer ? 'Correct. ' : 'Review this one. '}
                  {question.explanation}
                </p>
              )}
            </article>
          )
        })}
      </div>
      <button type="button" className="cyber-reset" onClick={() => setAnswers({})}>
        <RotateCcw size={13} /> Reset quiz
      </button>
    </div>
  )
}

const tabs = [
  ['phishing', 'Phishing detection'],
  ['passwords', 'Password strength'],
  ['awareness', 'Awareness quiz'],
] as const

export function CybersecurityLab() {
  const [tab, setTab] = useState<(typeof tabs)[number][0]>('phishing')

  return (
    <section className="cyber-lab section-pad" id="cyber-lab" aria-labelledby="cyber-title">
      <div className="section-kicker">
        <span>CYBERSECURITY SIMULATION LAB</span>
        <span>SAFE · LOCAL · EDUCATIONAL</span>
      </div>

      <div className="cyber-head">
        <h2 id="cyber-title">
          Practise the
          <br />
          <em>safe decisions.</em>
        </h2>
        <p>
          A small learning environment for recognising phishing, judging password characteristics
          and thinking through security decisions. It performs no scanning, attack or credential
          collection.
        </p>
      </div>

      <div className="cyber-tabs" role="tablist" aria-label="Cybersecurity exercises">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? 'is-active' : undefined}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'phishing' && <PhishingLab />}
      {tab === 'passwords' && <PasswordLab />}
      {tab === 'awareness' && <AwarenessLab />}

      <p className="cyber-note is-wide">
        These exercises are illustrative and run in your browser. They are not a security audit,
        penetration test or guarantee of protection.
      </p>
    </section>
  )
}
