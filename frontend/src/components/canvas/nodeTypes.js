import ComponentNode from './ComponentNode'
import ServiceNode from './ServiceNode'
import HookNode from './HookNode'
import UtilNode from './UtilNode'
import FileNode from './FileNode'
import ConfigNode from './ConfigNode'

// Registered outside components to prevent re-creation on render
const nodeTypes = {
  componentNode: ComponentNode,
  serviceNode: ServiceNode,
  hookNode: HookNode,
  utilNode: UtilNode,
  fileNode: FileNode,
  configNode: ConfigNode,
}

export default nodeTypes
