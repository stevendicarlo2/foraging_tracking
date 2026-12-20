import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ForagedItemForm } from "@/components/foraging/foraged-item-form";
import { getCurrentUser } from "@/lib/auth/session";
import { createForagedItemAction } from "./actions";

export const metadata: Metadata = { title: "Add a find" };

export default async function NewItemPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/account");

  return (
    <main>
      <p className="eyebrow">My finds</p>
      <h1>Add a find</h1>
      <ForagedItemForm action={createForagedItemAction} />
    </main>
  );
}
