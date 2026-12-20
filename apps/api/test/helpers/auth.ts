import { z } from "zod";

import { app } from "../../src/app.js";
import { env } from "../../src/env.js";

const signUpResponseSchema = z.object({
  user: z.object({
    id: z.uuid(),
    email: z.email(),
    name: z.string(),
  }),
});

export async function createAuthenticatedUser(input: {
  name: string;
  email: string;
  password: string;
}) {
  const response = await app.request("/api/auth/sign-up/email", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: env.PLATFORM_URL,
    },
    body: JSON.stringify(input),
  });

  if (response.status !== 200) {
    throw new Error(`Sign-up failed with status ${response.status}: ${await response.text()}`);
  }

  const setCookies = response.headers.getSetCookie();
  const cookie = setCookies.map((header) => header.split(";")[0]).join("; ");

  if (!cookie) {
    throw new Error("Sign-up response did not include a session cookie.");
  }

  const body = signUpResponseSchema.parse(await response.json());

  return { cookie, user: body.user };
}

export function apiRequest(
  path: string,
  options: {
    method?: string;
    cookie?: string;
    json?: unknown;
  } = {},
) {
  const headers = new Headers();

  if (options.cookie) {
    headers.set("cookie", options.cookie);
  }

  if (options.json !== undefined) {
    headers.set("content-type", "application/json");
  }

  return app.request(path, {
    method: options.method ?? "GET",
    headers,
    body: options.json === undefined ? undefined : JSON.stringify(options.json),
  });
}
