import { api } from "@/lib/eden";
import { useQuery } from "@tanstack/react-query";

export const useAllWorkflowBlock = () => {
  const allBlocks = useQuery({
    queryKey: ["blocks"],
    queryFn: async () => {
      const { data, error } = await api.workflow.block.all.get();

      if (error) {
        throw error;
      }

      return data;
    },
  });
  return allBlocks;
};
