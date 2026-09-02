import { createAuthClient } from "better-auth/react";

const baseURL =
  process.env.BASE_URL ??
  (typeof window !== "undefined" ? window.location.origin : "");

export const authClient = createAuthClient({
  baseURL,
});

export const { signIn, signOut, signUp, useSession } = authClient;
