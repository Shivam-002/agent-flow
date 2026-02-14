import prismaClient from "@/prisma/db";
import { Elysia } from "elysia";

export const dbPlugin = new Elysia({ name: "db-plugin" }).decorate(
  "db",
  prismaClient,
);
