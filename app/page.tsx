import { site } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <p className="eyebrow">{site.eyebrow}</p>
      <h1>{site.name}</h1>
      <p>
        {site.description} {site.status}
      </p>
    </main>
  );
}
