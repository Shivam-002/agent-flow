import { ERROR_CODE } from "@/lib/error-code";
import { Prisma } from "@/lib/generated/prisma/client";
import { SaveWorkflowRequest } from "@/lib/schema/workflow.schema";
import {
  InternalServerException,
  NotFoundException,
} from "@/server/exceptions";
import { AuthContext, DbContext } from "@/server/type";
import { v4 as uuidv4 } from "uuid";
type UserWorkflowContext = DbContext & { user: AuthContext };

const getUserRecentWorkflows = async ({ db, user }: UserWorkflowContext) => {
  try {
    const workflows = await db.workflow.findMany({
      where: {
        createdBy: user.id,
      },
      take: 3,
      orderBy: {
        createdAt: "desc",
      },
    });

    const result = workflows.map((workflow) => {
      return {
        id: workflow.id,
        name: workflow.name,
        description: workflow.description,
        createdBy: workflow.createdBy,
        isActive: workflow.isActive,
        createdAt: workflow.createdAt,
      };
    });
    return result;
  } catch (err: any) {
    throw new InternalServerException(
      "Internal Server Error while getting workflow!",
      {
        errorCode: ERROR_CODE.SERVER.INTERNAL_ERROR,
      },
    );
  }
};

type GetFullWorkflowByIdContext = DbContext & { user: AuthContext } & {
  id: string;
};

const loadWorkflow = async ({ db, user, id }: GetFullWorkflowByIdContext) => {
  try {
    const workflow = await db.workflow.findUnique({
      where: {
        id: id,
        createdBy: user.id,
      },
      include: {
        nodes: true,
        edges: true,
      },
    });

    if (!workflow) {
      throw new NotFoundException("Workflow not Found!", {
        errorCode: ERROR_CODE.WORKFLOW.NOT_FOUND,
      });
    }

    return workflow;
  } catch (err: any) {
    throw new InternalServerException(
      "Internal Server Error while getting workflow!",
      {
        errorCode: ERROR_CODE.SERVER.INTERNAL_ERROR,
      },
    );
  }
};

type SaveWorkflowContext = DbContext & {
  user: AuthContext;
} & { saveWorkflowReqData: SaveWorkflowRequest };

export const saveWorkflow = async ({
  db,
  user,
  saveWorkflowReqData,
}: SaveWorkflowContext) => {
  const { workflowId, name, description, viewport } = saveWorkflowReqData;

  // Always ensure IDs exist before transaction
  const nodesWithIds = saveWorkflowReqData.nodes.map((node) => ({
    ...node,
    id: node.id ?? uuidv4(),
  }));

  const edgesWithIds = saveWorkflowReqData.edges.map((edge) => ({
    ...edge,
    id: edge.id ?? uuidv4(),
  }));

  return await db.$transaction(async (tx) => {
    const workflow = await tx.workflow.upsert({
      where: {
        id: workflowId ?? "00000000-0000-0000-0000-000000000000",
      },
      create: {
        name,
        description,
        viewport: viewport as any,
        creator: {
          connect: { id: user.id },
        },
      },
      update: {
        name,
        description,
        viewport: viewport as any,
      },
    });

    const workflowIdFinal = workflow.id;

    const incomingEdgeIds = edgesWithIds.map((e) => e.id);

    await tx.workflowEdge.deleteMany({
      where: {
        workflowId: workflowIdFinal,
        id: {
          notIn: incomingEdgeIds.length > 0 ? incomingEdgeIds : ["dummy"],
        },
      },
    });

    const incomingNodeIds = nodesWithIds.map((n) => n.id);

    await tx.workflowNode.deleteMany({
      where: {
        workflowId: workflowIdFinal,
        id: {
          notIn: incomingNodeIds.length > 0 ? incomingNodeIds : ["dummy"],
        },
      },
    });

    await Promise.all(
      nodesWithIds.map((node) =>
        tx.workflowNode.upsert({
          where: { id: node.id },
          create: {
            id: node.id,
            workflowId: workflowIdFinal,
            blockId: node.blockId,
            instanceLabel: node.instanceLabel,
            position: node.position,
            portLayout: node.portLayout,
            settings: node.settings ?? {},
          },
          update: {
            instanceLabel: node.instanceLabel,
            position: node.position,
            portLayout: node.portLayout,
            settings: node.settings ?? {},
          },
        }),
      ),
    );

    await Promise.all(
      edgesWithIds.map((edge) =>
        tx.workflowEdge.upsert({
          where: { id: edge.id },
          create: {
            id: edge.id,
            workflowId: workflowIdFinal,
            fromNodeId: edge.fromNodeId,
            toNodeId: edge.toNodeId,
            fromPort: edge.fromPort,
            toPort: edge.toPort,
            type: edge.type ?? "default",
            label: edge.label,
          },
          update: {
            fromNodeId: edge.fromNodeId,
            toNodeId: edge.toNodeId,
            fromPort: edge.fromPort,
            toPort: edge.toPort,
            type: edge.type ?? "default",
            label: edge.label,
          },
        }),
      ),
    );

    return workflow;
  });
};

type DeleteWorkflowByIdContext = DbContext & { user: AuthContext } & {
  id: string;
};

const deleteWorkflowById = async ({
  db,
  user,
  id,
}: DeleteWorkflowByIdContext) => {
  try {
    const workflow = await db.workflow.delete({
      where: {
        id: id,
        createdBy: user.id,
      },
    });

    return workflow;
  } catch (err: any) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2025"
    ) {
      throw new NotFoundException("Workflow not found or access denied", {
        errorCode: ERROR_CODE.WORKFLOW.NOT_FOUND,
      });
    }

    console.log("Error while deleting Workflow : ", err);

    throw new InternalServerException(
      "Internal Server Error while deleting workflow!",
      {
        errorCode: ERROR_CODE.SERVER.INTERNAL_ERROR,
      },
    );
  }
};

export const workflowService = {
  getUserRecentWorkflows: getUserRecentWorkflows,
  saveWorkflow: saveWorkflow,
  loadWorkflow: loadWorkflow,
  deleteWorkflowById: deleteWorkflowById,
};
