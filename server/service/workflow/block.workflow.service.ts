import { PrismaClient } from "@/lib/generated/prisma/client";
import { BLOCKS } from "@/server/config.server";
import { AuthContext, DbContext } from "@/server/type";

const create = async (db: PrismaClient) => {
  try {
    for (const block of BLOCKS) {
      await db.block.upsert({
        where: { id: block.id },
        update: block,
        create: block,
      });
    }

    console.log("Synced All the Blocks!");
  } catch (e) {
    console.error("Failed to Sync Blocks!");
  }
};

type AllBLocksContext = DbContext & {
  user: AuthContext;
};
const getAllBlocks = async ({ db, user }: AllBLocksContext) => {
  const blocks = await db.block.findMany();
  return blocks;
};

export const blockService = {
  create: create,
  getAllBlocks: getAllBlocks,
};
