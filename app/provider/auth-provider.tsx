"use client";

import { api } from "@/lib/eden";
import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter } from "next/navigation";
import React, { createContext, useContext, useEffect } from "react";

type User = {
  id: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const { data, error } = await api.user.get();

      if (error) return null;

      return data;
    },
    retry: false,
  });

  const isAuthenticated = !!data;

  useEffect(() => {
    if (isLoading) return;

    console.log("Path name : ", pathname);

    // If authenticated
    if (isAuthenticated) {
      if (
        pathname !== "/workspace" &&
        pathname !== "/status" &&
        pathname !== "/"
      ) {
        console.log("PATH NAME : ", pathname);
        router.replace("/workspace");
        return;
      }
    }

    // If not authenticated OR error
    if (!isAuthenticated || isError) {
      if (pathname !== "/login" && pathname !== "/" && pathname !== "/signup") {
        router.replace("/login");
        return;
      }
    }
  }, [isAuthenticated, isLoading, isError, router, pathname]);

  return (
    <AuthContext.Provider
      value={{
        user: data ?? null,
        isAuthenticated,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
