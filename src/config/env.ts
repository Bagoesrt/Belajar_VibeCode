function parsePort(raw: string | undefined, fallback: number, name: string): number {
  if (!raw) return fallback;
  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid ${name}: "${raw}". Expected an integer between 1 and 65535.`);
  }
  return port;
}

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

function ensureLocalMySqlParams(urlString: string): string {
  try {
    const parsed = new URL(urlString);
    if (
      LOCAL_HOSTS.has(parsed.hostname) &&
      !parsed.searchParams.has("allowPublicKeyRetrieval") &&
      !parsed.searchParams.has("ssl")
    ) {
      parsed.searchParams.set("allowPublicKeyRetrieval", "true");
    }
    return parsed.toString();
  } catch {
    return urlString;
  }
}

export function resolveDatabaseUrl(requireConfig = true): string {
  const directUrl = process.env.DATABASE_URL?.trim();
  if (directUrl) {
    return ensureLocalMySqlParams(directUrl);
  }

  const host = process.env.DB_HOST?.trim() || "localhost";
  const port = parsePort(process.env.DB_PORT, 3306, "DB_PORT");
  const user = process.env.DB_USER?.trim() || "root";
  const password = process.env.DB_PASSWORD ?? "";
  const database = process.env.DB_NAME?.trim();

  if (!database && requireConfig) {
    throw new Error(
      "Database configuration missing: set DATABASE_URL or DB_NAME in your environment."
    );
  }

  const auth = password
    ? `${encodeURIComponent(user)}:${encodeURIComponent(password)}`
    : encodeURIComponent(user);

  return ensureLocalMySqlParams(
    `mysql://${auth}@${host}:${port}/${encodeURIComponent(database || "belajar_vibecode")}`
  );
}

export const env = {
  get port(): number {
    return parsePort(process.env.PORT, 3000, "PORT");
  },
  get databaseUrl(): string {
    return resolveDatabaseUrl(true);
  },
};
