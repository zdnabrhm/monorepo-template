import { ensureTestDatabase, resolveTestDatabaseUrl } from "./helpers/test-db.js";

export default async function globalSetup() {
  const testDatabaseUrl = resolveTestDatabaseUrl();
  await ensureTestDatabase(testDatabaseUrl);
}
