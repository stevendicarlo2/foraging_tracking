import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { getCurrentUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Account" };

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  return (
    <main>
      <p className="eyebrow">Account</p>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <SignOutButton />
    </main>
  );
}
