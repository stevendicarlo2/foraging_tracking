import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { site } from "@/lib/site";
import { getThemePreference } from "@/lib/theme/server";
import "./globals.css";

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const theme = await getThemePreference();

  return (
    <html lang="en" data-theme={theme ?? undefined}>
      <body>
        <SiteHeader />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
