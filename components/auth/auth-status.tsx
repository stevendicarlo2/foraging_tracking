import Link from "next/link";
import type { CurrentUser } from "@/lib/auth/session";
import { SignInButton } from "./sign-in-button";
import { SignOutButton } from "./sign-out-button";

export function AuthStatus({ user }: { user: CurrentUser | null }) {
  if (!user) return <SignInButton />;

  return (
    <div className="auth-status">
      <span>
        Signed in as <Link href="/account">{user.name}</Link>
      </span>
      <SignOutButton />
    </div>
  );
}
