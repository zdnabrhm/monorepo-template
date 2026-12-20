import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import postgres from "postgres";

const repoRoot = path.resolve(import.meta.dirname, "../../../..");

const validDatabaseName = /^[a-zA-Z0-9_]+$/;

export function loadRepoEnv() {
  const envPath = path.join(repoRoot, ".env");

  if (existsSync(envPath)) {
    process.loadEnvFile(envPath);
  }
}

export function resolveTestDatabaseUrl() {
  loadRepoEnv();

  const explicit = process.env.TEST_DATABASE_URL;

  if (explicit) {
    assertTestDatabaseName(explicit);

    return explicit;
  }

  const baseUrl = process.env.DATABASE_URL;

  if (!baseUrl) {
    throw new Error("Set TEST_DATABASE_URL or DATABASE_URL before running tests.");
  }

  const parsed = new URL(baseUrl);
  const currentName = parsed.pathname.replace(/^\//, "");

  if (!currentName) {
    throw new Error("DATABASE_URL must include a database name.");
  }

  const testName = currentName.endsWith("_test") ? currentName : `${currentName}_test`;
  parsed.pathname = `/${testName}`;

  assertTestDatabaseName(parsed.toString());

  return parsed.toString();
}

export function assertTestDatabaseName(databaseUrl: string) {
  const parsed = new URL(databaseUrl);
  const name = parsed.pathname.replace(/^\//, "");

  if (!validDatabaseName.test(name) || !name.endsWith("_test")) {
    throw new Error(`Refusing to touch non-test database "${name}". Name must end with "_test".`);
  }

  return name;
}

export async function ensureTestDatabase(databaseUrl: string) {
  const dbName = assertTestDatabaseName(databaseUrl);
  const adminUrl = new URL(databaseUrl);
  adminUrl.pathname = "/postgres";

  const admin = postgres(adminUrl.toString(), { max: 1 });

  try {
    const existing = await admin`
      SELECT 1 FROM pg_database WHERE datname = ${dbName}
    `;

    if (existing.length === 0) {
      await admin.unsafe(`CREATE DATABASE "${dbName}"`);
    }
  } finally {
    await admin.end();
  }

  execFileSync("pnpm", ["--filter", "@monorepo/db", "db:migrate"], {
    cwd: repoRoot,
    env: {
      ...process.env,
      DATABASE_URL: databaseUrl,
    },
    stdio: "pipe",
  });
}

export async function resetTestDatabase(databaseUrl: string) {
  assertTestDatabaseName(databaseUrl);

  const client = postgres(databaseUrl, { max: 1 });

  try {
    await client.unsafe(
      'TRUNCATE TABLE "task", "session", "account", "verification", "user" RESTART IDENTITY CASCADE',
    );
  } finally {
    await client.end();
  }
}
