// ─────────────────────────────────────────────
//  utils/validation.js
//  Client-side workflow validation helpers
// ─────────────────────────────────────────────

/**
 * Validates the workflow graph before simulation or export.
 * @param {Node[]} nodes   React Flow nodes
 * @param {Edge[]} edges   React Flow edges
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateWorkflow(nodes, edges) {
  const errors = []

  if (nodes.length === 0) {
    errors.push('The canvas is empty. Add at least a Start and End node.')
    return { valid: false, errors }
  }

  const hasStart = nodes.some(n => n.type === 'startNode')
  const hasEnd   = nodes.some(n => n.type === 'endNode')
  const startCount = nodes.filter(n => n.type === 'startNode').length

  if (!hasStart) errors.push('A Start node is required.')
  if (!hasEnd)   errors.push('An End node is required.')
  if (startCount > 1) errors.push('Only one Start node is allowed.')
  if (edges.length === 0 && nodes.length > 1) errors.push('Nodes must be connected with edges.')

  // Check for nodes with no connections at all
  if (nodes.length > 1) {
    const connectedIds = new Set([
      ...edges.map(e => e.source),
      ...edges.map(e => e.target),
    ])
    const isolated = nodes.filter(n => !connectedIds.has(n.id))
    if (isolated.length > 0) {
      const names = isolated.map(n => `"${n.data?.title || n.type}"`)
      errors.push(`Isolated nodes (not connected): ${names.join(', ')}`)
    }
  }

  return { valid: errors.length === 0, errors }
}

/**
 * Serialize the workflow into a clean JSON structure for export / API.
 * @param {Node[]} nodes
 * @param {Edge[]} edges
 * @returns {object}
 */
export function serializeWorkflow(nodes, edges) {
  return {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    nodes: nodes.map(n => ({
      id:       n.id,
      type:     n.type,
      position: n.position,
      data:     n.data,
    })),
    edges: edges.map(e => ({
      id:     e.id,
      source: e.source,
      target: e.target,
      label:  e.label || '',
    })),
  }
}
