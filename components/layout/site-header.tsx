import Link from "next/link";
import { site } from "@/lib/site";
import { SiteMenu } from "./site-menu";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="site-header__title">
        {site.name}
      </Link>
      <div className="site-header__actions">
        <ThemeToggle />
        <SiteMenu />
      </div>
    </header>
  );
}
