import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, RotateCcw } from 'lucide-react'

type Option = { value: number; label: string }
type Question = { id: string; text: string; options: Option[] }
type Category = { id: string; title: string; copy: string; serviceSlug: string; questions: Question[] }

const scale: Option[] = [
  { value: 0, label: 'Not started' },
  { value: 1, label: 'Ad hoc' },
  { value: 2, label: 'Defined' },
  { value: 3, label: 'Managed' },
  { value: 4, label: 'Optimised' },
]

const categories: Category[] = [
  { id: 'infrastructure', title: 'Technology infrastructure', copy: 'Foundations, reliability and the ability to change safely.', serviceSlug: 'cloud-devops', questions: [
    { id: 'infra-1', text: 'How clearly documented is your current technology estate?', options: scale },
    { id: 'infra-2', text: 'How quickly can you release a small, low-risk change?', options: scale },
    { id: 'infra-3', text: 'How confident are you in backups, recovery and incident response?', options: scale },
  ] },
  { id: 'automation', title: 'Automation', copy: 'Repeatable work removed without losing human control.', serviceSlug: 'digital-transformation', questions: [
    { id: 'auto-1', text: 'How much manual re-keying exists between your core systems?', options: scale.map((option, index) => ({ ...option, value: 4 - index })) },
    { id: 'auto-2', text: 'Are routine approvals, notifications and handoffs automated?', options: scale },
    { id: 'auto-3', text: 'Can teams see where an automated workflow is blocked?', options: scale },
  ] },
  { id: 'data', title: 'Data management', copy: 'Trusted information and a clear path from signal to decision.', serviceSlug: 'data-analytics', questions: [
    { id: 'data-1', text: 'Do teams trust the numbers they use most often?', options: scale },
    { id: 'data-2', text: 'Is ownership of key data sets clear?', options: scale },
    { id: 'data-3', text: 'Can you trace a metric back to its source?', options: scale },
  ] },
  { id: 'ai', title: 'AI adoption', copy: 'Applied intelligence with evaluation and oversight.', serviceSlug: 'artificial-intelligence', questions: [
    { id: 'ai-1', text: 'Do you have one specific workflow where AI could help?', options: scale },
    { id: 'ai-2', text: 'Can you define what “good” looks like before building?', options: scale },
    { id: 'ai-3', text: 'Who reviews AI output before it affects a customer or decision?', options: scale },
  ] },
  { id: 'security', title: 'Cybersecurity', copy: 'Risk awareness, safe defaults and proportionate controls.', serviceSlug: 'cybersecurity', questions: [
    { id: 'sec-1', text: 'Are access rights reviewed regularly?', options: scale },
    { id: 'sec-2', text: 'Do developers use secure defaults and dependency checks?', options: scale },
    { id: 'sec-3', text: 'Is there a simple way to report a suspected issue?', options: scale },
  ] },
  { id: 'operations', title: 'Digital operations', copy: 'How work moves across people, tools and time zones.', serviceSlug: 'digital-transformation', questions: [
    { id: 'ops-1', text: 'Are handoffs between teams explicit and visible?', options: scale },
    { id: 'ops-2', text: 'Can someone new understand a process without shadowing?', options: scale },
    { id: 'ops-3', text: 'Are exceptions tracked rather than hidden?', options: scale },
  ] },
  { id: 'software', title: 'Software systems', copy: 'Products that remain understandable as they grow.', serviceSlug: 'custom-software', questions: [
    { id: 'sw-1', text: 'Is the system modular enough to change one part safely?', options: scale },
    { id: 'sw-2', text: 'Do automated tests cover the important paths?', options: scale },
    { id: 'sw-3', text: 'Can the team deploy without a special event?', options: scale },
  ] },
]

const totalQuestions = categories.reduce((count, category) => count + category.questions.length, 0)

function tier(score: number) {
  if (score < 35) return { label: 'Foundational', copy: 'Start with visibility: map the estate, name the constraints and remove the sharpest manual edges.' }
  if (score < 65) return { label: 'Developing', copy: 'You have useful foundations. Focus on the lowest-scoring areas and turn informal practice into owned routines.' }
  if (score < 85) return { label: 'Managed', copy: 'The base is strong. Invest in evaluation, automation and resilience where they change outcomes.' }
  return { label: 'Optimised', copy: 'Keep the system honest: measure, simplify and protect the gains you have made.' }
}

export function DigitalMaturityAssessment() {
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [showResults, setShowResults] = useState(false)

  const answered = Object.keys(answers).length
  const progress = Math.round((answered / totalQuestions) * 100)

  const result = useMemo(() => {
    const categoryScores = categories.map((category) => {
      const values = category.questions.map((question) => answers[question.id] ?? 0)
      const score = Math.round((values.reduce((sum, value) => sum + value, 0) / (values.length * 4)) * 100)
      return { ...category, score }
    })
    const overall = Math.round(categoryScores.reduce((sum, item) => sum + item.score, 0) / categoryScores.length)
    const weakest = [...categoryScores].sort((a, b) => a.score - b.score).slice(0, 3)
    return { categoryScores, overall, weakest }
  }, [answers])

  const setAnswer = (id: string, value: number) => {
    setAnswers((current) => ({ ...current, [id]: value }))
    setShowResults(false)
  }

  const reset = () => {
    setAnswers({})
    setShowResults(false)
  }

  const currentTier = tier(result.overall)

  return (
    <section className="assessment section-pad" aria-labelledby="assessment-title">
      <div className="section-kicker">
        <span>DIGITAL MATURITY ASSESSMENT</span>
        <span>RULE-BASED DEMONSTRATION</span>
      </div>
      <div className="assessment-head">
        <h2 id="assessment-title">
          Measure the
          <br />
          <em>starting point.</em>
        </h2>
        <p>
          Answer 21 short questions across seven areas. The score is calculated in your browser from your answers and
          used to suggest sensible next steps.
        </p>
      </div>

      <div className="assessment-progress" aria-label="Assessment progress">
        <div className="assessment-progress-bar" style={{ width: `${progress}%` }} />
        <span>{answered} of {totalQuestions} answered</span>
      </div>

      <div className="assessment-grid">
        {categories.map((category) => (
          <article className="assessment-card" key={category.id}>
            <div className="assessment-card-head">
              <h3>{category.title}</h3>
              <p>{category.copy}</p>
            </div>
            {category.questions.map((question) => (
              <fieldset className="assessment-question" key={question.id}>
                <legend>{question.text}</legend>
                <div className="assessment-options">
                  {question.options.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={answers[question.id] === option.value ? 'is-selected' : undefined}
                      aria-pressed={answers[question.id] === option.value}
                      onClick={() => setAnswer(question.id, option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
          </article>
        ))}
      </div>

      <div className="assessment-actions">
        <button type="button" className="button button-primary" onClick={() => setShowResults(true)} disabled={answered < totalQuestions}>
          Show results <ArrowUpRight size={16} />
        </button>
        <button type="button" className="text-link" onClick={reset}>
          <RotateCcw size={14} /> Reset answers
        </button>
      </div>

      {showResults && (
        <div className="assessment-results" role="status">
          <div className="assessment-score">
            <span>OVERALL MATURITY</span>
            <b>{result.overall}<small>/100</small></b>
            <strong>{currentTier.label}</strong>
            <p>{currentTier.copy}</p>
          </div>
          <div className="assessment-category-scores">
            {result.categoryScores.map((category) => (
              <div key={category.id}>
                <span>{category.title}</span>
                <div className="assessment-score-bar"><i style={{ width: `${category.score}%` }} /></div>
                <b>{category.score}</b>
              </div>
            ))}
          </div>
          <div className="assessment-recommendations">
            <h3>Recommended next steps</h3>
            <ul>
              {result.weakest.map((category) => (
                <li key={category.id}>
                  <Check size={15} aria-hidden="true" />
                  <span>
                    Strengthen <strong>{category.title.toLowerCase()}</strong> first. Consider{' '}
                    <Link to={`/services/${category.serviceSlug}`}>the related capability page</Link> and a short
                    discovery conversation.
                  </span>
                </li>
              ))}
            </ul>
            <Link className="button button-primary" to="/contact">
              Discuss an assessment <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}