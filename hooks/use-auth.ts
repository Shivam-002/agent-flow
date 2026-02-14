import { api } from "@/lib/eden";
import { LoginReqSchema, SignupReqSchema } from "@/lib/schema/auth.schema";
import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MUTATION_KEYS } from "../app/mutation.key.api";

export const useAuth = () => {
  const queryClient = useQueryClient();

  const signup = useMutation({
    mutationKey: MUTATION_KEYS.AUTH.SIGNUP,
    mutationFn: async (data: SignupReqSchema) => {
      const { data: body, error } = await api.auth.signup.post(data);
      if (error) throw error;
      return body;
    },
    retry: 0,
    onSuccess: () => {
      queryClient.invalidateQueries();
    },
  });

  const login = useMutation({
    mutationKey: MUTATION_KEYS.AUTH.LOGIN,

    mutationFn: async (data: LoginReqSchema) => {
      const { data: body, error } = await api.auth.login.post(data);
      if (error) throw error;
      return body;
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
    },
  });

  return { signup, login };
};
