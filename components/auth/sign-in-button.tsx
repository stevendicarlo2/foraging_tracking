"use client";

import { signInWithGoogle } from "@/lib/auth/client";

export function SignInButton() {
  return (
    <button type="button" onClick={() => signInWithGoogle()}>
      Sign in with Google
    </button>
  );
}
