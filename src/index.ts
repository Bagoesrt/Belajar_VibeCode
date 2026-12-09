import { Elysia } from "elysia";
import { env } from "./config/env.ts";
import { healthRoutes } from "./routes/health.routes.ts";
import { itemsRoutes } from "./routes/items.routes.ts";

function formatErrorMessage(error: unknown): string {
  if (typeof error === "object" && error !== null && "all" in error) {
    const first = (error as { all?: Array<{ summary?: string; message?: string }> }).all?.[0];
    if (first?.summary || first?.message) {
      return first.summary ?? first.message ?? "Validation error";
    }
  }
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === "object" && error !== null && "message" in error) {
    return String((error as { message: unknown }).message);
  }
  return "Unexpected error";
}

const TEST_PAGE_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hello World - Belajar VibeCode</title>
  </head>
  <body>
    <h1>Hello World</h1>
    <p>ElysiaJS + Bun + Drizzle + MySQL server is running.</p>
    <ul>
      <li><a href="/health">/health</a></li>
      <li><a href="/items">/items</a></li>
    </ul>
  </body>
</html>`;

export const app = new Elysia()
  .onError(({ code, error, set }) => {
    if (code === "VALIDATION") {
      set.status = 400;
      return {
        error: "Validation failed",
        code,
        message: formatErrorMessage(error),
      };
    }

    if (code === "NOT_FOUND") {
      set.status = 404;
      return {
        error: "Route not found",
        code,
      };
    }

    if (typeof set.status !== "number" || set.status < 400) {
      set.status = 500;
    }

    return {
      error: "Internal server error",
      code: String(code),
      message: formatErrorMessage(error),
    };
  })
  .get("/", () => ({
    name: "belajar-vibecode",
    status: "running",
    message: "Hello World",
  }))
  .get(
    "/test",
    () =>
      new Response(TEST_PAGE_HTML, {
        headers: { "content-type": "text/html; charset=utf-8" },
      })
  )
  .use(healthRoutes)
  .use(itemsRoutes);

if (import.meta.main) {
  app.listen(env.port);
  console.log(
    `Server running at http://${app.server?.hostname ?? "localhost"}:${app.server?.port ?? env.port}`
  );
}
