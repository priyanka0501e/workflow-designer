// ─────────────────────────────────────────────
//  components/forms/NodeForms.jsx
//  Editable form panels for each node type
// ─────────────────────────────────────────────

import React, { useState, useEffect } from 'react'
import { getAutomations } from '../../api/mockApi'

/* ── Shared Field ────────────────────────────── */
function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: '#6b6b68', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        {label}
      </label>
      {children}
    </div>
  )
}

/* ── Start Node Form ─────────────────────────── */
export function StartNodeForm({ data, onChange }) {
  const metadata = Array.isArray(data.metadata) ? data.metadata : []

  const addMeta = () =>
    onChange({ metadata: [...metadata, { key: '', value: '' }] })

  const updateMeta = (idx, field, val) => {
    const updated = metadata.map((m, i) => i === idx ? { ...m, [field]: val } : m)
    onChange({ metadata: updated })
  }

  const removeMeta = (idx) =>
    onChange({ metadata: metadata.filter((_, i) => i !== idx) })

  return (
    <div>
      <Field label="Title">
        <input
          type="text"
          value={data.title || ''}
          onChange={e => onChange({ title: e.target.value })}
          placeholder="Workflow start title"
        />
      </Field>

      <Field label="Metadata (key-value pairs)">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {metadata.map((m, idx) => (
            <div key={idx} style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
              <input
                type="text"
                value={m.key}
                onChange={e => updateMeta(idx, 'key', e.target.value)}
                placeholder="key"
                style={{ flex: 1 }}
              />
              <span style={{ color: '#a0a09c', fontSize: 12 }}>:</span>
              <input
                type="text"
                value={m.value}
                onChange={e => updateMeta(idx, 'value', e.target.value)}
                placeholder="value"
                style={{ flex: 1 }}
              />
              <button
                onClick={() => removeMeta(idx)}
                style={{ background: 'none', border: 'none', color: '#dc2626', fontSize: 15, cursor: 'pointer', padding: '0 2px' }}
                title="Remove"
              >×</button>
            </div>
          ))}
          <button onClick={addMeta} className="btn-ghost" style={{ fontSize: 12, padding: '5px 10px', marginTop: 2 }}>
            + Add field
          </button>
        </div>
      </Field>
    </div>
  )
}

/* ── Task Node Form ──────────────────────────── */
export function TaskNodeForm({ data, onChange }) {
  return (
    <div>
      <Field label="Title">
        <input type="text" value={data.title || ''} onChange={e => onChange({ title: e.target.value })} placeholder="Task name" />
      </Field>
      <Field label="Description">
        <textarea value={data.description || ''} onChange={e => onChange({ description: e.target.value })} placeholder="What needs to be done…" />
      </Field>
      <Field label="Assignee">
        <input type="text" value={data.assignee || ''} onChange={e => onChange({ assignee: e.target.value })} placeholder="Name or email" />
      </Field>
      <Field label="Due Date">
        <input type="date" value={data.dueDate || ''} onChange={e => onChange({ dueDate: e.target.value })} />
      </Field>
    </div>
  )
}

/* ── Approval Node Form ──────────────────────── */
export function ApprovalNodeForm({ data, onChange }) {
  const threshold = data.autoApproveThreshold ?? 0
  return (
    <div>
      <Field label="Title">
        <input type="text" value={data.title || ''} onChange={e => onChange({ title: e.target.value })} placeholder="Approval step name" />
      </Field>
      <Field label="Approver Role">
        <select value={data.approverRole || 'Manager'} onChange={e => onChange({ approverRole: e.target.value })}>
          {['Manager', 'Director', 'VP', 'CEO', 'Finance', 'Legal', 'HR', 'Any'].map(r => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </Field>
      <Field label={`Auto-approve Threshold: ${threshold}%`}>
        <input
          type="range"
          min={0} max={100} step={5}
          value={threshold}
          onChange={e => onChange({ autoApproveThreshold: Number(e.target.value) })}
          style={{ width: '100%' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#a0a09c', marginTop: 2 }}>
          <span>Manual (0%)</span>
          <span>Auto (100%)</span>
        </div>
        {threshold >= 80 && (
          <div style={{ marginTop: 6, padding: '5px 8px', background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 6, fontSize: 11, color: '#16a34a' }}>
            ✅ Requests will be auto-approved
          </div>
        )}
      </Field>
    </div>
  )
}

/* ── Automated Node Form ─────────────────────── */
export function AutomatedNodeForm({ data, onChange }) {
  const [automations, setAutomations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAutomations().then(res => {
      if (res.ok) setAutomations(res.data)
      setLoading(false)
    })
  }, [])

  const selectedAction = automations.find(a => a.id === data.action)

  const handleActionChange = (actionId) => {
    // Reset parameters when action changes
    onChange({ action: actionId, parameters: {} })
  }

  const handleParamChange = (key, value) => {
    onChange({ parameters: { ...data.parameters, [key]: value } })
  }

  return (
    <div>
      <Field label="Title">
        <input type="text" value={data.title || ''} onChange={e => onChange({ title: e.target.value })} placeholder="Step name" />
      </Field>

      <Field label="Action">
        {loading ? (
          <div style={{ fontSize: 12, color: '#a0a09c', padding: '8px 0' }}>Loading actions…</div>
        ) : (
          <select value={data.action || ''} onChange={e => handleActionChange(e.target.value)}>
            <option value="">— Select an action —</option>
            {automations.map(a => (
              <option key={a.id} value={a.id}>{a.label}</option>
            ))}
          </select>
        )}
      </Field>

      {/* Dynamic parameters for selected action */}
      {selectedAction && (
        <div>
          <div style={{ fontSize: 11, color: '#6b6b68', marginBottom: 10, padding: '6px 8px', background: '#f5f3ff', borderRadius: 6, borderLeft: '3px solid #7c3aed' }}>
            {selectedAction.description}
          </div>
          {selectedAction.parameters.map(param => (
            <Field key={param.key} label={param.label}>
              {param.type === 'textarea' ? (
                <textarea
                  value={data.parameters?.[param.key] || ''}
                  onChange={e => handleParamChange(param.key, e.target.value)}
                  placeholder={param.placeholder}
                />
              ) : param.type === 'select' ? (
                <select
                  value={data.parameters?.[param.key] || ''}
                  onChange={e => handleParamChange(param.key, e.target.value)}
                >
                  <option value="">— Choose —</option>
                  {param.options.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <input
                  type="text"
                  value={data.parameters?.[param.key] || ''}
                  onChange={e => handleParamChange(param.key, e.target.value)}
                  placeholder={param.placeholder}
                />
              )}
            </Field>
          ))}
        </div>
      )}
    </div>
  )
}

/* ── End Node Form ───────────────────────────── */
export function EndNodeForm({ data, onChange }) {
  return (
    <div>
      <Field label="Title">
        <input type="text" value={data.title || ''} onChange={e => onChange({ title: e.target.value })} placeholder="End node label" />
      </Field>
      <Field label="End Message">
        <textarea
          value={data.endMessage || ''}
          onChange={e => onChange({ endMessage: e.target.value })}
          placeholder="Message shown when workflow completes"
        />
      </Field>
      <Field label="Show Summary">
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', textTransform: 'none', fontSize: 13, fontWeight: 400 }}>
          <input
            type="checkbox"
            checked={!!data.showSummary}
            onChange={e => onChange({ showSummary: e.target.checked })}
            style={{ width: 15, height: 15, accentColor: '#4f46e5' }}
          />
          Display execution summary at end
        </label>
      </Field>
    </div>
  )
}
