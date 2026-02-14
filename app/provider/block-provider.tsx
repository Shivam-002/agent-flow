"use client";

import { useAllWorkflowBlock } from "@/hooks/use-block";
import { JsonValue } from "@prisma/client/runtime/client";
import React, { createContext, ReactNode, useContext } from "react";

interface Block {
  type: string;
  name: string;
  iconName: string | null;
  id: string;
  createdAt: Date;
  description: string | null;
  settings: JsonValue;
  updatedAt: Date;
  inputSchema: JsonValue | null;
  outputSchema: JsonValue | null;
}
interface BlockContextType {
  allBlocks: Block[];
  isPending: boolean;
  getBlockById: (id: string) => Block | null;
  getBlockByType: (type: string) => Block | null;
}

interface BlockProviderProps {
  children: ReactNode;
}

const BlockContext = createContext<BlockContextType>({
  allBlocks: [],
  isPending: true,
  getBlockById: () => null,
  getBlockByType: () => null,
});

export const BlockProvider: React.FC<BlockProviderProps> = ({ children }) => {
  const { data, isPending } = useAllWorkflowBlock();

  const getBlockById = (id: string) => {
    if (!data) return null;

    const block = data.find((b) => b.id === id);

    return block || null;
  };

  const getBlockByType = (type: string) => {
    if (!data) return null;

    const block = data.find((b) => b.type === type);

    return block || null;
  };

  return (
    <BlockContext.Provider
      value={{
        allBlocks: data || [],
        isPending: isPending,
        getBlockById: getBlockById,
        getBlockByType: getBlockByType,
      }}
    >
      {children}
    </BlockContext.Provider>
  );
};

export const useBlockContext = () => useContext(BlockContext);
