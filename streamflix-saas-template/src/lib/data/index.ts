import { env } from "@/config/env";
import { createDemoProvider } from "./demo";
import type { DataProvider } from "./provider";

const g = globalThis as { __sfData?: DataProvider };

function create(): DataProvider {
  if (env.DATA_PROVIDER === "prisma") {
    throw new Error("PrismaProvider not implemented yet (ROADMAP v1.1). Implement DataProvider in ./prisma.ts and return it here.");
  }
  return createDemoProvider();
}

/** Single data entry point. Cached on globalThis so dev HMR keeps demo state. */
export const data: DataProvider = (g.__sfData ??= create());
export type { DataProvider };
