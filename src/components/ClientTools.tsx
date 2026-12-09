import { useMemo, useState } from 'react'

type ToolId =
  | 'estimator'
  | 'ai-readiness'
  | 'website-health'
  | 'stack'
  | 'automation'
  | 'saas'
  | 'cloud'
  | 'security'
  | 'transformation'
  | 'prioritizer'

const tabs: { id: ToolId; label: string }[] = [
  { id: 'estimator', label: 'Project estimator' },
  { id: 'ai-readiness', label: 'AI readiness' },
  { id: 'website-health', label: 'Website health' },
  { id: 'stack', label: 'Tech stack' },
  { id: 'automation', label: 'Automation finder' },
  { id: 'saas', label: 'SaaS validator' },
  { id: 'cloud', label: 'Cloud cost' },
  { id: 'security', label: 'Security awareness' },
  { id: 'transformation', label: 'Digital transformation' },
  { id: 'prioritizer', label: 'Feature prioritizer' },
]

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="tool-card">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Result({ children }: { children: React.ReactNode }) {
  return <div className="tool-result">{children}</div>
}

export function ClientTools() {
  const [tool, setTool] = useState<ToolId>('estimator')

  return (
    <div className="client-tools">
      <div className="tool-tabs" role="tablist" aria-label="Client tools">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={tool === tab.id}
            className={tool === tab.id ? 'tool-tab is-active' : 'tool-tab'}
            onClick={() => setTool(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tool-panel" role="tabpanel">
        {tool === 'estimator' && <ProjectEstimatorTool />}
        {tool === 'ai-readiness' && <AiReadinessTool />}
        {tool === 'website-health' && <WebsiteHealthTool />}
        {tool === 'stack' && <TechStackTool />}
        {tool === 'automation' && <AutomationFinderTool />}
        {tool === 'saas' && <SaasValidatorTool />}
        {tool === 'cloud' && <CloudCostTool />}
        {tool === 'security' && <SecurityAwarenessTool />}
        {tool === 'transformation' && <DigitalTransformationTool />}
        {tool === 'prioritizer' && <FeaturePrioritizerTool />}
      </div>
    </div>
  )
}

function ProjectEstimatorTool() {
  const [features, setFeatures] = useState(8)
  const [integrations, setIntegrations] = useState(3)
  const [complexity, setComplexity] = useState<'low' | 'medium' | 'high'>('medium')
  const [team, setTeam] = useState<'small' | 'standard' | 'large'>('standard')
  const result = useMemo(() => {
    const base = complexity === 'low' ? 6 : complexity === 'medium' ? 10 : 16
    const weeks = Math.round(base + features * 0.45 + integrations * 1.2)
    const rate = team === 'small' ? 900 : team === 'standard' ? 1250 : 1650
    const cost = weeks * rate * 5
    return { weeks, cost }
  }, [features, integrations, complexity, team])

  return (
    <Card title="Smart project estimator">
      <div className="tool-grid">
        <label>Feature count<input type="number" min={1} max={40} value={features} onChange={(e) => setFeatures(Number(e.target.value))} /></label>
        <label>Integrations<input type="number" min={0} max={20} value={integrations} onChange={(e) => setIntegrations(Number(e.target.value))} /></label>
        <label>Complexity<select value={complexity} onChange={(e) => setComplexity(e.target.value as 'low' | 'medium' | 'high')}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
        <label>Team size<select value={team} onChange={(e) => setTeam(e.target.value as 'small' | 'standard' | 'large')}><option value="small">Small</option><option value="standard">Standard</option><option value="large">Large</option></select></label>
      </div>
      <Result>
        <p>Indicative duration: <strong>{result.weeks} weeks</strong></p>
        <p>Indicative budget: <strong>${result.cost.toLocaleString()}</strong></p>
        <small>These figures are planning estimates from simple rules. They are not a quote.</small>
      </Result>
      <button className="tool-reset" type="button" onClick={() => { setFeatures(8); setIntegrations(3); setComplexity('medium'); setTeam('standard') }}>Reset</button>
    </Card>
  )
}

function yesNo(value: string, onChange: (value: string) => void, label: string) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="no">No</option>
        <option value="yes">Yes</option>
      </select>
    </label>
  )
}

function AiReadinessTool() {
  const [data, setData] = useState('no')
  const [processes, setProcesses] = useState('no')
  const [skills, setSkills] = useState('no')
  const [budget, setBudget] = useState('no')
  const [governance, setGovernance] = useState('no')
  const score = useMemo(() => {
    const values = [data, processes, skills, budget, governance]
    return Math.round((values.filter((value) => value === 'yes').length / values.length) * 100)
  }, [data, processes, skills, budget, governance])

  return (
    <Card title="AI readiness score">
      <div className="tool-grid">
        {yesNo(data, setData, 'Reliable data sources')}
        {yesNo(processes, setProcesses, 'Documented business processes')}
        {yesNo(skills, setSkills, 'In-house technical skills')}
        {yesNo(budget, setBudget, 'Budget for a pilot')}
        {yesNo(governance, setGovernance, 'Basic data governance')}
      </div>
      <Result>
        <p>AI readiness: <strong>{score}/100</strong></p>
        <p>{score < 40 ? 'Start with data quality and process mapping.' : score < 70 ? 'A focused pilot is realistic.' : 'You are ready for a structured AI pilot.'}</p>
      </Result>
      <button className="tool-reset" type="button" onClick={() => { setData('no'); setProcesses('no'); setSkills('no'); setBudget('no'); setGovernance('no') }}>Reset</button>
    </Card>
  )
}

function WebsiteHealthTool() {
  const [checks, setChecks] = useState<Record<string, boolean>>({
    https: true,
    responsive: true,
    speed: false,
    accessibility: false,
    seo: false,
    forms: false,
  })
  const score = useMemo(() => Math.round((Object.values(checks).filter(Boolean).length / Object.keys(checks).length) * 100), [checks])

  return (
    <Card title="Website health checker">
      <p className="tool-note">This is a self-assessment checklist. It does not crawl or test a live website.</p>
      <div className="tool-checks">
        {Object.entries(checks).map(([key, value]) => (
          <label key={key}>
            <input type="checkbox" checked={value} onChange={(e) => setChecks((current) => ({ ...current, [key]: e.target.checked }))} />
            {key === 'https' ? 'HTTPS enabled' : key === 'responsive' ? 'Responsive layout' : key === 'speed' ? 'Fast loading pages' : key === 'accessibility' ? 'Keyboard and screen-reader support' : key === 'seo' ? 'Titles and meta descriptions' : 'Working forms and errors'}
          </label>
        ))}
      </div>
      <Result>
        <p>Health score: <strong>{score}/100</strong></p>
        <p>{score < 50 ? 'Several fundamentals need attention.' : score < 80 ? 'Good base. Improve the remaining items.' : 'Strong foundation.'}</p>
      </Result>
      <button className="tool-reset" type="button" onClick={() => setChecks({ https: false, responsive: false, speed: false, accessibility: false, seo: false, forms: false })}>Reset</button>
    </Card>
  )
}

function TechStackTool() {
  const [type, setType] = useState('web')
  const [scale, setScale] = useState('medium')
  const [budget, setBudget] = useState('standard')
  const recommendation = useMemo(() => {
    const frontend = type === 'mobile' ? 'React Native or Flutter' : 'React with TypeScript'
    const backend = scale === 'large' ? 'Node.js or Java services' : 'Node.js with TypeScript'
    const database = scale === 'large' ? 'PostgreSQL plus Redis' : 'PostgreSQL'
    const cloud = budget === 'low' ? 'Vercel or Render' : 'AWS, Azure or Google Cloud'
    return { frontend, backend, database, cloud }
  }, [type, scale, budget])

  return (
    <Card title="Tech stack recommender">
      <div className="tool-grid">
        <label>Project type<select value={type} onChange={(e) => setType(e.target.value)}><option value="web">Web app</option><option value="mobile">Mobile app</option><option value="ai">AI product</option><option value="data">Data platform</option></select></label>
        <label>Scale<select value={scale} onChange={(e) => setScale(e.target.value)}><option value="small">Small</option><option value="medium">Medium</option><option value="large">Large</option></select></label>
        <label>Budget<select value={budget} onChange={(e) => setBudget(e.target.value)}><option value="low">Low</option><option value="standard">Standard</option><option value="high">High</option></select></label>
      </div>
      <Result>
        <p>Frontend: <strong>{recommendation.frontend}</strong></p>
        <p>Backend: <strong>{recommendation.backend}</strong></p>
        <p>Database: <strong>{recommendation.database}</strong></p>
        <p>Cloud: <strong>{recommendation.cloud}</strong></p>
        <small>Recommendations depend on team skills and existing systems.</small>
      </Result>
    </Card>
  )
}

function AutomationFinderTool() {
  const [items, setItems] = useState<Record<string, boolean>>({
    invoices: false,
    onboarding: false,
    reports: false,
    support: false,
    scheduling: false,
  })
  const score = useMemo(() => Object.values(items).filter(Boolean).length, [items])
  const hours = score * 4

  return (
    <Card title="Business automation finder">
      <div className="tool-checks">
        {Object.entries(items).map(([key, value]) => (
          <label key={key}>
            <input type="checkbox" checked={value} onChange={(e) => setItems((current) => ({ ...current, [key]: e.target.checked }))} />
            {key === 'invoices' ? 'Invoice processing' : key === 'onboarding' ? 'Employee onboarding' : key === 'reports' ? 'Weekly reporting' : key === 'support' ? 'Support ticket routing' : 'Meeting scheduling'}
          </label>
        ))}
      </div>
      <Result>
        <p>Automation candidates: <strong>{score}</strong></p>
        <p>Estimated weekly time saved: <strong>{hours} hours</strong></p>
      </Result>
      <button className="tool-reset" type="button" onClick={() => setItems({ invoices: false, onboarding: false, reports: false, support: false, scheduling: false })}>Reset</button>
    </Card>
  )
}

function SaasValidatorTool() {
  const [market, setMarket] = useState(5)
  const [competition, setCompetition] = useState(5)
  const [differentiation, setDifferentiation] = useState(5)
  const [revenue, setRevenue] = useState(5)
  const score = useMemo(() => Math.round(((market + (10 - competition) + differentiation + revenue) / 40) * 100), [market, competition, differentiation, revenue])

  return (
    <Card title="SaaS idea validator">
      <div className="tool-grid">
        <label>Market need (1-10)<input type="range" min={1} max={10} value={market} onChange={(e) => setMarket(Number(e.target.value))} /> {market}</label>
        <label>Competition (1-10)<input type="range" min={1} max={10} value={competition} onChange={(e) => setCompetition(Number(e.target.value))} /> {competition}</label>
        <label>Differentiation (1-10)<input type="range" min={1} max={10} value={differentiation} onChange={(e) => setDifferentiation(Number(e.target.value))} /> {differentiation}</label>
        <label>Revenue clarity (1-10)<input type="range" min={1} max={10} value={revenue} onChange={(e) => setRevenue(Number(e.target.value))} /> {revenue}</label>
      </div>
      <Result>
        <p>Idea score: <strong>{score}/100</strong></p>
        <p>{score < 45 ? 'The idea needs stronger validation.' : score < 75 ? 'Promising, but test with users.' : 'Strong early signal.'}</p>
      </Result>
      <button className="tool-reset" type="button" onClick={() => { setMarket(5); setCompetition(5); setDifferentiation(5); setRevenue(5) }}>Reset</button>
    </Card>
  )
}

function CloudCostTool() {
  const [compute, setCompute] = useState(100)
  const [storage, setStorage] = useState(500)
  const [bandwidth, setBandwidth] = useState(1000)
  const [multiplier, setMultiplier] = useState(1)
  const cost = useMemo(() => compute * 0.02 * 730 + storage * 0.023 + bandwidth * 0.09 + multiplier * 20, [compute, storage, bandwidth, multiplier])

  return (
    <Card title="Cloud cost calculator">
      <div className="tool-grid">
        <label>Compute hours/month<input type="number" min={0} value={compute} onChange={(e) => setCompute(Number(e.target.value))} /></label>
        <label>Storage GB<input type="number" min={0} value={storage} onChange={(e) => setStorage(Number(e.target.value))} /></label>
        <label>Bandwidth GB<input type="number" min={0} value={bandwidth} onChange={(e) => setBandwidth(Number(e.target.value))} /></label>
        <label>Region multiplier<select value={multiplier} onChange={(e) => setMultiplier(Number(e.target.value))}><option value={1}>Standard</option><option value={1.25}>Higher cost</option><option value={0.85}>Lower cost</option></select></label>
      </div>
      <Result>
        <p>Estimated monthly cost: <strong>${cost.toFixed(0)}</strong></p>
        <small>Uses simple public-cloud-style rates. Actual pricing varies by provider and contract.</small>
      </Result>
      <button className="tool-reset" type="button" onClick={() => { setCompute(100); setStorage(500); setBandwidth(1000); setMultiplier(1) }}>Reset</button>
    </Card>
  )
}

function SecurityAwarenessTool() {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const questions = [
    { id: 'mfa', label: 'Do all important accounts use multi-factor authentication?' },
    { id: 'updates', label: 'Are devices and software updated regularly?' },
    { id: 'backups', label: 'Are backups tested and stored separately?' },
    { id: 'training', label: 'Do staff receive security awareness training?' },
  ]
  const score = useMemo(() => Math.round((Object.values(answers).filter((value) => value === 'yes').length / questions.length) * 100), [answers])

  return (
    <Card title="Security awareness assessment">
      <p className="tool-note">This is a basic awareness checklist. It is not a security audit.</p>
      <div className="tool-checks">
        {questions.map((question) => (
          <label key={question.id}>
            {question.label}
            <select value={answers[question.id] ?? 'no'} onChange={(e) => setAnswers((current) => ({ ...current, [question.id]: e.target.value }))}>
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
          </label>
        ))}
      </div>
      <Result>
        <p>Awareness score: <strong>{score}/100</strong></p>
        <p>{score < 50 ? 'Several basic controls are missing.' : score < 80 ? 'Good progress. Close the remaining gaps.' : 'Strong basic awareness.'}</p>
      </Result>
      <button className="tool-reset" type="button" onClick={() => setAnswers({})}>Reset</button>
    </Card>
  )
}

function DigitalTransformationTool() {
  const [strategy, setStrategy] = useState(3)
  const [data, setData] = useState(3)
  const [customer, setCustomer] = useState(3)
  const [operations, setOperations] = useState(3)
  const score = useMemo(() => Math.round(((strategy + data + customer + operations) / 16) * 100), [strategy, data, customer, operations])

  return (
    <Card title="Digital transformation score">
      <div className="tool-grid">
        <label>Strategy (1-4)<input type="range" min={1} max={4} value={strategy} onChange={(e) => setStrategy(Number(e.target.value))} /> {strategy}</label>
        <label>Data (1-4)<input type="range" min={1} max={4} value={data} onChange={(e) => setData(Number(e.target.value))} /> {data}</label>
        <label>Customer experience (1-4)<input type="range" min={1} max={4} value={customer} onChange={(e) => setCustomer(Number(e.target.value))} /> {customer}</label>
        <label>Operations (1-4)<input type="range" min={1} max={4} value={operations} onChange={(e) => setOperations(Number(e.target.value))} /> {operations}</label>
      </div>
      <Result>
        <p>Transformation score: <strong>{score}/100</strong></p>
        <p>{score < 45 ? 'Start with strategy and measurement.' : score < 75 ? 'Good momentum. Focus on integration.' : 'Strong digital foundation.'}</p>
      </Result>
      <button className="tool-reset" type="button" onClick={() => { setStrategy(3); setData(3); setCustomer(3); setOperations(3) }}>Reset</button>
    </Card>
  )
}

type Feature = { name: string; impact: number; effort: number }

function FeaturePrioritizerTool() {
  const [features, setFeatures] = useState<Feature[]>([
    { name: 'Single sign-on', impact: 8, effort: 5 },
    { name: 'Advanced analytics', impact: 7, effort: 6 },
    { name: 'Mobile app', impact: 9, effort: 8 },
  ])
  const [name, setName] = useState('')
  const [impact, setImpact] = useState(5)
  const [effort, setEffort] = useState(5)
  const sorted = useMemo(() => [...features].sort((a, b) => b.impact / b.effort - a.impact / a.effort), [features])

  return (
    <Card title="Product feature prioritizer">
      <div className="tool-inline">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Feature name" />
        <label>Impact<input type="number" min={1} max={10} value={impact} onChange={(e) => setImpact(Number(e.target.value))} /></label>
        <label>Effort<input type="number" min={1} max={10} value={effort} onChange={(e) => setEffort(Number(e.target.value))} /></label>
        <button type="button" onClick={() => { if (!name.trim()) return; setFeatures((current) => [...current, { name: name.trim(), impact, effort }]); setName('') }}>Add</button>
      </div>
      <Result>
        <ol className="tool-list">
          {sorted.map((feature) => (
            <li key={feature.name}>{feature.name} <span>impact {feature.impact}, effort {feature.effort}</span></li>
          ))}
        </ol>
      </Result>
      <button className="tool-reset" type="button" onClick={() => setFeatures([])}>Reset</button>
    </Card>
  )
}