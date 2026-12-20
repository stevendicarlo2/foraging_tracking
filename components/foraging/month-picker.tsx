import { MONTHS } from "@/lib/foraging/months";

export function MonthPicker({ selected }: { selected: number[] }) {
  return (
    <div className="month-picker">
      {MONTHS.map((month) => (
        <label key={month.value} title={month.long}>
          <input type="checkbox" name="months" value={month.value} defaultChecked={selected.includes(month.value)} />
          {month.short}
        </label>
      ))}
    </div>
  );
}
