// ─────────────────────────────────────────────
//  components/simulation/SimulationPanel.jsx
//  Displays step-by-step execution output
// ─────────────────────────────────────────────

import React, { useState } from 'react'

const STATUS_STYLE = {
  success: { bg: '#f0fdf4', color: '#16a34a', border: '#86efac', dot: '#16a34a' },
  auto:    { bg: '#eff6ff', color: '#2563eb', border: '#93c5fd', dot: '#2563eb' },
  pending: { bg: '#fffbeb', color: '#d97706', border: '#fcd34d', dot: '#d97706' },
  error:   { bg: '#fef2f2', color: '#dc2626', border: '#fca5a5', dot: '#dc2626' },
}

export default function SimulationPanel({ result, onClose }) {
  const [collapsed, setCollapsed] = useState(false)

  if (!result) return null

  return (
    <div style={styles.overlay}>
      <div style={styles.panel}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <span style={styles.headerIcon}>{result.ok ? '✅' : '❌'}</span>
            <div>
              <div style={styles.headerTitle}>
                {result.ok ? 'Simulation Complete' : 'Simulation Failed'}
              </div>
              {result.ok && (
                <div style={styles.headerMeta}>
                  {result.data.executedNodes}/{result.data.totalNodes} nodes executed · {result.data.totalEdges} edges
                </div>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              style={styles.iconBtn}
              onClick={() => setCollapsed(c => !c)}
              title={collapsed ? 'Expand' : 'Collapse'}
            >
              {collapsed ? '▲' : '▼'}
            </button>
            <button style={styles.iconBtn} onClick={onClose} title="Close">✕</button>
          </div>
        </div>

        {!collapsed && (
          <div style={styles.body}>
            {result.ok ? (
              <>
                {/* Execution steps */}
                <div style={styles.stepsList}>
                  {result.data.steps.map(step => {
                    const s = STATUS_STYLE[step.status] || STATUS_STYLE.success
                    return (
                      <div key={step.step} style={{ ...styles.step, background: s.bg, border: `1px solid ${s.border}` }}>
                        <div style={styles.stepHeader}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ ...styles.stepDot, background: s.dot }} />
                            <span style={styles.stepNum}>Step {step.step}</span>
                          </div>
                          <span style={{ ...styles.stepBadge, color: s.color, background: 'rgba(255,255,255,0.7)' }}>
                            {step.status === 'auto' ? 'auto-approved' : step.status}
                          </span>
                        </div>
                        <div style={{ ...styles.stepLabel, color: s.color === '#16a34a' ? '#1a1a18' : s.color }}>
                          {step.label}
                        </div>
                        {step.detail && <div style={styles.stepDetail}>{step.detail}</div>}
                      </div>
                    )
                  })}
                </div>

                {/* Disconnected node warnings */}
                {result.data.disconnected?.length > 0 && (
                  <div style={styles.warning}>
                    ⚠ Nodes not reached: {result.data.disconnected.join(', ')}
                  </div>
                )}
              </>
            ) : (
              <div style={styles.errorBox}>
                <strong>Error:</strong> {result.error}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  overlay: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    zIndex: 20,
    pointerEvents: 'none',
  },
  panel: {
    background: 'rgba(255,255,255,0.97)',
    backdropFilter: 'blur(12px)',
    border: '1px solid #e2e2de',
    borderRadius: 12,
    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
    overflow: 'hidden',
    pointerEvents: 'all',
    maxHeight: 320,
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    padding: '10px 14px',
    borderBottom: '1px solid #e2e2de',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: '#fafaf8',
    flexShrink: 0,
  },
  headerLeft: { display: 'flex', alignItems: 'center', gap: 10 },
  headerIcon: { fontSize: 20 },
  headerTitle: { fontSize: 14, fontWeight: 700, color: '#1a1a18' },
  headerMeta: { fontSize: 11, color: '#6b6b68', marginTop: 1 },
  iconBtn: {
    background: 'none',
    border: '1px solid #e2e2de',
    borderRadius: 6,
    padding: '4px 8px',
    fontSize: 12,
    cursor: 'pointer',
    color: '#6b6b68',
  },
  body: { overflowY: 'auto', padding: '10px 12px', flex: 1 },
  stepsList: { display: 'flex', flexDirection: 'column', gap: 6 },
  step: {
    borderRadius: 8,
    padding: '8px 12px',
  },
  stepHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 3,
  },
  stepDot: { width: 7, height: 7, borderRadius: '50%' },
  stepNum: { fontSize: 10, fontWeight: 700, color: '#a0a09c', textTransform: 'uppercase', letterSpacing: '0.06em' },
  stepBadge: { fontSize: 10, fontWeight: 600, padding: '2px 6px', borderRadius: 99 },
  stepLabel: { fontSize: 13, fontWeight: 600, marginBottom: 2 },
  stepDetail: { fontSize: 11, color: '#6b6b68', lineHeight: 1.5 },
  warning: {
    marginTop: 8,
    padding: '7px 10px',
    background: '#fffbeb',
    border: '1px solid #fcd34d',
    borderRadius: 6,
    fontSize: 11,
    color: '#92400e',
  },
  errorBox: {
    padding: '10px 12px',
    background: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: 8,
    fontSize: 13,
    color: '#dc2626',
  },
}
