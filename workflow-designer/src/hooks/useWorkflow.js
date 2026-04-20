// ─────────────────────────────────────────────
//  hooks/useWorkflow.js
//  Central state management hook for the workflow designer
// ─────────────────────────────────────────────

import { useState, useCallback, useRef } from 'react'
import { useNodesState, useEdgesState, addEdge, MarkerType } from 'reactflow'
import { v4 as uuidv4 } from 'uuid'
import { validateWorkflow, serializeWorkflow } from '../utils/validation'
import { simulateWorkflow } from '../api/mockApi'

// ── Default data shapes for each node type ────
const DEFAULT_DATA = {
  startNode:     { title: 'Start', metadata: [] },
  taskNode:      { title: 'New Task', description: '', assignee: '', dueDate: '' },
  approvalNode:  { title: 'Approval', approverRole: 'Manager', autoApproveThreshold: 0 },
  automatedNode: { title: 'Automated Step', action: '', parameters: {} },
  endNode:       { title: 'End', endMessage: 'Workflow complete', showSummary: true },
}

export function useWorkflow() {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])

  const [selectedNode, setSelectedNode]   = useState(null)
  const [simulationResult, setSimResult] = useState(null)
  const [isSimulating, setIsSimulating]  = useState(false)
  const [validationErrors, setValErrors] = useState([])

  // Track drop target position
  const reactFlowWrapper = useRef(null)
  const [rfInstance, setRfInstance]      = useState(null)

  // ── Edge connection ───────────────────────────
  const onConnect = useCallback(
    (params) =>
      setEdges(eds =>
        addEdge(
          {
            ...params,
            markerEnd: { type: MarkerType.ArrowClosed, width: 16, height: 16 },
            style: { strokeWidth: 2, stroke: '#4f46e5' },
            animated: false,
          },
          eds
        )
      ),
    [setEdges]
  )

  // ── Node selection ────────────────────────────
  const onNodeClick = useCallback((_, node) => {
    setSelectedNode(node)
  }, [])

  const clearSelection = useCallback(() => setSelectedNode(null), [])

  // ── Drop a new node from palette ──────────────
  const onDrop = useCallback(
    (event) => {
      event.preventDefault()
      const type = event.dataTransfer.getData('application/reactflow')
      if (!type || !rfInstance) return

      const bounds   = reactFlowWrapper.current.getBoundingClientRect()
      const position = rfInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      })

      const newNode = {
        id:       uuidv4(),
        type,
        position,
        data:     { ...DEFAULT_DATA[type] },
      }

      setNodes(nds => [...nds, newNode])
    },
    [rfInstance, setNodes]
  )

  const onDragOver = useCallback((event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  // ── Update selected node's data ───────────────
  const updateNodeData = useCallback(
    (nodeId, newData) => {
      setNodes(nds =>
        nds.map(n =>
          n.id === nodeId ? { ...n, data: { ...n.data, ...newData } } : n
        )
      )
      // Keep selectedNode in sync
      setSelectedNode(prev =>
        prev && prev.id === nodeId
          ? { ...prev, data: { ...prev.data, ...newData } }
          : prev
      )
    },
    [setNodes]
  )

  // ── Delete selected node ──────────────────────
  const deleteNode = useCallback(
    (nodeId) => {
      setNodes(nds => nds.filter(n => n.id !== nodeId))
      setEdges(eds => eds.filter(e => e.source !== nodeId && e.target !== nodeId))
      setSelectedNode(null)
    },
    [setNodes, setEdges]
  )

  // ── Simulate workflow ─────────────────────────
  const runSimulation = useCallback(async () => {
    const { valid, errors } = validateWorkflow(nodes, edges)
    setValErrors(errors)
    if (!valid) return

    setIsSimulating(true)
    setSimResult(null)
    try {
      const payload = serializeWorkflow(nodes, edges)
      const result  = await simulateWorkflow(payload)
      setSimResult(result)
    } catch (err) {
      setSimResult({ ok: false, error: err.message })
    } finally {
      setIsSimulating(false)
    }
  }, [nodes, edges])

  // ── Export as JSON file ───────────────────────
  const exportWorkflow = useCallback(() => {
    const { valid, errors } = validateWorkflow(nodes, edges)
    if (!valid) { setValErrors(errors); return }

    const data = serializeWorkflow(nodes, edges)
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url
    a.download = 'workflow.json'
    a.click()
    URL.revokeObjectURL(url)
  }, [nodes, edges])

  // ── Clear canvas ──────────────────────────────
  const clearCanvas = useCallback(() => {
    setNodes([])
    setEdges([])
    setSelectedNode(null)
    setSimResult(null)
    setValErrors([])
  }, [setNodes, setEdges])

  return {
    nodes, edges,
    onNodesChange, onEdgesChange,
    onConnect,
    onNodeClick, selectedNode, clearSelection,
    onDrop, onDragOver,
    reactFlowWrapper, setRfInstance,
    updateNodeData,
    deleteNode,
    runSimulation, isSimulating, simulationResult,
    validationErrors, setValErrors,
    exportWorkflow,
    clearCanvas,
  }
}
