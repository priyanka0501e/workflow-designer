// ─────────────────────────────────────────────
//  api/mockApi.js
//  Simulates a backend REST API with fake async delays
// ─────────────────────────────────────────────

/** Simulate network latency */
const delay = (ms = 300) => new Promise(res => setTimeout(res, ms))

// ── Static Data ──────────────────────────────

const AUTOMATIONS = [
  {
    id: 'send_email',
    label: 'Send Email',
    description: 'Send an email to one or more recipients',
    parameters: [
      { key: 'to',      label: 'To (email)',   type: 'text',   placeholder: 'user@example.com' },
      { key: 'subject', label: 'Subject',       type: 'text',   placeholder: 'Hello from workflow' },
      { key: 'body',    label: 'Body',          type: 'textarea', placeholder: 'Email body…' },
    ],
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    description: 'Create a document from a template',
    parameters: [
      { key: 'template', label: 'Template Name', type: 'text', placeholder: 'invoice_template' },
      { key: 'output',   label: 'Output Path',   type: 'text', placeholder: '/docs/output.pdf' },
      { key: 'format',   label: 'Format',        type: 'select', options: ['pdf', 'docx', 'html'] },
    ],
  },
  {
    id: 'webhook',
    label: 'Call Webhook',
    description: 'POST data to an external URL',
    parameters: [
      { key: 'url',     label: 'URL',     type: 'text', placeholder: 'https://hooks.example.com/…' },
      { key: 'payload', label: 'Payload (JSON)', type: 'textarea', placeholder: '{"key": "value"}' },
    ],
  },
  {
    id: 'update_db',
    label: 'Update Database',
    description: 'Write a record to a database table',
    parameters: [
      { key: 'table',  label: 'Table',  type: 'text', placeholder: 'users' },
      { key: 'record', label: 'Record (JSON)', type: 'textarea', placeholder: '{"status": "approved"}' },
    ],
  },
]

// ── API Functions ─────────────────────────────

/**
 * GET /automations
 * Returns the list of available automation actions.
 */
export async function getAutomations() {
  await delay(200)
  return { ok: true, data: AUTOMATIONS }
}

/**
 * POST /simulate
 * Accepts a serialised workflow graph and returns step-by-step execution output.
 * @param {object} workflow  { nodes: [], edges: [] }
 */
export async function simulateWorkflow(workflow) {
  await delay(600)

  const { nodes, edges } = workflow

  // ── Validation ───────────────────────────────
  const hasStart = nodes.some(n => n.type === 'startNode')
  const hasEnd   = nodes.some(n => n.type === 'endNode')

  if (!hasStart) return { ok: false, error: 'Workflow must contain a Start node.' }
  if (!hasEnd)   return { ok: false, error: 'Workflow must contain an End node.' }
  if (edges.length === 0) return { ok: false, error: 'Nodes must be connected with edges.' }

  // ── Topological walk ─────────────────────────
  // Build adjacency map: nodeId → [targetNodeId, …]
  const adj = {}
  nodes.forEach(n => { adj[n.id] = [] })
  edges.forEach(e => { if (adj[e.source]) adj[e.source].push(e.target) })

  // Find start node
  const startNode = nodes.find(n => n.type === 'startNode')

  // BFS to produce ordered execution list
  const visited = new Set()
  const queue   = [startNode.id]
  const ordered = []

  while (queue.length) {
    const id = queue.shift()
    if (visited.has(id)) continue
    visited.add(id)
    const node = nodes.find(n => n.id === id)
    if (node) {
      ordered.push(node)
      ;(adj[id] || []).forEach(t => queue.push(t))
    }
  }

  // Warn about disconnected nodes
  const disconnected = nodes.filter(n => !visited.has(n.id))

  // ── Build execution steps ─────────────────────
  const steps = ordered.map((node, idx) => {
    const base = {
      step:   idx + 1,
      nodeId: node.id,
      type:   node.type,
      status: 'success',
    }

    switch (node.type) {
      case 'startNode':
        return { ...base, label: `▶ Start — "${node.data.title || 'Start'}"`, detail: node.data.metadata ? `Metadata: ${JSON.stringify(node.data.metadata)}` : 'No metadata.' }

      case 'taskNode':
        return { ...base, label: `📋 Task — "${node.data.title || 'Unnamed Task'}"`, detail: `Assigned to: ${node.data.assignee || 'Unassigned'}  |  Due: ${node.data.dueDate || 'No due date'}` }

      case 'approvalNode': {
        const threshold = Number(node.data.autoApproveThreshold) || 0
        const autoApproved = threshold >= 80
        return {
          ...base,
          label:  `✅ Approval — "${node.data.title || 'Approval'}"`,
          detail: `Role: ${node.data.approverRole || 'Any'}  |  Threshold: ${threshold}%  |  Auto-approved: ${autoApproved ? 'Yes' : 'No'}`,
          status: autoApproved ? 'auto' : 'pending',
        }
      }

      case 'automatedNode':
        return { ...base, label: `⚙️ Automated — "${node.data.title || 'Automated Step'}"`, detail: `Action: ${node.data.action || 'None selected'}  |  Params: ${JSON.stringify(node.data.parameters || {})}` }

      case 'endNode':
        return { ...base, label: `⏹ End — "${node.data.endMessage || 'Workflow complete'}"`, detail: node.data.showSummary ? `Summary enabled. Visited ${ordered.length} nodes.` : 'Summary disabled.' }

      default:
        return { ...base, label: `Node — ${node.type}`, detail: '' }
    }
  })

  return {
    ok: true,
    data: {
      steps,
      totalNodes:    nodes.length,
      totalEdges:    edges.length,
      executedNodes: ordered.length,
      disconnected:  disconnected.map(n => n.data?.title || n.id),
    },
  }
}
