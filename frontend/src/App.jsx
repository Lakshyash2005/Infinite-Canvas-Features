import './App.css'
import { useCallback, useState, useEffect, useMemo } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  useReactFlow,
  useOnSelectionChange,
} from '@xyflow/react'
import {
  repositoryInfo,
  fileTree,
  initialNodes,
  initialEdges,
  fileNodeMap,
  aiResponses,
} from './data/demoRepository'
import nodeTypes from './components/canvas/nodeTypes'
import TopBar from './components/layout/TopBar'
import StatusBar from './components/layout/StatusBar'
import FileExplorer from './components/explorer/FileExplorer'
import Inspector from './components/inspector/Inspector'
import GlobalSearch from './components/search/GlobalSearch'
import AIAssistant from './components/assistant/AIAssistant'
import CanvasToolbar from './components/canvas/CanvasToolbar'
import AddNodeDialog from './components/canvas/AddNodeDialog'
import ToastContainer from './components/common/Toast'
import { useToast } from './hooks/useToast'
import { generateNodeId } from './utils/graphUtils'

import {
  getFileTree,
  getInitialNodes,
  getInitialEdges,
  getFileNodeMap,
} from './services/codebaseService'

function App() {
  // --- Data from service layer ---
  const files = useMemo(() => getFileTree(), [])
  const demoNodes = useMemo(() => getInitialNodes(), [])
  const demoEdges = useMemo(() => getInitialEdges(), [])
  const fileNodeMap = useMemo(() => getFileNodeMap(), [])

  // --- Graph state ---
  const [nodes, setNodes, onNodesChange] = useNodesState(demoNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(demoEdges)

  // --- UI state ---
  const [selectedNode, setSelectedNode] = useState(null)
  const [leftOpen, setLeftOpen] = useState(true)
  const [rightOpen, setRightOpen] = useState(true)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [aiOpen, setAiOpen] = useState(false)
  const [addNodeOpen, setAddNodeOpen] = useState(false)
  const [zoom, setZoom] = useState(1)

  const { toasts, addToast, dismissToast } = useToast()
  const { setCenter, getNode, fitView, getZoom } = useReactFlow()

  // --- Sync selection from canvas ---
  useOnSelectionChange({
    onChange: ({ nodes: selectedNodes }) => {
      if (selectedNodes.length === 1) {
        setSelectedNode(selectedNodes[0])
      } else if (selectedNodes.length === 0) {
        setSelectedNode(null)
      }
    },
  })

  // --- Keyboard shortcuts ---
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // --- Track zoom ---
  const onMoveEnd = useCallback(() => {
    setZoom(getZoom())
  }, [getZoom])

  // --- Connect edges ---
  const onConnect = useCallback(
    (params) => {
      setEdges((eds) => addEdge({ ...params, animated: true }, eds))
      addToast('Connection created', 'success')
    },
    [setEdges, addToast]
  )

  // --- Node click ---
  const onNodeClick = useCallback((_event, node) => {
    setSelectedNode(node)
  }, [])

  // --- Pane click (deselect) ---
  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
  }, [])

  // --- Navigate to a specific node ---
  const navigateToNode = useCallback(
    (nodeId) => {
      const node = getNode(nodeId) || nodes.find((n) => n.id === nodeId)
      if (!node) {
        addToast('Node not found on canvas', 'info')
        return
      }

      setSelectedNode(node)
      setNodes((nds) =>
        nds.map((n) => ({ ...n, selected: n.id === nodeId }))
      )

      const w = node.measured?.width ?? 220
      const h = node.measured?.height ?? 100
      setCenter(node.position.x + w / 2, node.position.y + h / 2, {
        zoom: 1.2,
        duration: 500,
      })
    },
    [getNode, nodes, setNodes, setCenter, addToast]
  )

  // --- File explorer click ---
  const handleFileClick = useCallback(
    (fileName) => {
      const nodeId = fileNodeMap[fileName]
      if (nodeId) {
        navigateToNode(nodeId)
      } else {
        addToast(`${fileName} has no canvas node`, 'info')
      }
    },
    [fileNodeMap, navigateToNode, addToast]
  )

  // --- Search result select ---
  const handleSearchSelect = useCallback(
    (result) => {
      setSearchQuery('')
      if (result.nodeId) {
        navigateToNode(result.nodeId)
      } else {
        addToast(`${result.name} has no canvas node`, 'info')
      }
    },
    [navigateToNode, addToast]
  )

  // --- Canvas toolbar actions ---
  const handleFitView = useCallback(() => {
    fitView({ duration: 400, padding: 0.2 })
    addToast('View fitted to graph', 'info')
  }, [fitView, addToast])

  const handleFocusSelected = useCallback(() => {
    if (!selectedNode) return
    const w = selectedNode.measured?.width ?? 220
    const h = selectedNode.measured?.height ?? 100
    setCenter(
      selectedNode.position.x + w / 2,
      selectedNode.position.y + h / 2,
      { zoom: 1.4, duration: 400 }
    )
  }, [selectedNode, setCenter])

  const handleResetGraph = useCallback(() => {
    setNodes(demoNodes)
    setEdges(demoEdges)
    setSelectedNode(null)
    addToast('Graph reset to demo data', 'success')
    setTimeout(() => fitView({ duration: 400, padding: 0.2 }), 50)
  }, [demoNodes, demoEdges, setNodes, setEdges, fitView, addToast])

  const handleAddNode = useCallback(
    ({ name, type, category, description }) => {
      const id = generateNodeId(category.toLowerCase())
      const newNode = {
        id,
        type,
        position: {
          x: 200 + Math.random() * 400,
          y: 200 + Math.random() * 300,
        },
        data: {
          title: name,
          category,
          description,
          path: name,
          language: name.endsWith('.jsx') ? 'jsx' : 'javascript',
          connections: 0,
        },
      }
      setNodes((nds) => [...nds, newNode])
      addToast(`Added node: ${name}`, 'success')
    },
    [setNodes, addToast]
  )

  const handleDeleteSelected = useCallback(() => {
    if (!selectedNode) return
    const title = selectedNode.data?.title || selectedNode.id
    setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id))
    setEdges((eds) =>
      eds.filter(
        (e) => e.source !== selectedNode.id && e.target !== selectedNode.id
      )
    )
    setSelectedNode(null)
    addToast(`Deleted: ${title}`, 'info')
  }, [selectedNode, setNodes, setEdges, addToast])

  // --- Derived selected file name for explorer highlight ---
  const selectedFileName = selectedNode?.data?.title || null

  return (
    <div className="sc-app">
      <TopBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchFocus={() => setSearchOpen(true)}
        onAIClick={() => setAiOpen(true)}
        onToggleLeft={() => setLeftOpen((o) => !o)}
        onToggleRight={() => setRightOpen((o) => !o)}
        leftOpen={leftOpen}
        rightOpen={rightOpen}
      />

      <div className="sc-workspace">
        {leftOpen && (
          <FileExplorer
            files={files}
            selectedFile={selectedFileName}
            onFileClick={handleFileClick}
          />
        )}

        <section className="sc-canvas-panel">
          <CanvasToolbar
            onFitView={handleFitView}
            onFocusSelected={handleFocusSelected}
            onResetGraph={handleResetGraph}
            onAddNode={() => setAddNodeOpen(true)}
            onDeleteSelected={handleDeleteSelected}
            hasSelection={!!selectedNode}
          />

          <div className="sc-canvas">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeClick={onNodeClick}
              onPaneClick={onPaneClick}
              onMoveEnd={onMoveEnd}
              fitView
              defaultEdgeOptions={{
                style: { stroke: '#7768EE', strokeWidth: 1.5 },
                type: 'smoothstep',
              }}
              proOptions={{ hideAttribution: true }}
            >
              <Background color="#292A39" gap={20} size={1} />
              <Controls
                showInteractive={false}
                className="sc-controls"
              />
              <MiniMap
                nodeColor={(n) => {
                  const cat = n.data?.category
                  if (cat === 'COMPONENT') return '#7768EE'
                  if (cat === 'SERVICE') return '#48C78E'
                  if (cat === 'HOOK') return '#E8B86D'
                  if (cat === 'UTILITY') return '#F07878'
                  if (cat === 'CONFIG') return '#6E7186'
                  return '#9B9CAF'
                }}
                maskColor="rgba(11, 12, 18, 0.8)"
                className="sc-minimap"
              />
            </ReactFlow>
          </div>
        </section>

        {rightOpen && (
          <Inspector
            selectedNode={selectedNode}
            edges={edges}
            nodes={nodes}
            onNodeNavigate={navigateToNode}
            onClose={() => setRightOpen(false)}
          />
        )}
      </div>

      <StatusBar
        nodeCount={nodes.length}
        edgeCount={edges.length}
        zoom={zoom}
        selectedNode={selectedNode}
      />

      <GlobalSearch
        isOpen={searchOpen}
        onClose={() => {
          setSearchOpen(false)
          setSearchQuery('')
        }}
        query={searchQuery}
        onQueryChange={setSearchQuery}
        files={files}
        nodes={nodes}
        fileNodeMap={fileNodeMap}
        onResultSelect={handleSearchSelect}
      />

      <AIAssistant
        isOpen={aiOpen}
        onClose={() => setAiOpen(false)}
        selectedNode={selectedNode}
      />

      <AddNodeDialog
        isOpen={addNodeOpen}
        onClose={() => setAddNodeOpen(false)}
        onAdd={handleAddNode}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}

export default App
