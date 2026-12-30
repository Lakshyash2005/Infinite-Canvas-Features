/**
 * Graph utility functions for node and edge operations.
 */

/**
 * Count incoming edges for a node.
 */
export function countIncoming(edges, nodeId) {
  return edges.filter((e) => e.target === nodeId).length
}

/**
 * Count outgoing edges for a node.
 */
export function countOutgoing(edges, nodeId) {
  return edges.filter((e) => e.source === nodeId).length
}

/**
 * Get all connected node IDs for a given node.
 */
export function getConnectedNodeIds(edges, nodeId) {
  const ids = new Set()
  for (const edge of edges) {
    if (edge.source === nodeId) ids.add(edge.target)
    if (edge.target === nodeId) ids.add(edge.source)
  }
  return Array.from(ids)
}

/**
 * Get connected nodes with direction info.
 */
export function getConnectedNodes(edges, nodes, nodeId) {
  const connected = []

  for (const edge of edges) {
    if (edge.source === nodeId) {
      const target = nodes.find((n) => n.id === edge.target)
      if (target) {
        connected.push({
          node: target,
          direction: 'outgoing',
          label: edge.label || 'connects to',
        })
      }
    }
    if (edge.target === nodeId) {
      const source = nodes.find((n) => n.id === edge.source)
      if (source) {
        connected.push({
          node: source,
          direction: 'incoming',
          label: edge.label || 'connected from',
        })
      }
    }
  }

  return connected
}

/**
 * Generate a unique edge ID.
 */
export function generateEdgeId(source, target) {
  return `e-${source}-${target}-${Date.now()}`
}

/**
 * Generate a unique node ID.
 */
export function generateNodeId(prefix = 'node') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
}
