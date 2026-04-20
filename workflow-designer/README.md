# Workflow Designer

A full-stack frontend prototype of a drag-and-drop workflow builder built with React + React Flow.

---

## Features

- **Drag & Drop Canvas** — drag node types from the left panel onto the canvas
- **5 Node Types** — Start, Task, Approval, Automated, End
- **Editable Properties** — click any node to edit its fields in the right panel
- **Connect Nodes** — drag from the bottom handle of one node to the top handle of another
- **Delete Nodes/Edges** — select and press `Delete`, or use the "Delete Node" button in the panel
- **Mock API** — `GET /automations` returns actions; `POST /simulate` runs the workflow
- **Run Simulation** — click "Run Workflow" to execute step-by-step with output panel
- **Export JSON** — download the workflow as a structured JSON file
- **Validation** — checks for Start node, End node, and connected graph before running

---

## Project Structure

```
src/
├── api/
│   └── mockApi.js              # Mock REST API (getAutomations, simulateWorkflow)
├── components/
│   ├── canvas/
│   │   ├── WorkflowCanvas.jsx  # React Flow canvas wrapper
│   │   └── Toolbar.jsx         # Top toolbar (Run, Export, Clear, stats)
│   ├── forms/
│   │   └── NodeForms.jsx       # Per-node editable form components
│   ├── nodes/
│   │   ├── BaseNode.jsx        # Shared node card layout
│   │   └── NodeTypes.jsx       # All 5 custom node type components + registry
│   ├── sidebar/
│   │   ├── NodePalette.jsx     # Left drag-and-drop palette
│   │   └── PropertyPanel.jsx   # Right property editor panel
│   └── simulation/
│       └── SimulationPanel.jsx # Step-by-step execution output
├── hooks/
│   └── useWorkflow.js          # Central workflow state hook
├── utils/
│   ├── nodeConfig.js           # Node type definitions (colors, icons, labels)
│   └── validation.js           # Client-side validation + JSON serializer
├── App.jsx                     # Root component
├── main.jsx                    # Entry point
└── index.css                   # Global styles
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Install & Run

```bash
# 1. Unzip the project
unzip workflow-designer.zip
cd workflow-designer

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## How to Use

### Building a Workflow

1. **Drag** a node type from the left sidebar onto the canvas
2. **Click** a node to open its property editor on the right
3. **Connect** nodes by dragging from the **bottom handle** of one node to the **top handle** of another
4. **Delete** a node by selecting it and pressing `Delete`, or clicking "Delete Node" in the panel
5. **Delete** an edge by clicking it and pressing `Delete`

### Running a Simulation

1. Build a workflow with at least a **Start** and **End** node, connected by edges
2. Click **▶ Run Workflow** in the toolbar
3. The simulation panel appears at the bottom with step-by-step execution output

### Exporting

- Click **⬇ Export JSON** to download the workflow as `workflow.json`

---

## Node Types & Fields

| Node | Fields |
|------|--------|
| **Start** | Title, Metadata (key-value pairs) |
| **Task** | Title, Description, Assignee, Due Date |
| **Approval** | Title, Approver Role, Auto-approve Threshold (%) |
| **Automated** | Title, Action (from mock API), Dynamic Parameters |
| **End** | Title, End Message, Show Summary toggle |

---

## Mock API

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/automations` | GET | Returns list of automation actions |
| `/simulate` | POST | Accepts workflow JSON, returns execution steps |

Available automation actions: `send_email`, `generate_doc`, `webhook`, `update_db`

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Delete` | Delete selected node or edge |
| Mouse wheel | Zoom in/out |
| Click + drag (canvas) | Pan |
| Click + drag (node) | Move node |
