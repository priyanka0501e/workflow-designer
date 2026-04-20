// ─────────────────────────────────────────────
//  components/nodes/NodeTypes.jsx
//  Exports all five custom React Flow node types
// ─────────────────────────────────────────────

import React from 'react'
import BaseNode from './BaseNode'

/* ── Start Node ──────────────────────────────── */
export function StartNode({ data, selected }) {
  const metaCount = Array.isArray(data.metadata) ? data.metadata.length : 0
  return (
    <BaseNode
      type="startNode"
      title={data.title || 'Start'}
      subtitle={metaCount > 0 ? `${metaCount} metadata field${metaCount > 1 ? 's' : ''}` : 'Entry point'}
      selected={selected}
      hideTarget
    />
  )
}

/* ── Task Node ───────────────────────────────── */
export function TaskNode({ data, selected }) {
  return (
    <BaseNode
      type="taskNode"
      title={data.title || 'New Task'}
      subtitle={data.assignee ? `Assignee: ${data.assignee}` : data.description || 'No description'}
      selected={selected}
    />
  )
}

/* ── Approval Node ───────────────────────────── */
export function ApprovalNode({ data, selected }) {
  const threshold = data.autoApproveThreshold ?? 0
  return (
    <BaseNode
      type="approvalNode"
      title={data.title || 'Approval'}
      subtitle={`Role: ${data.approverRole || 'Any'} · ${threshold}% threshold`}
      selected={selected}
    />
  )
}

/* ── Automated Node ──────────────────────────── */
export function AutomatedNode({ data, selected }) {
  return (
    <BaseNode
      type="automatedNode"
      title={data.title || 'Automated Step'}
      subtitle={data.action ? `Action: ${data.action}` : 'No action selected'}
      selected={selected}
    />
  )
}

/* ── End Node ────────────────────────────────── */
export function EndNode({ data, selected }) {
  return (
    <BaseNode
      type="endNode"
      title={data.title || 'End'}
      subtitle={data.endMessage || 'Workflow complete'}
      selected={selected}
      hideSource
    />
  )
}

/* ── Registry for React Flow ─────────────────── */
export const nodeTypes = {
  startNode:     StartNode,
  taskNode:      TaskNode,
  approvalNode:  ApprovalNode,
  automatedNode: AutomatedNode,
  endNode:       EndNode,
}
