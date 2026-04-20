// ─────────────────────────────────────────────
//  App.jsx
//  Root component — wires sidebar, canvas, panel
// ─────────────────────────────────────────────

import React from 'react'
import { ReactFlowProvider } from 'reactflow'

import { useWorkflow } from './hooks/useWorkflow'
import NodePalette     from './components/sidebar/NodePalette'
import WorkflowCanvas  from './components/canvas/WorkflowCanvas'
import PropertyPanel   from './components/sidebar/PropertyPanel'

export default function App() {
  const {
    nodes, edges,
    onNodesChange, onEdgesChange,
    onConnect,
    onNodeClick, selectedNode, clearSelection,
    onDrop, onDragOver,
    reactFlowWrapper, setRfInstance,
    updateNodeData, deleteNode,
    runSimulation, isSimulating, simulationResult,
    validationErrors, setValErrors,
    exportWorkflow,
    clearCanvas,
  } = useWorkflow()

  return (
    // ReactFlowProvider must wrap anything using React Flow hooks
    <ReactFlowProvider>
      <div style={styles.app}>

        {/* ── Left: Node Palette ── */}
        <NodePalette />

        {/* ── Centre: Canvas ── */}
        <WorkflowCanvas
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onDrop={onDrop}
          onDragOver={onDragOver}
          wrapperRef={reactFlowWrapper}
          onInit={setRfInstance}
          onRun={() => { setValErrors([]); runSimulation() }}
          onExport={exportWorkflow}
          onClear={clearCanvas}
          isSimulating={isSimulating}
          simulationResult={simulationResult}
          onCloseSimulation={() => {}}
          validationErrors={validationErrors}
        />

        {/* ── Right: Property Panel ── */}
        <PropertyPanel
          node={selectedNode}
          onUpdate={updateNodeData}
          onDelete={deleteNode}
          onClose={clearSelection}
        />

      </div>
    </ReactFlowProvider>
  )
}

const styles = {
  app: {
    display: 'flex',
    height: '100vh',
    overflow: 'hidden',
    background: '#f8f8f6',
  },
}
