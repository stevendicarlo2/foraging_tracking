import type { Metadata } from "next";
import { SignInButton } from "@/components/auth/sign-in-button";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { getCurrentUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Account" };

export default async function AccountPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <main>
        <p className="eyebrow">Account</p>
        <h1>Sign in</h1>
        <p>Sign in to track your foraging trips and finds.</p>
        <SignInButton />
      </main>
    );
  }

  return (
    <main>
      <p className="eyebrow">Account</p>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <SignOutButton />
    </main>
  );
}
