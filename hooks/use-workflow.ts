import { api } from "@/lib/eden";
import { SaveWorkflowRequest } from "@/lib/schema/workflow.schema";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useUserWorkflow = () => {
  const userWorkflows = useQuery({
    queryKey: ["workflow"],
    queryFn: async () => {
      const { data, error } = await api.workflow.recent.get();

      if (error) {
        throw error;
      }

      return data;
    },
  });
  return { userWorkflows };
};

export const useLoadWorkflow = () => {
  const loadWorkflow = useMutation({
    mutationKey: ["load-workflow"],
    mutationFn: async (id: string) => {
      const { data, error } = await api.workflow({ id }).post();
      if (error) {
        throw error;
      }

      return data;
    },
  });
  return { loadWorkflow };
};

export const useSaveWorkflow = () => {
  const saveWorkflow = useMutation({
    mutationKey: ["workflow"],
    mutationFn: async (data: SaveWorkflowRequest) => {
      const { data: body, error } = await api.workflow.save.post(data);
      if (error) throw error;
      return body;
    },
  });

  return { saveWorkflow };
};

export const useDeleteWorkflow = () => {
  const deleteWorkflow = useMutation({
    mutationKey: ["delete-workflow"],
    mutationFn: async (id: string) => {
      const { data, error } = await api.workflow({ id }).delete();
      if (error) {
        throw error;
      }

      return data;
    },
  });
  return { deleteWorkflow };
};
