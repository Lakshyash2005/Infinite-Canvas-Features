// Service adapter layer for codebase data.
// Currently returns demo data. Replace implementations with API calls
// when the Django REST backend is available.

import {
  repositoryInfo,
  fileTree,
  initialNodes,
  initialEdges,
  fileNodeMap,
  aiResponses,
} from '../data/demoRepository'

// Future: import { apiClient } from './apiClient'

/**
 * Fetch repository metadata.
 * Future: GET /api/repository/:id/
 */
export function getRepositoryInfo() {
  return repositoryInfo
}

/**
 * Fetch the file tree for a repository.
 * Future: GET /api/repository/:id/files/
 */
export function getFileTree() {
  return fileTree
}

/**
 * Fetch the dependency graph nodes.
 * Future: GET /api/repository/:id/graph/nodes/
 */
export function getInitialNodes() {
  return initialNodes
}

/**
 * Fetch the dependency graph edges.
 * Future: GET /api/repository/:id/graph/edges/
 */
export function getInitialEdges() {
  return initialEdges
}

/**
 * Get file-to-node mapping.
 * Future: derived from graph data on the backend
 */
export function getFileNodeMap() {
  return fileNodeMap
}

/**
 * Process an AI assistant query.
 * Future: POST /api/ai/query/ with { prompt, context }
 */
export function queryAI(prompt, selectedNode) {
  // Simulate processing delay
  return new Promise((resolve) => {
    setTimeout(() => {
      // Check for selected-node queries first
      if (aiResponses.selected.pattern.test(prompt)) {
        resolve(aiResponses.selected.getResponse(selectedNode))
        return
      }

      // Match against known patterns
      for (const key of ['explain', 'dependencies', 'connected', 'circular']) {
        if (aiResponses[key].pattern.test(prompt)) {
          resolve(aiResponses[key].response)
          return
        }
      }

      // Fallback
      resolve(aiResponses.fallback.response)
    }, 800 + Math.random() * 400)
  })
}

/**
 * Repository import status check.
 * Future: GET /api/repository/:id/status/
 */
export function getProcessingStatus() {
  return { status: 'demo', progress: 100, message: 'Demo data loaded' }
}
