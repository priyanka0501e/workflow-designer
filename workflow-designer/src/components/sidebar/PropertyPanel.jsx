// ─────────────────────────────────────────────
//  components/sidebar/PropertyPanel.jsx
//  Right panel shown when a node is selected
// ─────────────────────────────────────────────

import React from 'react'
import { getNodeConfig } from '../../utils/nodeConfig'
import {
  StartNodeForm,
  TaskNodeForm,
  ApprovalNodeForm,
  AutomatedNodeForm,
  EndNodeForm,
} from '../forms/NodeForms'

const FORM_MAP = {
  startNode:     StartNodeForm,
  taskNode:      TaskNodeForm,
  approvalNode:  ApprovalNodeForm,
  automatedNode: AutomatedNodeForm,
  endNode:       EndNodeForm,
}

export default function PropertyPanel({ node, onUpdate, onDelete, onClose }) {
  if (!node) return <EmptyState />

  const cfg       = getNodeConfig(node.type)
  const FormComp  = FORM_MAP[node.type]

  const handleChange = (patch) => onUpdate(node.id, patch)

  return (
    <aside style={styles.panel}>
      {/* Header */}
      <div style={styles.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, overflow: 'hidden' }}>
          <div style={styles.iconBadge(cfg)}>{cfg.icon}</div>
          <div style={{ overflow: 'hidden' }}>
            <div style={styles.nodeType(cfg)}>{cfg.label} Node</div>
            <div style={styles.nodeTitle}>{node.data?.title || 'Untitled'}</div>
          </div>
        </div>
        <button onClick={onClose} style={styles.closeBtn} title="Close panel">✕</button>
      </div>

      {/* Form */}
      <div style={styles.formBody}>
        <div style={styles.sectionLabel}>Properties</div>
        {FormComp ? (
          <FormComp data={node.data} onChange={handleChange} />
        ) : (
          <p style={{ fontSize: 12, color: '#a0a09c' }}>No form for this node type.</p>
        )}
      </div>

      {/* Footer actions */}
      <div style={styles.footer}>
        <div style={styles.nodeId}>ID: {node.id.slice(0, 8)}…</div>
        <button
          className="btn-danger"
          onClick={() => onDelete(node.id)}
        >
          🗑 Delete Node
        </button>
      </div>
    </aside>
  )
}

function EmptyState() {
  return (
    <aside style={styles.panel}>
      <div style={styles.emptyState}>
        <div style={styles.emptyIcon}>🎯</div>
        <div style={styles.emptyTitle}>Select a node</div>
        <div style={styles.emptyText}>Click any node on the canvas to view and edit its properties here.</div>
      </div>
    </aside>
  )
}

const styles = {
  panel: {
    width: 280,
    flexShrink: 0,
    background: '#ffffff',
    borderLeft: '1px solid #e2e2de',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    padding: '14px 14px 12px',
    borderBottom: '1px solid #e2e2de',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  iconBadge: (cfg) => ({
    width: 36,
    height: 36,
    borderRadius: 8,
    background: cfg.colorLight,
    border: `1px solid ${cfg.border}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
    flexShrink: 0,
  }),
  nodeType: (cfg) => ({
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: cfg.color,
  }),
  nodeTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: '#1a1a18',
    marginTop: 1,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    fontSize: 16,
    color: '#a0a09c',
    cursor: 'pointer',
    padding: '2px 4px',
    borderRadius: 4,
    flexShrink: 0,
  },
  formBody: {
    flex: 1,
    overflowY: 'auto',
    padding: '14px 14px',
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#a0a09c',
    marginBottom: 12,
  },
  footer: {
    padding: '10px 14px',
    borderTop: '1px solid #e2e2de',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  nodeId: { fontSize: 10, color: '#c0c0ba', fontFamily: 'monospace' },

  // Empty state
  emptyState: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 24px',
    textAlign: 'center',
    color: '#a0a09c',
  },
  emptyIcon: { fontSize: 36, marginBottom: 12 },
  emptyTitle: { fontSize: 14, fontWeight: 600, color: '#6b6b68', marginBottom: 6 },
  emptyText: { fontSize: 12, lineHeight: 1.6 },
}
