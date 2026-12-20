import { formatMonths } from "@/lib/foraging/months";
import type { ForagedItem } from "@/lib/foraging/types";

export function ForagedItemList({ items }: { items: ForagedItem[] }) {
  if (items.length === 0) return <p>No finds yet.</p>;

  return (
    <ul className="item-list">
      {items.map((item) => (
        <li key={item.id} className="item-card">
          <h2>{item.name}</h2>
          <dl>
            {item.genus && (
              <>
                <dt>Genus</dt>
                <dd>
                  <i>{item.genus}</i>
                </dd>
              </>
            )}
            {item.species.length > 0 && (
              <>
                <dt>Species</dt>
                <dd>
                  {item.species.map((species, index) => (
                    <span key={index}>
                      {index > 0 && ", "}
                      <i>{species}</i>
                    </span>
                  ))}
                </dd>
              </>
            )}
            {item.months.length > 0 && (
              <>
                <dt>Timing</dt>
                <dd>{formatMonths(item.months)}</dd>
              </>
            )}
          </dl>
          {item.notes && <p className="item-card__notes">{item.notes}</p>}
        </li>
      ))}
    </ul>
  );
}
