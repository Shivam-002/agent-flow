import { PrismaClientType } from "@/prisma/db";

export interface DbContext {
  db: PrismaClientType;
}

export interface AuthContext {
  id: string;
  email: string;
}