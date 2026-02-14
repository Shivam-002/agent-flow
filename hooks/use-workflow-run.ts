import { api } from "@/lib/eden";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useUserWorkflowRun = () => {
  const userWorkflowRuns = useQuery({
    queryKey: ["workflow-run", "user"],
    queryFn: async () => {
      const { data, error } = await api.workflow.run.get();

      if (error) {
        throw error;
      }

      return data;
    },
  });
  return { userWorkflowRuns };
};

export const useRunWorkflow = () => {
  const runWorkflow = useMutation({
    mutationKey: ["run-workflow"],
    mutationFn: async (workflowId: string) => {
      const { data, error } = await api.workflow
        .run({ workflowId: workflowId })
        .post();
      if (error) {
        throw error;
      }

      return data;
    },
  });
  return runWorkflow ;
};
