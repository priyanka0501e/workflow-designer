// ─────────────────────────────────────────────
//  components/nodes/BaseNode.jsx
//  Reusable wrapper rendered by every node type
// ─────────────────────────────────────────────

import React from 'react'
import { Handle, Position } from 'reactflow'
import { getNodeConfig } from '../../utils/nodeConfig'

const styles = {
  node: (cfg, selected) => ({
    background: cfg.colorLight,
    border: `2px solid ${selected ? cfg.color : cfg.border}`,
    borderRadius: 12,
    minWidth: 180,
    maxWidth: 220,
    boxShadow: selected
      ? `0 0 0 3px ${cfg.color}33, 0 4px 16px rgba(0,0,0,0.12)`
      : '0 2px 8px rgba(0,0,0,0.08)',
    transition: 'all 0.15s ease',
    cursor: 'pointer',
    fontFamily: 'inherit',
  }),
  header: (cfg) => ({
    padding: '8px 12px',
    borderBottom: `1px solid ${cfg.border}`,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  }),
  icon: { fontSize: 14 },
  label: (cfg) => ({
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    color: cfg.color,
  }),
  body: { padding: '8px 12px 10px' },
  title: {
    fontSize: 13,
    fontWeight: 600,
    color: '#1a1a18',
    marginBottom: 2,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  subtitle: {
    fontSize: 11,
    color: '#6b6b68',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
}

/**
 * BaseNode — wraps all custom node types.
 * Renders top/bottom handles and a header + body layout.
 *
 * Props:
 *   type       — node type string (maps to NODE_TYPES_CONFIG)
 *   title      — main label shown in node body
 *   subtitle   — secondary info line
 *   selected   — boolean from React Flow
 *   hideSource — hide bottom handle (for End node)
 *   hideTarget — hide top handle (for Start node)
 */
export default function BaseNode({
  type, title, subtitle, selected,
  hideSource = false, hideTarget = false,
}) {
  const cfg = getNodeConfig(type)

  return (
    <div style={styles.node(cfg, selected)}>
      {/* Target handle (top) */}
      {!hideTarget && (
        <Handle
          type="target"
          position={Position.Top}
          style={{ background: cfg.color, borderColor: '#fff' }}
        />
      )}

      {/* Header */}
      <div style={styles.header(cfg)}>
        <span style={styles.icon}>{cfg.icon}</span>
        <span style={styles.label(cfg)}>{cfg.label}</span>
      </div>

      {/* Body */}
      <div style={styles.body}>
        <div style={styles.title}>{title || 'Untitled'}</div>
        {subtitle && <div style={styles.subtitle}>{subtitle}</div>}
      </div>

      {/* Source handle (bottom) */}
      {!hideSource && (
        <Handle
          type="source"
          position={Position.Bottom}
          style={{ background: cfg.color, borderColor: '#fff' }}
        />
      )}
    </div>
  )
}
