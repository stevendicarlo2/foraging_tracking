import { isMonth } from "./months";
import type { ForagedItemErrors, ForagedItemInput } from "./types";

const LIMITS = { name: 200, genus: 100, species: 100, speciesCount: 20, notes: 5000 };

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function parseForagedItemForm(formData: FormData): {
  input: ForagedItemInput;
  errors: ForagedItemErrors;
} {
  const name = text(formData, "name");
  const genus = text(formData, "genus");
  const notes = text(formData, "notes");
  const species = formData
    .getAll("species")
    .map((value) => (typeof value === "string" ? value.trim() : ""))
    .filter(Boolean);
  const months = [...new Set(formData.getAll("months").map(Number))].sort((a, b) => a - b);

  const input: ForagedItemInput = {
    name,
    genus: genus || null,
    species,
    months,
    notes: notes || null,
  };

  const errors: ForagedItemErrors = {};
  if (!name) errors.name = "Name is required.";
  else if (name.length > LIMITS.name) errors.name = `Name must be at most ${LIMITS.name} characters.`;
  if (genus.length > LIMITS.genus) errors.genus = `Genus must be at most ${LIMITS.genus} characters.`;
  if (species.length > LIMITS.speciesCount) errors.species = `Add at most ${LIMITS.speciesCount} species.`;
  else if (species.some((value) => value.length > LIMITS.species))
    errors.species = `Each species must be at most ${LIMITS.species} characters.`;
  if (!months.every(isMonth)) errors.months = "Choose months from the list.";
  if (notes.length > LIMITS.notes) errors.notes = `Notes must be at most ${LIMITS.notes} characters.`;

  return { input, errors };
}
