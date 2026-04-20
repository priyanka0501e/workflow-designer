// ─────────────────────────────────────────────
//  components/sidebar/NodePalette.jsx
//  Drag-and-drop palette for adding new nodes
// ─────────────────────────────────────────────

import React from 'react'
import { NODE_TYPES_CONFIG } from '../../utils/nodeConfig'

export default function NodePalette() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType)
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <aside style={styles.sidebar}>
      <div style={styles.header}>
        <div style={styles.logo}>⬡</div>
        <div>
          <div style={styles.appName}>Workflow Designer</div>
          <div style={styles.appSub}>Drag nodes to canvas</div>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionLabel}>Node Types</div>
        <div style={styles.list}>
          {NODE_TYPES_CONFIG.map(cfg => (
            <div
              key={cfg.type}
              draggable
              onDragStart={e => onDragStart(e, cfg.type)}
              style={styles.item(cfg)}
              title={cfg.description}
            >
              <div style={styles.itemIcon(cfg)}>{cfg.icon}</div>
              <div style={styles.itemText}>
                <div style={styles.itemLabel}>{cfg.label}</div>
                <div style={styles.itemDesc}>{cfg.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.footer}>
        <div style={styles.tip}>💡 Click a node on canvas to edit its properties</div>
      </div>
    </aside>
  )
}

const styles = {
  sidebar: {
    width: 220,
    flexShrink: 0,
    background: '#ffffff',
    borderRight: '1px solid #e2e2de',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    padding: '16px 14px 14px',
    borderBottom: '1px solid #e2e2de',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 34,
    height: 34,
    background: '#4f46e5',
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    color: '#fff',
    flexShrink: 0,
  },
  appName: { fontSize: 14, fontWeight: 700, color: '#1a1a18' },
  appSub: { fontSize: 11, color: '#a0a09c', marginTop: 1 },
  section: { padding: '12px 12px 8px', flex: 1, overflowY: 'auto' },
  sectionLabel: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#a0a09c',
    marginBottom: 8,
    paddingLeft: 2,
  },
  list: { display: 'flex', flexDirection: 'column', gap: 5 },
  item: (cfg) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '9px 10px',
    borderRadius: 8,
    border: `1px solid ${cfg.border}`,
    background: cfg.colorLight,
    cursor: 'grab',
    userSelect: 'none',
    transition: 'all 0.15s ease',
  }),
  itemIcon: (cfg) => ({
    width: 30,
    height: 30,
    borderRadius: 6,
    background: cfg.colorLight,
    border: `1px solid ${cfg.border}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 14,
    flexShrink: 0,
  }),
  itemText: { overflow: 'hidden' },
  itemLabel: { fontSize: 13, fontWeight: 600, color: '#1a1a18' },
  itemDesc: { fontSize: 10, color: '#6b6b68', marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  footer: {
    padding: '10px 12px',
    borderTop: '1px solid #e2e2de',
  },
  tip: {
    fontSize: 11,
    color: '#a0a09c',
    background: '#f8f8f6',
    padding: '7px 10px',
    borderRadius: 6,
    lineHeight: 1.5,
  },
}
