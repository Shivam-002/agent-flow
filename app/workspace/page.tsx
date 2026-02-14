"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import ReactFlow, {
  Background,
  BackgroundVariant,
  Controls,
  Node,
  Position,
  ReactFlowProvider,
  useReactFlow,
} from "reactflow";
import "reactflow/dist/style.css";

import { Spinner } from "@/components/ui/spinner";
import { CustomNode } from "@/components/workspace/workflow/CustomNode";
import { SidebarLeft } from "@/components/workspace/workflow/SidebarLeft";
import { SidebarRight } from "@/components/workspace/workflow/SidebarRight";
import { getIcon } from "@/components/workspace/workflow/utilts";
import {
  useLoadWorkflow,
  useSaveWorkflow,
  useUserWorkflow,
} from "@/hooks/use-workflow";
import { useWorkflowStore } from "@/store/workflowStore";
import { useQueryClient } from "@tanstack/react-query";
import { v4 as uuidv4 } from "uuid";
import { useBlockContext } from "../provider/block-provider";
import { useRunWorkflow } from "@/hooks/use-workflow-run";
const nodeTypes = { custom: CustomNode };

function FlowEditor() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNode,
    deleteNode,
    name,
    workflowId,
    setWorkflowId,
    setName,
    setDescription,
    setNodes,
    setEdges,
  } = useWorkflowStore();

  const queryClient = useQueryClient();

  // Local UI state
  const [isDirty, setIsDirty] = useState(false);

  // Contexts & Hooks
  const {
    getBlockById,
    getBlockByType,
    allBlocks,
    isPending: isBlocksPending,
  } = useBlockContext();
  const { userWorkflows } = useUserWorkflow();
  const runWorkflow = useRunWorkflow();

  const { screenToFlowPosition, getViewport, setViewport } = useReactFlow();
  const { saveWorkflow } = useSaveWorkflow();
  const { loadWorkflow } = useLoadWorkflow();

  const selectedNode = useMemo(() => nodes.find((n) => n.selected), [nodes]);

  // Port Switching Logic
  const onSwitchPorts = useCallback(
    (id: string) => {
      const currentNodes = useWorkflowStore.getState().nodes;
      const node = currentNodes.find((n) => n.id === id);
      if (!node) {
        console.warn("Unable to find node, not switching port!");
        return;
      }

      const isVertical = node.data.portLayout === "vertical";
      const newLayout = isVertical ? "horizontal" : "vertical";

      updateNode(id, {
        portLayout: newLayout,
      });

      useWorkflowStore.setState((state) => ({
        nodes: state.nodes.map((n) =>
          n.id === id
            ? {
                ...n,
                sourcePosition:
                  newLayout === "vertical" ? Position.Bottom : Position.Right,
                targetPosition:
                  newLayout === "vertical" ? Position.Top : Position.Left,
              }
            : n,
        ),
      }));
      setIsDirty(true);
    },
    [updateNode],
  );

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const blockId = event.dataTransfer.getData("application/reactflow");
      if (!blockId) return;

      const block = getBlockById(blockId);
      if (!block) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const type = block.type;

      const newNode: Node = {
        id: uuidv4(),
        type: "custom",
        position,
        sourcePosition: Position.Bottom,
        targetPosition: Position.Top,
        data: {
          label: block.name,
          type: type.toLowerCase(),
          icon: getIcon(block.iconName),
          onDelete: deleteNode,
          onSwitchPorts: onSwitchPorts,
          portLayout: "vertical",
          settings: block.settings,
        },
      };

      addNode(newNode);
      setIsDirty(true);
    },
    [screenToFlowPosition, addNode, deleteNode, onSwitchPorts, getBlockById],
  );

  const handleSave = async () => {
    const payload = {
      workflowId: workflowId,
      name: name,
      viewport: getViewport(),
      nodes: nodes.map((node) => ({
        id: node.id,
        blockId: getBlockByType(node.data.type)?.id ?? "",
        instanceLabel: node.data.label,
        position: node.position,
        portLayout: node.data.portLayout,
        settings: node.data.settings || {},
      })),
      edges: edges.map((edge) => ({
        id: edge.id,
        fromNodeId: edge.source,
        toNodeId: edge.target,
        fromPort: edge.sourceHandle || "bottom",
        toPort: edge.targetHandle || "top",
        type: edge.type || "default",
        label: edge.label?.toString(),
      })),
    };

    await saveWorkflow.mutateAsync(payload).then((result) => {
      setWorkflowId(result.id);
      setIsDirty(false);

      // Invalidate workflow so we can see on sidebar
      // TODO : will be removed after we add feature so when user
      // TODO : starts new a workflow is added to the side
      if (!payload.workflowId) {
        queryClient.invalidateQueries({ queryKey: ["workflow"] });
      }
    });
  };

  const runAgenticWorkflow = async () => {
    if (isDirty) await handleSave();

    const id = useWorkflowStore.getState().workflowId;

    if (!id) return;

    await runWorkflow.mutateAsync(id).then((data) => {});
  };

  const onWorkflowSelected = async (id: string) => {
    try {
      const data = await loadWorkflow.mutateAsync(id);

      const hydratedNodes = data.nodes.map((node) => {
        const pos = node.position as { x: number; y: number };
        const isVertical = node.portLayout === "vertical";

        const block = getBlockById(node.blockId);

        return {
          id: node.id,
          type: "custom",
          position: { x: pos?.x ?? 0, y: pos?.y ?? 0 },
          sourcePosition: isVertical ? Position.Bottom : Position.Right,
          targetPosition: isVertical ? Position.Top : Position.Left,
          data: {
            label: node.instanceLabel || "Untitled Node",
            type: block.type,
            icon: getIcon(block?.iconName),
            portLayout: node.portLayout,
            settings: (node.settings as any) || {},
            onDelete: deleteNode,
            onSwitchPorts: onSwitchPorts,
          },
        };
      });

      const hydratedEdges = data.edges.map((edge) => ({
        id: edge.id,
        source: edge.fromNodeId,
        target: edge.toNodeId,
        sourceHandle: edge.fromPort,
        targetHandle: edge.toPort,
        animated: true,
        style: { stroke: "#6366f1" },
        label: edge.label || undefined,
        type: edge.type || "default",
      }));

      setWorkflowId(data.id);
      setName(data.name);
      setDescription(data.description || "");
      setNodes(hydratedNodes);
      setEdges(hydratedEdges);

      if (data.viewport) {
        const { x, y, zoom } = data.viewport as {
          x: number;
          y: number;
          zoom: number;
        };
        setViewport({ x, y, zoom }, { duration: 800 }); // Smooth transition
      }
    } catch (error) {
      console.error("Failed to load workflow:", error);
    }
  };

  useEffect(() => {
    if (userWorkflows.isLoading || isBlocksPending) return;

    if (
      userWorkflows.data &&
      userWorkflows.data.length > 0 &&
      workflowId === null
    ) {
      onWorkflowSelected(userWorkflows.data[0].id);
      return;
    }

    if (nodes.length === 0) {
      addNode({
        id: uuidv4(),
        type: "custom",
        position: { x: 250, y: 150 },
        sourcePosition: Position.Bottom,
        data: {
          label: "Input Text",
          type: "trigger",
          icon: getIcon("Zap"),
          onDelete: deleteNode,
          onSwitchPorts: onSwitchPorts,
          portLayout: "vertical",
        },
      });
    }
  }, [userWorkflows.isLoading, isBlocksPending]);

  return (
    <div className="fixed inset-0 flex overflow-hidden bg-zinc-950 text-zinc-100">
      <SidebarLeft
        onWorkflowSelected={onWorkflowSelected}
        isNewWorkflowApplying={loadWorkflow.isPending}
      />
      <div className="flex-1 relative bg-zinc-950">
        {userWorkflows.isLoading ? (
          <div className="w-full h-full justify-center items-center">
            <Spinner />
          </div>
        ) : (
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={(changes) => {
              onNodesChange(changes);
              if (changes.some((c) => c.type === "position")) setIsDirty(true);
            }}
            onEdgesChange={(changes) => {
              onEdgesChange(changes);
              setIsDirty(true);
            }}
            onConnect={(params) => {
              onConnect(params);
              setIsDirty(true);
            }}
            onDrop={onDrop}
            onDragOver={(e) => {
              e.preventDefault();
              e.dataTransfer.dropEffect = "move";
            }}
            nodeTypes={nodeTypes}
            fitView
          >
            <Background
              color="#18181b"
              gap={25}
              size={1}
              variant={BackgroundVariant.Dots}
            />
            <Controls />
          </ReactFlow>
        )}
      </div>
      <SidebarRight
        onDragStart={(event, blockId) => {
          event.dataTransfer.setData("application/reactflow", blockId);
        }}
        saving={saveWorkflow.isPending}
        onSave={handleSave}
        isDirty={isDirty}
        selectedNode={selectedNode}
        onUpdateNode={(id, data) => {
          updateNode(id, data);
          setIsDirty(true);
        }}
        onWorkflowRun={runAgenticWorkflow}
      />
    </div>
  );
}

export default function WorkflowPage() {
  return (
    <ReactFlowProvider>
      <FlowEditor />
    </ReactFlowProvider>
  );
}
