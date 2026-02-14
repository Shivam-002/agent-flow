import { api } from "@/lib/eden";
import { useQuery } from "@tanstack/react-query";

export const useSystemStatus = () => {
  const systemStatus = useQuery({
    queryKey: ["status"],
    queryFn: async () => {
      const { data, error } = await api.status.get();

      if (error) {
        throw error;
      }

      return data;
    },
  });
  return systemStatus;
};
