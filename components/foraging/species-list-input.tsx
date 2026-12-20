"use client";

import { useState } from "react";

type Row = { key: number; value: string };

export function SpeciesListInput({ initial }: { initial: string[] }) {
  const [rows, setRows] = useState<Row[]>(() =>
    (initial.length > 0 ? initial : [""]).map((value, key) => ({ key, value })),
  );
  const [nextKey, setNextKey] = useState(rows.length);

  function update(key: number, value: string) {
    setRows((current) => current.map((row) => (row.key === key ? { ...row, value } : row)));
  }

  function add() {
    setRows((current) => [...current, { key: nextKey, value: "" }]);
    setNextKey((key) => key + 1);
  }

  function remove(key: number) {
    setRows((current) => (current.length > 1 ? current.filter((row) => row.key !== key) : [{ key, value: "" }]));
  }

  return (
    <div className="species-list">
      {rows.map((row, index) => (
        <div key={row.key} className="species-list__row">
          <input
            name="species"
            value={row.value}
            onChange={(event) => update(row.key, event.target.value)}
            aria-label={`Species ${index + 1}`}
            autoComplete="off"
          />
          <button type="button" className="icon-button" onClick={() => remove(row.key)} aria-label={`Remove species ${index + 1}`}>
            ×
          </button>
        </div>
      ))}
      <button type="button" onClick={add}>
        Add species
      </button>
    </div>
  );
}
