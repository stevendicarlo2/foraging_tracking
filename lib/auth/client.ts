import { createAuthClient } from "better-auth/react";

const authClient = createAuthClient();

export async function signInWithGoogle(callbackURL = "/account") {
  await authClient.signIn.social({ provider: "google", callbackURL });
}

export async function signOut() {
  await authClient.signOut();
}
