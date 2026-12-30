/**
 * Search utilities for file and node matching.
 */

/**
 * Filter files by search query with case-insensitive partial matching.
 * When a folder matches, include it. When a file matches, include its parent folders.
 */
export function filterFiles(files, query) {
  if (!query || !query.trim()) return files

  const lowerQuery = query.toLowerCase().trim()

  // Find all matching file/folder IDs
  const matchingIds = new Set()
  const parentMap = new Map()

  // Build parent map
  for (const file of files) {
    if (file.parent) {
      parentMap.set(file.id, file.parent)
    }
  }

  // Find matches
  for (const file of files) {
    if (file.name.toLowerCase().includes(lowerQuery) ||
        (file.path && file.path.toLowerCase().includes(lowerQuery))) {
      matchingIds.add(file.id)
      // Add all ancestor folders
      let parentId = file.parent
      while (parentId) {
        matchingIds.add(parentId)
        parentId = parentMap.get(parentId)
      }
    }
  }

  return files.filter((f) => matchingIds.has(f.id))
}

/**
 * Search nodes and files for the global search dropdown.
 * Returns unified results with type and navigation info.
 */
export function searchAll(query, files, nodes, fileNodeMap) {
  if (!query || !query.trim()) return []

  const lowerQuery = query.toLowerCase().trim()
  const results = []
  const seen = new Set()

  // Search nodes first (they have canvas positions)
  for (const node of nodes) {
    const title = node.data?.title || ''
    const category = node.data?.category || ''
    const description = node.data?.description || ''
    const path = node.data?.path || ''

    if (
      title.toLowerCase().includes(lowerQuery) ||
      category.toLowerCase().includes(lowerQuery) ||
      description.toLowerCase().includes(lowerQuery) ||
      path.toLowerCase().includes(lowerQuery)
    ) {
      results.push({
        id: node.id,
        name: title,
        category: category,
        path: path,
        type: 'node',
        nodeId: node.id,
      })
      seen.add(title)
    }
  }

  // Search files that don't have nodes
  for (const file of files) {
    if (file.type === 'folder') continue
    if (seen.has(file.name)) continue

    if (
      file.name.toLowerCase().includes(lowerQuery) ||
      (file.path && file.path.toLowerCase().includes(lowerQuery))
    ) {
      const nodeId = fileNodeMap[file.name]
      results.push({
        id: file.id,
        name: file.name,
        category: 'FILE',
        path: file.path || file.name,
        type: nodeId ? 'node' : 'file',
        nodeId: nodeId || null,
      })
    }
  }

  return results.slice(0, 10)
}
