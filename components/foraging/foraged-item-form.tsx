"use client";

import { useActionState } from "react";
import type { ForagedItemFormState } from "@/app/items/new/actions";
import { MonthPicker } from "./month-picker";
import { SpeciesListInput } from "./species-list-input";

type Action = (state: ForagedItemFormState, formData: FormData) => Promise<ForagedItemFormState>;

const initialState: ForagedItemFormState = { values: null, errors: {}, message: null };

export function ForagedItemForm({ action }: { action: Action }) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const { values, errors } = state;

  return (
    // Remount after each failed submit so fields show the submitted values.
    <form key={JSON.stringify(values)} action={formAction} className="item-form" noValidate>
      {state.message && (
        <p className="form-message" role="alert">
          {state.message}
        </p>
      )}

      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required defaultValue={values?.name} aria-invalid={!!errors.name} />
        {errors.name && <p className="field__error">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="genus">Genus</label>
        <input id="genus" name="genus" defaultValue={values?.genus ?? ""} aria-invalid={!!errors.genus} autoComplete="off" />
        {errors.genus && <p className="field__error">{errors.genus}</p>}
      </div>

      <fieldset className="field">
        <legend>Species</legend>
        <SpeciesListInput initial={values?.species ?? []} />
        {errors.species && <p className="field__error">{errors.species}</p>}
      </fieldset>

      <fieldset className="field">
        <legend>Timing</legend>
        <MonthPicker selected={values?.months ?? []} />
        {errors.months && <p className="field__error">{errors.months}</p>}
      </fieldset>

      <div className="field">
        <label htmlFor="notes">Notes</label>
        <textarea id="notes" name="notes" rows={5} defaultValue={values?.notes ?? ""} aria-invalid={!!errors.notes} />
        {errors.notes && <p className="field__error">{errors.notes}</p>}
      </div>

      <button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save find"}
      </button>
    </form>
  );
}
