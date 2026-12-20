import { AuthStatus } from "@/components/auth/auth-status";
import { getCurrentUser } from "@/lib/auth/session";
import { site } from "@/lib/site";

export default async function Home() {
  const user = await getCurrentUser();

  return (
    <main>
      <p className="eyebrow">{site.eyebrow}</p>
      <h1>{site.name}</h1>
      <p>
        {site.description} {site.status}
      </p>
      <AuthStatus user={user} />
    </main>
  );
}
