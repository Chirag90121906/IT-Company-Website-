import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play, Plus, RotateCcw, Trash2 } from 'lucide-react'

type NodeType = 'trigger' | 'input' | 'condition' | 'api' | 'ai' | 'notify' | 'output'

type FlowNode = { id: string; type: NodeType; x: number; y: number; label: string }
type FlowEdge = { from: string; to: string }
type Status = 'idle' | 'running' | 'done' | 'error'

const nodeMeta: Record<NodeType, { label: string; copy: string }> = {
  trigger: { label: 'Trigger', copy: 'Starts the workflow' },
  input: { label: 'Data input', copy: 'Collects or normalises data' },
  condition: { label: 'Condition', copy: 'Routes by a rule' },
  api: { label: 'API request', copy: 'Calls an external service' },
  ai: { label: 'AI processing', copy: 'Classifies or summarises' },
  notify: { label: 'Notification', copy: 'Sends a message' },
  output: { label: 'Output', copy: 'Writes the result' },
}

const samples: Record<string, { nodes: FlowNode[]; edges: FlowEdge[]; output: string }> = {
  enquiry: {
    nodes: [
      { id: 't1', type: 'trigger', x: 40, y: 120, label: 'New enquiry' },
      { id: 'i1', type: 'input', x: 230, y: 120, label: 'Validate fields' },
      { id: 'c1', type: 'condition', x: 420, y: 120, label: 'Service known?' },
      { id: 'a1', type: 'api', x: 610, y: 40, label: 'Create record' },
      { id: 'n1', type: 'notify', x: 610, y: 200, label: 'Ask for detail' },
      { id: 'o1', type: 'output', x: 800, y: 120, label: 'Confirmation' },
    ],
    edges: [{ from: 't1', to: 'i1' }, { from: 'i1', to: 'c1' }, { from: 'c1', to: 'a1' }, { from: 'c1', to: 'n1' }, { from: 'a1', to: 'o1' }, { from: 'n1', to: 'o1' }],
    output: 'Enquiry recorded and confirmation prepared. Missing details were requested where needed.',
  },
  lead: {
    nodes: [
      { id: 't1', type: 'trigger', x: 40, y: 120, label: 'New lead' },
      { id: 'i1', type: 'input', x: 230, y: 120, label: 'Enrich profile' },
      { id: 'a1', type: 'ai', x: 420, y: 120, label: 'Score fit' },
      { id: 'c1', type: 'condition', x: 610, y: 120, label: 'Qualified?' },
      { id: 'n1', type: 'notify', x: 800, y: 40, label: 'Book call' },
      { id: 'o1', type: 'output', x: 800, y: 200, label: 'Nurture email' },
    ],
    edges: [{ from: 't1', to: 'i1' }, { from: 'i1', to: 'a1' }, { from: 'a1', to: 'c1' }, { from: 'c1', to: 'n1' }, { from: 'c1', to: 'o1' }],
    output: 'Lead scored. Qualified leads are routed to a call; others receive a nurture sequence.',
  },
  invoice: {
    nodes: [
      { id: 't1', type: 'trigger', x: 40, y: 120, label: 'Invoice received' },
      { id: 'i1', type: 'input', x: 230, y: 120, label: 'Extract fields' },
      { id: 'c1', type: 'condition', x: 420, y: 120, label: 'Amount approved?' },
      { id: 'a1', type: 'api', x: 610, y: 40, label: 'Post to finance' },
      { id: 'n1', type: 'notify', x: 610, y: 200, label: 'Request approval' },
      { id: 'o1', type: 'output', x: 800, y: 120, label: 'Audit record' },
    ],
    edges: [{ from: 't1', to: 'i1' }, { from: 'i1', to: 'c1' }, { from: 'c1', to: 'a1' }, { from: 'c1', to: 'n1' }, { from: 'a1', to: 'o1' }, { from: 'n1', to: 'o1' }],
    output: 'Invoice routed for approval or posting, with an audit record retained.',
  },
  notification: {
    nodes: [
      { id: 't1', type: 'trigger', x: 40, y: 120, label: 'Status change' },
      { id: 'a1', type: 'api', x: 230, y: 120, label: 'Fetch account' },
      { id: 'n1', type: 'notify', x: 420, y: 120, label: 'Send update' },
      { id: 'o1', type: 'output', x: 610, y: 120, label: 'Delivery log' },
    ],
    edges: [{ from: 't1', to: 'a1' }, { from: 'a1', to: 'n1' }, { from: 'n1', to: 'o1' }],
    output: 'Customer notification sent and delivery logged.',
  },
}

export function AutomationPlayground() {
  const [workflowId, setWorkflowId] = useState('enquiry')
  const [nodes, setNodes] = useState<FlowNode[]>(samples.enquiry.nodes)
  const [edges, setEdges] = useState<FlowEdge[]>(samples.enquiry.edges)
  const [statuses, setStatuses] = useState<Record<string, Status>>({})
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null)
  const [dragging, setDragging] = useState<string | null>(null)
  const [output, setOutput] = useState(samples.enquiry.output)
  const [running, setRunning] = useState(false)
  const dragOffset = useRef({ x: 0, y: 0 })
  const canvasRef = useRef<HTMLDivElement>(null)

  const loadSample = (id: string) => {
    const sample = samples[id]
    setWorkflowId(id)
    setNodes(sample.nodes.map((node) => ({ ...node })))
    setEdges(sample.edges.map((edge) => ({ ...edge })))
    setStatuses({})
    setOutput(sample.output)
    setConnectingFrom(null)
  }

  const addNode = (type: NodeType) => {
    const id = `${type}-${Date.now()}`
    setNodes((current) => [...current, { id, type, x: 120 + current.length * 24, y: 150 + (current.length % 3) * 30, label: nodeMeta[type].label }])
    setWorkflowId('custom')
  }

  const removeNode = (id: string) => {
    setNodes((current) => current.filter((node) => node.id !== id))
    setEdges((current) => current.filter((edge) => edge.from !== id && edge.to !== id))
    setStatuses((current) => {
      const next = { ...current }
      delete next[id]
      return next
    })
  }

  const onNodePointerDown = (event: React.PointerEvent<HTMLDivElement>, id: string) => {
    if (connectingFrom !== null) return
    const node = nodes.find((item) => item.id === id)
    if (!node || !canvasRef.current) return
    const rect = canvasRef.current.getBoundingClientRect()
    dragOffset.current = { x: event.clientX - rect.left - node.x, y: event.clientY - rect.top - node.y }
    setDragging(id)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onCanvasPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !canvasRef.current) return
    const rect = canvasRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(rect.width - 140, event.clientX - rect.left - dragOffset.current.x))
    const y = Math.max(0, Math.min(rect.height - 80, event.clientY - rect.top - dragOffset.current.y))
    setNodes((current) => current.map((node) => (node.id === dragging ? { ...node, x, y } : node)))
  }

  const onNodeClick = (id: string) => {
    if (!connectingFrom) {
      setConnectingFrom(id)
      return
    }
    if (connectingFrom !== id && !edges.some((edge) => edge.from === connectingFrom && edge.to === id)) {
      setEdges((current) => [...current, { from: connectingFrom, to: id }])
      setWorkflowId('custom')
    }
    setConnectingFrom(null)
  }

  const runWorkflow = () => {
    if (running || nodes.length === 0) return
    setRunning(true)
    setStatuses({})
    const order = topologicalOrder(nodes, edges)
    order.forEach((id, index) => {
      window.setTimeout(() => setStatuses((current) => ({ ...current, [id]: 'running' })), index * 420)
      window.setTimeout(() => setStatuses((current) => ({ ...current, [id]: 'done' })), index * 420 + 300)
    })
    window.setTimeout(() => {
      setRunning(false)
      setOutput(workflowId in samples ? samples[workflowId].output : 'Workflow executed. Each node completed in sequence; review the output and adjust the flow as needed.')
    }, order.length * 420 + 360)
  }

  const reset = () => {
    setStatuses({})
    setOutput('Reset. Select a sample or build a flow, then run it.')
    setConnectingFrom(null)
  }

  return (
    <section className="automation-playground section-pad" aria-labelledby="automation-title">
      <div className="section-kicker">
        <span>AUTOMATION PLAYGROUND</span>
        <span>BROWSER DEMONSTRATION</span>
      </div>
      <div className="automation-head">
        <h2 id="automation-title">
          Connect the
          <br />
          <em>workflow.</em>
        </h2>
        <p>
          Arrange sample nodes, draw connections and run the demonstration. The execution is a transparent simulation
          of the flow you build; no external system is called.
        </p>
      </div>

      <div className="automation-toolbar" role="toolbar" aria-label="Workflow controls">
        <label>
          Sample workflow
          <select value={workflowId} onChange={(event) => loadSample(event.target.value)} disabled={running}>
            <option value="enquiry">Customer enquiry automation</option>
            <option value="lead">Lead qualification</option>
            <option value="invoice">Invoice processing</option>
            <option value="notification">Customer notification</option>
            <option value="custom">Custom flow</option>
          </select>
        </label>
        <div className="automation-node-palette">
          {(Object.keys(nodeMeta) as NodeType[]).map((type) => (
            <button key={type} type="button" onClick={() => addNode(type)} disabled={running}>
              <Plus size={13} /> {nodeMeta[type].label}
            </button>
          ))}
        </div>
        <button type="button" className={`automation-connect${connectingFrom ? ' is-active' : ''}`} onClick={() => setConnectingFrom(connectingFrom ? null : nodes[0]?.id ?? null)} disabled={running || nodes.length === 0}>
          {connectingFrom ? 'Cancel connection' : 'Connect nodes'}
        </button>
        <button type="button" className="button button-primary" onClick={runWorkflow} disabled={running || nodes.length === 0}>
          <Play size={15} /> {running ? 'Running…' : 'Run workflow'}
        </button>
        <button type="button" className="text-link" onClick={reset} disabled={running}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      <div
        ref={canvasRef}
        className="automation-canvas"
        onPointerMove={onCanvasPointerMove}
        onPointerUp={() => setDragging(null)}
      >
        <svg className="automation-edges" aria-hidden="true">
          {edges.map((edge, index) => {
            const from = nodes.find((node) => node.id === edge.from)
            const to = nodes.find((node) => node.id === edge.to)
            if (!from || !to) return null
            return <line key={index} x1={from.x + 70} y1={from.y + 36} x2={to.x + 70} y2={to.y + 36} className={statuses[from.id] === 'done' && statuses[to.id] === 'done' ? 'is-done' : ''} />
          })}
        </svg>
        {nodes.map((node) => (
          <div
            key={node.id}
            className={`automation-node automation-${node.type}${statuses[node.id] ? ` is-${statuses[node.id]}` : ''}${dragging === node.id ? ' is-dragging' : ''}${connectingFrom === node.id ? ' is-connecting' : ''}`}
            style={{ left: node.x, top: node.y }}
            onPointerDown={(event) => onNodePointerDown(event, node.id)}
            onClick={() => onNodeClick(node.id)}
            role="button"
            tabIndex={0}
            aria-label={`${node.label}. ${nodeMeta[node.type].copy}`}
          >
            <b>{node.label}</b>
            <small>{nodeMeta[node.type].label}</small>
            <button type="button" className="automation-remove" onClick={(event) => { event.stopPropagation(); removeNode(node.id) }} aria-label={`Remove ${node.label}`}>
              <Trash2 size={12} />
            </button>
          </div>
        ))}
        {connectingFrom && <p className="automation-hint" role="status">Select the next node to connect from {nodes.find((node) => node.id === connectingFrom)?.label}.</p>}
      </div>

      <div className="automation-output" aria-live="polite">
        <span>OUTPUT PREVIEW</span>
        <p>{output}</p>
      </div>

      <div className="automation-legend" aria-label="Node status legend">
        <span><i className="legend-idle" /> Idle</span>
        <span><i className="legend-running" /> Running</span>
        <span><i className="legend-done" /> Complete</span>
      </div>

      <Link className="text-link" to="/lab">
        More demonstrations in the Innovation Lab <ArrowRight size={15} />
      </Link>
    </section>
  )
}

function topologicalOrder(nodes: FlowNode[], edges: FlowEdge[]) {
  const visited = new Set<string>()
  const result: string[] = []
  const visit = (id: string) => {
    if (visited.has(id)) return
    visited.add(id)
    edges.filter((edge) => edge.from === id).forEach((edge) => visit(edge.to))
    result.unshift(id)
  }
  nodes.forEach((node) => visit(node.id))
  return result.reverse()
}