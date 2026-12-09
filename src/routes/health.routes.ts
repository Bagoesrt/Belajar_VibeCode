import { Elysia } from "elysia";
import { checkDatabaseConnection } from "../db/index.ts";

export const healthRoutes = new Elysia({ name: "health-routes" }).get(
  "/health",
  async ({ set }) => {
    const dbConnected = await checkDatabaseConnection();

    if (!dbConnected) {
      set.status = 503;
      return {
        status: "degraded",
        database: "disconnected",
        timestamp: new Date().toISOString(),
      };
    }

    return {
      status: "ok",
      database: "connected",
      timestamp: new Date().toISOString(),
    };
  }
);
