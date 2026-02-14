import {
  Connection,
  Edge,
  EdgeChange,
  Node,
  NodeChange,
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
} from "reactflow";
import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
interface NodeSettings {
  [key: string]: any;
}

interface WorkflowNodeData {
  label: string;
  type: string;
  portLayout: "vertical" | "horizontal";
  icon?: any;
  settings?: NodeSettings;
  onDelete?: (id: string) => void;
  onSwitchPorts?: (id: string) => void;
}

export interface WorkflowStore {
  workflowId: string | null;
  setWorkflowId: (id: string | null) => void;
  name: string;
  description: string;
  setName: (name: string) => void;
  setDescription: (desc: string) => void;

  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];

  // React Flow Handlers
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;

  // State Setters
  setNodes: (nodes: Node<WorkflowNodeData>[]) => void;
  setEdges: (edges: Edge[]) => void;
  addNode: (node: Node<WorkflowNodeData>) => void;
  updateNode: (id: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (id: string) => void;

  selectedNodeId: string | null;
  setSelectedNodeId: (id: string | null) => void;
}

export const useWorkflowStore = create<WorkflowStore>((set, get) => ({
  workflowId: null,
  setWorkflowId: (workflowId) => set({ workflowId }),
  name: "Untitled Workflow",
  description: "",
  setName: (name) => set({ name }),
  setDescription: (description) => set({ description }),

  nodes: [],
  edges: [],

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection) => {
    set({
      edges: addEdge(
        {
          ...connection,
          id: uuidv4(),
          animated: true,
          style: { stroke: "#6366f1" },
        },
        get().edges,
      ),
    });
  },

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),

  addNode: (node) => set({ nodes: [...get().nodes, node] }),

  updateNode: (id, data) =>
    set({
      nodes: get().nodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, ...data } } : node,
      ),
    }),

  deleteNode: (id) =>
    set({
      nodes: get().nodes.filter((node) => node.id !== id),
      edges: get().edges.filter(
        (edge) => edge.source !== id && edge.target !== id,
      ),
    }),

  selectedNodeId: null,
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
}));
