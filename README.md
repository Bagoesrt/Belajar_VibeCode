# Belajar VibeCode Backend

Backend starter project using **Bun**, **ElysiaJS**, **Drizzle ORM**, and **MySQL**.

## Prerequisites

- [Bun](https://bun.sh/) (`>= 1.x`)
- MySQL Server (`>= 8.0` recommended)

## Setup

1. Install dependencies:
   ```bash
   bun install
   ```

2. Configure environment variables by copying `.env.example` to `.env` and adjusting the MySQL credentials:
   ```bash
   cp .env.example .env
   ```
   You can configure either `DATABASE_URL` or individual variables (`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`).

3. Push schema or run migrations to MySQL:
   ```bash
   bun run db:push
   ```
   Or generate and apply SQL migration files:
   ```bash
   bun run db:generate
   bun run db:migrate
   ```

4. Start the development server:
   ```bash
   bun run dev
   ```

## Available Scripts

- `bun run dev` — Run the server with hot reload (`bun --watch`)
- `bun run start` — Run the server without watch mode
- `bun run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `bun run db:generate` — Generate Drizzle SQL migrations from `src/db/schema.ts`
- `bun run db:migrate` — Apply generated migrations to MySQL
- `bun run db:push` — Push Drizzle schema directly to MySQL
- `bun run db:studio` — Open Drizzle Studio

## Endpoints

- `GET /` — Basic service status
- `GET /test` — Hello World HTML test page
- `GET /health` — Server and MySQL connection health check
- `GET /items` — List all items
- `GET /items/:id` — Get a single item by ID
- `POST /items` — Create a new item (`{ name, description? }`)
- `PATCH /items/:id` — Update an existing item
- `DELETE /items/:id` — Delete an item
