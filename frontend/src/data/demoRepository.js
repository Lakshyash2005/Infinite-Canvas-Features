// Demo repository data for SpatialCode
// This module provides sample data that simulates a parsed codebase.
// Replace with API responses from a Django REST backend when available.

export const repositoryInfo = {
  name: 'my-project',
  branch: 'main',
  status: 'demo',
  description: 'Sample React application for demonstration',
  totalFiles: 9,
}

export const fileTree = [
  {
    id: 'src',
    name: 'src',
    type: 'folder',
    depth: 0,
    path: 'src/',
    children: ['app', 'main', 'components', 'services', 'hooks', 'utils'],
    expanded: true,
  },
  {
    id: 'app',
    name: 'App.jsx',
    type: 'file',
    depth: 1,
    path: 'src/App.jsx',
    language: 'jsx',
    parent: 'src',
  },
  {
    id: 'main',
    name: 'main.jsx',
    type: 'file',
    depth: 1,
    path: 'src/main.jsx',
    language: 'jsx',
    parent: 'src',
  },
  {
    id: 'components',
    name: 'components',
    type: 'folder',
    depth: 1,
    path: 'src/components/',
    children: ['header', 'codenode'],
    parent: 'src',
    expanded: true,
  },
  {
    id: 'header',
    name: 'Header.jsx',
    type: 'file',
    depth: 2,
    path: 'src/components/Header.jsx',
    language: 'jsx',
    parent: 'components',
  },
  {
    id: 'codenode',
    name: 'CodeNode.jsx',
    type: 'file',
    depth: 2,
    path: 'src/components/CodeNode.jsx',
    language: 'jsx',
    parent: 'components',
  },
  {
    id: 'services',
    name: 'services',
    type: 'folder',
    depth: 1,
    path: 'src/services/',
    children: ['api'],
    parent: 'src',
    expanded: true,
  },
  {
    id: 'api',
    name: 'api.js',
    type: 'file',
    depth: 2,
    path: 'src/services/api.js',
    language: 'javascript',
    parent: 'services',
  },
  {
    id: 'hooks',
    name: 'hooks',
    type: 'folder',
    depth: 1,
    path: 'src/hooks/',
    children: ['usecodebase'],
    parent: 'src',
    expanded: true,
  },
  {
    id: 'usecodebase',
    name: 'useCodebase.js',
    type: 'file',
    depth: 2,
    path: 'src/hooks/useCodebase.js',
    language: 'javascript',
    parent: 'hooks',
  },
  {
    id: 'utils',
    name: 'utils',
    type: 'folder',
    depth: 1,
    path: 'src/utils/',
    children: ['parser'],
    parent: 'src',
    expanded: true,
  },
  {
    id: 'parser',
    name: 'parser.js',
    type: 'file',
    depth: 2,
    path: 'src/utils/parser.js',
    language: 'javascript',
    parent: 'utils',
  },
  {
    id: 'packagejson',
    name: 'package.json',
    type: 'file',
    depth: 0,
    path: 'package.json',
    language: 'json',
  },
  {
    id: 'readme',
    name: 'README.md',
    type: 'file',
    depth: 0,
    path: 'README.md',
    language: 'markdown',
  },
]

export const initialNodes = [
  {
    id: 'app',
    type: 'componentNode',
    position: { x: 400, y: 50 },
    data: {
      title: 'App.jsx',
      category: 'COMPONENT',
      description: 'Root application component and entry point',
      path: 'src/App.jsx',
      language: 'jsx',
      connections: 4,
    },
  },
  {
    id: 'header',
    type: 'componentNode',
    position: { x: 100, y: 250 },
    data: {
      title: 'Header.jsx',
      category: 'COMPONENT',
      description: 'Top navigation bar with branding and actions',
      path: 'src/components/Header.jsx',
      language: 'jsx',
      connections: 1,
    },
  },
  {
    id: 'codenode',
    type: 'componentNode',
    position: { x: 400, y: 250 },
    data: {
      title: 'CodeNode.jsx',
      category: 'COMPONENT',
      description: 'Custom React Flow node for code visualization',
      path: 'src/components/CodeNode.jsx',
      language: 'jsx',
      connections: 1,
    },
  },
  {
    id: 'api',
    type: 'serviceNode',
    position: { x: 700, y: 250 },
    data: {
      title: 'api.js',
      category: 'SERVICE',
      description: 'HTTP client and API request handlers',
      path: 'src/services/api.js',
      language: 'javascript',
      connections: 3,
    },
  },
  {
    id: 'usecodebase',
    type: 'hookNode',
    position: { x: 550, y: 450 },
    data: {
      title: 'useCodebase.js',
      category: 'HOOK',
      description: 'React hook for codebase state management',
      path: 'src/hooks/useCodebase.js',
      language: 'javascript',
      connections: 2,
    },
  },
  {
    id: 'parser',
    type: 'utilNode',
    position: { x: 850, y: 450 },
    data: {
      title: 'parser.js',
      category: 'UTILITY',
      description: 'Code parsing and AST analysis utilities',
      path: 'src/utils/parser.js',
      language: 'javascript',
      connections: 1,
    },
  },
  {
    id: 'main',
    type: 'fileNode',
    position: { x: 150, y: 50 },
    data: {
      title: 'main.jsx',
      category: 'ENTRY',
      description: 'Application bootstrap and DOM mounting',
      path: 'src/main.jsx',
      language: 'jsx',
      connections: 1,
    },
  },
  {
    id: 'packagejson',
    type: 'configNode',
    position: { x: 250, y: 450 },
    data: {
      title: 'package.json',
      category: 'CONFIG',
      description: 'Project dependencies and scripts configuration',
      path: 'package.json',
      language: 'json',
      connections: 0,
    },
  },
]

export const initialEdges = [
  { id: 'e-main-app', source: 'main', target: 'app', animated: true, label: 'renders' },
  { id: 'e-app-header', source: 'app', target: 'header', animated: true, label: 'imports' },
  { id: 'e-app-codenode', source: 'app', target: 'codenode', animated: true, label: 'imports' },
  { id: 'e-app-api', source: 'app', target: 'api', label: 'imports' },
  { id: 'e-api-parser', source: 'api', target: 'parser', label: 'uses' },
  { id: 'e-usecodebase-api', source: 'usecodebase', target: 'api', label: 'calls' },
  { id: 'e-app-usecodebase', source: 'app', target: 'usecodebase', label: 'uses' },
]

// Maps file names to node IDs for sidebar-to-canvas navigation
export const fileNodeMap = {
  'App.jsx': 'app',
  'main.jsx': 'main',
  'Header.jsx': 'header',
  'CodeNode.jsx': 'codenode',
  'api.js': 'api',
  'useCodebase.js': 'usecodebase',
  'parser.js': 'parser',
  'package.json': 'packagejson',
}

// AI assistant mock responses keyed by prompt patterns
export const aiResponses = {
  explain: {
    pattern: /explain|overview|what|describe/i,
    response: `This is a React-based frontend application structured with clear separation of concerns.

**Key Architecture:**
- **Entry Point:** main.jsx bootstraps the app and mounts it to the DOM
- **Root Component:** App.jsx orchestrates the entire UI layout
- **Components:** Header.jsx handles navigation, CodeNode.jsx provides canvas visualization
- **Services:** api.js handles HTTP communication with the backend
- **Hooks:** useCodebase.js manages codebase state and data fetching
- **Utilities:** parser.js provides code analysis helpers

The application follows a unidirectional data flow pattern typical of modern React applications.

*This is demo analysis based on sample data.*`,
  },
  dependencies: {
    pattern: /dependenc|import|require/i,
    response: `**Dependency Analysis (Demo Data):**

Direct dependencies detected:
- main.jsx → App.jsx (entry render)
- App.jsx → Header.jsx (UI component)
- App.jsx → CodeNode.jsx (canvas node)
- App.jsx → api.js (data fetching)
- App.jsx → useCodebase.js (state hook)
- api.js → parser.js (data processing)
- useCodebase.js → api.js (API calls)

**7 total connections** across 8 code entities.

No circular dependencies detected in this sample.

*This is demo analysis. Connect a real repository for actual dependency scanning.*`,
  },
  connected: {
    pattern: /connected|coupled|most|highly/i,
    response: `**Most Connected Modules (Demo Data):**

1. **App.jsx** — 4 connections (hub component)
   - Imports: Header.jsx, CodeNode.jsx, api.js
   - Uses: useCodebase.js

2. **api.js** — 3 connections (service layer)
   - Used by: App.jsx, useCodebase.js
   - Uses: parser.js

3. **useCodebase.js** — 2 connections
   - Used by: App.jsx
   - Calls: api.js

App.jsx is the primary hub. Consider extracting shared logic if it grows further.

*Demo analysis based on sample graph data.*`,
  },
  circular: {
    pattern: /circular|cycle|loop/i,
    response: `**Circular Dependency Check (Demo Data):**

No circular dependencies detected in the current graph.

All dependency paths are acyclic:
- main → App → Header (terminal)
- main → App → CodeNode (terminal)
- main → App → api → parser (terminal)
- main → App → useCodebase → api → parser (terminal)

The codebase follows clean unidirectional dependency flow.

*Demo analysis. Real circular dependency detection requires full import graph analysis.*`,
  },
  selected: {
    pattern: /selected|current|this/i,
    getResponse: (node) => {
      if (!node) return 'No node is currently selected. Click a node on the canvas or in the file explorer to select it, then ask me about it.'
      return `**${node.data.title}** (${node.data.category})

Path: \`${node.data.path}\`
Language: ${node.data.language}

${node.data.description}

This ${node.data.category.toLowerCase()} is part of the application's ${
        node.data.category === 'COMPONENT' ? 'UI layer' :
        node.data.category === 'SERVICE' ? 'data layer' :
        node.data.category === 'HOOK' ? 'state management layer' :
        node.data.category === 'UTILITY' ? 'utility layer' :
        'core structure'
      }.

*Demo insight. Connect a backend for deep code analysis.*`
    },
  },
  fallback: {
    response: `I can help you understand this codebase! Try asking:

- "Explain this codebase"
- "Show the main dependencies"
- "Find highly connected modules"
- "Check for circular dependencies"
- "Explain the selected component"

*Note: This is a demo AI assistant using sample data. Real AI analysis will be available when connected to a backend.*`,
  },
}
