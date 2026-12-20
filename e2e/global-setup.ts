import { ensureTestDatabase, resolveTestDatabaseUrl } from "./helpers/test-db";

export default async function globalSetup() {
  const testDatabaseUrl = resolveTestDatabaseUrl();
  await ensureTestDatabase(testDatabaseUrl);
}
