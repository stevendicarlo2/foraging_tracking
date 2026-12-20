import "server-only";
import { cookies } from "next/headers";
import { parseTheme, THEME_COOKIE, type Theme } from "./theme";

// Returns null when the user hasn't chosen, meaning the system setting applies.
export async function getThemePreference(): Promise<Theme | null> {
  const cookieStore = await cookies();
  return parseTheme(cookieStore.get(THEME_COOKIE)?.value);
}
