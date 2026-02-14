import { z } from "zod";
import { PortLayout } from "../generated/prisma/enums";

export const saveWorkflowSchema = z.object({
  workflowId: z.uuid().optional().nullable(),

  name: z
    .string()
    .min(1, "Workflow name is required")
    .trim()
    .default("Untitled Workflow"),

  description: z.string().optional().nullable(),

  viewport: z
    .object({
      x: z.number(),
      y: z.number(),
      zoom: z.number(),
    })
    .default({ x: 0, y: 0, zoom: 1 }),

  nodes: z.array(
    z.object({
      id: z.uuid().optional(),
      blockId: z.uuid(),
      instanceLabel: z.string().optional().nullable(),
      position: z.object({
        x: z.number(),
        y: z.number(),
      }),
      portLayout: z.nativeEnum(PortLayout).default(PortLayout.vertical),
      settings: z.record(z.string(), z.any()).optional().default({}),
    }),
  ),

  edges: z.array(
    z.object({
      id: z.uuid().optional(),
      fromNodeId: z.uuid(),
      toNodeId: z.uuid(),
      fromPort: z.string(),
      toPort: z.string(),
      type: z.string().optional().default("default"),
      label: z.string().optional().nullable(),
    }),
  ),
});

export type SaveWorkflowRequest = z.infer<typeof saveWorkflowSchema>;
