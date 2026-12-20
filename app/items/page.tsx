import type { Metadata } from "next";
import Link from "next/link";
import { ForagedItemList } from "@/components/foraging/foraged-item-list";
import { getCurrentUser } from "@/lib/auth/session";
import { listForagedItems } from "@/lib/foraging/repository";

export const metadata: Metadata = { title: "My finds" };

export default async function ItemsPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <main>
        <p className="eyebrow">My finds</p>
        <h1>My finds</h1>
        <p>
          <Link href="/account">Sign in</Link> to track your foraging finds.
        </p>
      </main>
    );
  }

  const items = await listForagedItems(user.id);

  return (
    <main>
      <p className="eyebrow">My finds</p>
      <h1>My finds</h1>
      <p>
        <Link href="/items/new" className="button-link">
          Add a find
        </Link>
      </p>
      <ForagedItemList items={items} />
    </main>
  );
}
