// ─────────────────────────────────────────────
//  components/canvas/WorkflowCanvas.jsx
//  React Flow canvas with drag-drop support
// ─────────────────────────────────────────────

import React, { useCallback } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  Panel,
} from 'reactflow'
import 'reactflow/dist/style.css'

import { nodeTypes } from '../nodes/NodeTypes'
import Toolbar from './Toolbar'
import SimulationPanel from '../simulation/SimulationPanel'

export default function WorkflowCanvas({
  nodes, edges,
  onNodesChange, onEdgesChange,
  onConnect,
  onNodeClick,
  onDrop, onDragOver,
  wrapperRef, onInit,
  onRun, onExport, onClear,
  isSimulating, simulationResult, onCloseSimulation,
  validationErrors,
}) {
  const onPaneClick = useCallback(() => {
    // Deselect nodes when clicking empty canvas area
    // (handled at App level via clearSelection)
  }, [])

  return (
    <div
      ref={wrapperRef}
      style={{ flex: 1, position: 'relative', height: '100%' }}
    >
      {/* Toolbar floats above the canvas */}
      <Toolbar
        onRun={onRun}
        onExport={onExport}
        onClear={onClear}
        isSimulating={isSimulating}
        validationErrors={validationErrors}
        nodeCount={nodes.length}
        edgeCount={edges.length}
      />

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={onInit}
        nodeTypes={nodeTypes}
        deleteKeyCode="Delete"
        fitView
        fitViewOptions={{ padding: 0.3 }}
        minZoom={0.3}
        maxZoom={2}
        defaultEdgeOptions={{
          style: { strokeWidth: 2, stroke: '#4f46e5' },
          animated: false,
        }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1.2} color="#d4d4d0" />
        <Controls position="bottom-right" />
        <MiniMap
          position="bottom-left"
          nodeColor={(n) => {
            const map = {
              startNode:     '#16a34a',
              taskNode:      '#2563eb',
              approvalNode:  '#d97706',
              automatedNode: '#7c3aed',
              endNode:       '#dc2626',
            }
            return map[n.type] || '#888'
          }}
          maskColor="rgba(248,248,246,0.85)"
          style={{ marginBottom: 56 }}
        />

        {/* Empty canvas hint */}
        {nodes.length === 0 && (
          <Panel position="top-center" style={{ marginTop: 80, pointerEvents: 'none' }}>
            <div style={styles.emptyHint}>
              <div style={styles.emptyHintIcon}>🎨</div>
              <div style={styles.emptyHintText}>Drag nodes from the left panel to start building your workflow</div>
            </div>
          </Panel>
        )}
      </ReactFlow>

      {/* Simulation results panel */}
      <SimulationPanel result={simulationResult} onClose={onCloseSimulation} />
    </div>
  )
}

const styles = {
  emptyHint: {
    background: 'rgba(255,255,255,0.9)',
    border: '1px dashed #c8c8c4',
    borderRadius: 12,
    padding: '16px 24px',
    textAlign: 'center',
    pointerEvents: 'none',
  },
  emptyHintIcon: { fontSize: 28, marginBottom: 8 },
  emptyHintText: { fontSize: 13, color: '#6b6b68', maxWidth: 260 },
}
