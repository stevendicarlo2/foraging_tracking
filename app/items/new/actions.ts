"use server";

import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { createForagedItem } from "@/lib/foraging/repository";
import type { ForagedItemErrors, ForagedItemInput } from "@/lib/foraging/types";
import { parseForagedItemForm } from "@/lib/foraging/validation";

export type ForagedItemFormState = {
  values: ForagedItemInput | null;
  errors: ForagedItemErrors;
  message: string | null;
};

export async function createForagedItemAction(
  _previous: ForagedItemFormState,
  formData: FormData,
): Promise<ForagedItemFormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/account");

  const { input, errors } = parseForagedItemForm(formData);
  if (Object.keys(errors).length > 0) {
    return { values: input, errors, message: "Please fix the highlighted fields." };
  }

  try {
    await createForagedItem(user.id, input);
  } catch {
    console.error("Failed to save foraged item");
    return { values: input, errors: {}, message: "Couldn't save your find. Please try again." };
  }

  redirect("/items");
}
