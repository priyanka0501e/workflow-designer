// ─────────────────────────────────────────────
//  components/canvas/Toolbar.jsx
//  Top toolbar with workflow actions
// ─────────────────────────────────────────────

import React from 'react'

export default function Toolbar({
  onRun,
  onExport,
  onClear,
  isSimulating,
  validationErrors,
  nodeCount,
  edgeCount,
}) {
  return (
    <div style={styles.wrapper}>
      <div style={styles.toolbar}>
        {/* Left: stats */}
        <div style={styles.stats}>
          <Stat label="Nodes" value={nodeCount} color="#4f46e5" />
          <Stat label="Edges" value={edgeCount} color="#7c3aed" />
        </div>

        {/* Center: validation errors */}
        {validationErrors.length > 0 && (
          <div style={styles.errors}>
            {validationErrors.map((err, i) => (
              <div key={i} style={styles.errorItem}>⚠ {err}</div>
            ))}
          </div>
        )}

        {/* Right: actions */}
        <div style={styles.actions}>
          <button className="btn-ghost" onClick={onClear} title="Clear canvas">
            🗑 Clear
          </button>
          <button className="btn-ghost" onClick={onExport} title="Export as JSON">
            ⬇ Export JSON
          </button>
          <button
            className="btn-success"
            onClick={onRun}
            disabled={isSimulating}
          >
            {isSimulating ? '⏳ Running…' : '▶ Run Workflow'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value, color }) {
  return (
    <div style={styles.stat}>
      <span style={{ ...styles.statValue, color }}>{value}</span>
      <span style={styles.statLabel}>{label}</span>
    </div>
  )
}

const styles = {
  wrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    pointerEvents: 'none',
  },
  toolbar: {
    margin: '12px 12px 0',
    background: 'rgba(255,255,255,0.95)',
    backdropFilter: 'blur(8px)',
    border: '1px solid #e2e2de',
    borderRadius: 10,
    padding: '8px 12px',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    pointerEvents: 'all',
  },
  stats: {
    display: 'flex',
    gap: 14,
    flexShrink: 0,
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    lineHeight: 1.2,
  },
  statValue: { fontSize: 16, fontWeight: 700 },
  statLabel: { fontSize: 10, color: '#a0a09c', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.04em' },
  errors: {
    flex: 1,
    display: 'flex',
    flexWrap: 'wrap',
    gap: 5,
    overflow: 'hidden',
  },
  errorItem: {
    fontSize: 11,
    background: '#fef2f2',
    color: '#dc2626',
    border: '1px solid #fecaca',
    borderRadius: 6,
    padding: '3px 8px',
    whiteSpace: 'nowrap',
  },
  actions: {
    display: 'flex',
    gap: 6,
    alignItems: 'center',
    marginLeft: 'auto',
    flexShrink: 0,
  },
}
