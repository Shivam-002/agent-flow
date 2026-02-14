import type { App } from "@/server/app";
import { treaty } from "@elysiajs/eden";

export const api = treaty<App>(
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000",
).api;
