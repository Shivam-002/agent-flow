import { ERROR_CODE } from "@/lib/error-code";
import {
  InternalServerException,
  NotFoundException,
} from "@/server/exceptions";
import { OpenRouterProvider } from "@/server/modules/llm/providers/openrouter.provider";
import { AuthContext, DbContext } from "@/server/type";

type UserWorkflowContext = DbContext & { user: AuthContext };

const getUserWorkflowRuns = async ({ db, user }: UserWorkflowContext) => {
  try {
    const workflowRuns = await db.workflowRun.findMany({
      where: {
        createdBy: user.id,
      },
      include: {
        stepExecutions: true,
      },
    });
    return workflowRuns;
  } catch (err: any) {
    throw new InternalServerException(
      "Internal Server Error while getting workflow!",
      {
        errorCode: ERROR_CODE.SERVER.INTERNAL_ERROR,
      },
    );
  }
};

type RunWorkflowContext = DbContext & { user: AuthContext } & {
  workflowId: string;
};

export const runWorkflow = async ({
  db,
  user,
  workflowId,
}: RunWorkflowContext) => {
  const openRouter = new OpenRouterProvider();

  try {
    const workflow = await db.workflow.findUnique({
      where: { id: workflowId, createdBy: user.id },
      include: { nodes: { include: { block: true } }, edges: true },
    });

    if (!workflow) throw new NotFoundException("Workflow not found");

    const workflowRun = await db.workflowRun.create({
      data: {
        workflowId: workflow.id,
        createdBy: user.id,
        status: "RUNNING",
        inputPayload: {},
        snapshot: JSON.parse(
          JSON.stringify({
            nodes: workflow.nodes,
            edges: workflow.edges,
          }),
        ),
      },
    });

    const executedNodeIds = new Set<string>();
    const nodeResults = new Map<string, any>(); // Store outputs for dependency passing
    const nodes = workflow.nodes;
    const edges = workflow.edges;
    let sequence = 0;

    while (executedNodeIds.size < nodes.length) {
      const readyNodes = nodes.filter((node) => {
        if (executedNodeIds.has(node.id)) return false;
        const incomingEdges = edges.filter((e) => e.toNodeId === node.id);
        return incomingEdges.every((edge) =>
          executedNodeIds.has(edge.fromNodeId),
        );
      });

      if (readyNodes.length === 0) break;

      for (const node of readyNodes) {
        const startTime = new Date();
        let outputData: any = {};

        // 1. Gather inputs from previous nodes (from incoming edges)
        const nodeInput: any = {};
        edges
          .filter((e) => e.toNodeId === node.id)
          .forEach((edge) => {
            nodeInput[edge.toPort] = nodeResults.get(edge.fromNodeId);
          });

        // 2. Execute Block Logic based on Type
        try {
          switch (node.block.type) {
            case "trigger":
              outputData = { text: node.settings?.initialValue || "Start" };
              break;

            case "agent":
              const systemInstructions =
                node.settings?.prompt || "Please process the following input:";

              const incomingData =
                nodeInput.top?.text ||
                nodeInput.top?.response ||
                JSON.stringify(nodeInput);

              const finalPrompt = `
                Instructions: ${systemInstructions}
                
                Input Data: ${incomingData}
              `;

              // 4. Call OpenRouter
              const response = await openRouter.generate({
                model: node.settings?.model || "google/gemini-2.0-flash-001",
                prompt: finalPrompt,
                temperature: node.settings?.temperature || 0.7,
              });

              outputData = { response };
              break;

            case "script":
              const code = node.settings?.code || "return input;";

              const scriptInput =
                nodeInput.top?.text ||
                nodeInput.top?.response ||
                nodeInput.top ||
                "";

              try {
                const executeScript = new Function("input", code);
                const result = executeScript(scriptInput);

                // 3. Always return an object so the next node can read .text or .response
                outputData =
                  typeof result === "object" ? result : { text: result };
              } catch (err: any) {
                outputData = { error: `Script Error: ${err.message}` };
              }
              break;

            default:
              outputData = { message: "Unknown block type" };
          }
        } catch (execError: any) {
          console.error(`Error in node ${node.id}:`, execError);
          outputData = { error: execError.message };
        }

        // 3. Persist Execution Step
        await db.stepExecution.create({
          data: {
            runId: workflowRun.id,
            nodeId: node.id,
            sequence: sequence++,
            inputData: nodeInput,
            outputData,
            status: "COMPLETED",
            startedAt: startTime,
            completedAt: new Date(),
          },
        });

        nodeResults.set(node.id, outputData);
        executedNodeIds.add(node.id);
      }
    }

    return await db.workflowRun.update({
      where: { id: workflowRun.id },
      data: { status: "COMPLETED", completedAt: new Date() },
      include: { stepExecutions: true },
    });
  } catch (err: any) {
    console.log("Eror : ", err);

    throw new InternalServerException("Failed to run workflow", {
      errorCode: ERROR_CODE.SERVER.INTERNAL_ERROR,
    });
  }
};
export const workflowRunService = {
  getUserWorkflowRuns: getUserWorkflowRuns,
  runWorkflow: runWorkflow,
};
