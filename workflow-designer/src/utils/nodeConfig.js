// ─────────────────────────────────────────────
//  utils/nodeConfig.js
//  Central definition of node types, colours, labels
// ─────────────────────────────────────────────

export const NODE_TYPES_CONFIG = [
  {
    type:        'startNode',
    label:       'Start',
    icon:        '▶',
    color:       '#16a34a',
    colorLight:  '#f0fdf4',
    border:      '#86efac',
    description: 'Entry point of the workflow',
  },
  {
    type:        'taskNode',
    label:       'Task',
    icon:        '📋',
    color:       '#2563eb',
    colorLight:  '#eff6ff',
    border:      '#93c5fd',
    description: 'A manual task assigned to someone',
  },
  {
    type:        'approvalNode',
    label:       'Approval',
    icon:        '✅',
    color:       '#d97706',
    colorLight:  '#fffbeb',
    border:      '#fcd34d',
    description: 'Requires approval before proceeding',
  },
  {
    type:        'automatedNode',
    label:       'Automated',
    icon:        '⚙️',
    color:       '#7c3aed',
    colorLight:  '#f5f3ff',
    border:      '#c4b5fd',
    description: 'Runs an automated action',
  },
  {
    type:        'endNode',
    label:       'End',
    icon:        '⏹',
    color:       '#dc2626',
    colorLight:  '#fef2f2',
    border:      '#fca5a5',
    description: 'Terminal node of the workflow',
  },
]

export const getNodeConfig = (type) =>
  NODE_TYPES_CONFIG.find(c => c.type === type) || NODE_TYPES_CONFIG[0]
