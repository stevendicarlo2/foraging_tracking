import "server-only";
import type { InStatement, Row } from "@libsql/client";
import { getDatabaseClient } from "@/lib/db/client";
import type { ForagedItem, ForagedItemInput } from "./types";

export async function createForagedItem(userId: string, input: ForagedItemInput): Promise<string> {
  const id = crypto.randomUUID();
  const now = Date.now();
  const statements: InStatement[] = [
    {
      sql: "insert into foraged_item (id, user_id, name, genus, notes, created_at, updated_at) values (?, ?, ?, ?, ?, ?, ?)",
      args: [id, userId, input.name, input.genus, input.notes, now, now],
    },
    ...input.species.map((name, position) => ({
      sql: "insert into foraged_item_species (item_id, position, name) values (?, ?, ?)",
      args: [id, position, name],
    })),
    ...input.months.map((month) => ({
      sql: "insert into foraged_item_month (item_id, month) values (?, ?)",
      args: [id, month],
    })),
  ];

  const db = getDatabaseClient();
  try {
    await db.batch(statements, "write");
  } finally {
    db.close();
  }
  return id;
}

export async function listForagedItems(userId: string): Promise<ForagedItem[]> {
  const db = getDatabaseClient();
  try {
    const [items, species, months] = await db.batch(
      [
        {
          sql: "select id, name, genus, notes, created_at from foraged_item where user_id = ? order by created_at desc",
          args: [userId],
        },
        {
          sql: "select s.item_id, s.name from foraged_item_species s join foraged_item i on i.id = s.item_id where i.user_id = ? order by s.position",
          args: [userId],
        },
        {
          sql: "select m.item_id, m.month from foraged_item_month m join foraged_item i on i.id = m.item_id where i.user_id = ? order by m.month",
          args: [userId],
        },
      ],
      "read",
    );

    const speciesByItem = groupBy(species.rows, (row) => String(row.name));
    const monthsByItem = groupBy(months.rows, (row) => Number(row.month));

    return items.rows.map((row) => {
      const id = String(row.id);
      return {
        id,
        name: String(row.name),
        genus: row.genus === null ? null : String(row.genus),
        notes: row.notes === null ? null : String(row.notes),
        species: speciesByItem.get(id) ?? [],
        months: monthsByItem.get(id) ?? [],
        createdAt: new Date(Number(row.created_at)),
      };
    });
  } finally {
    db.close();
  }
}

function groupBy<Value>(rows: Row[], pick: (row: Row) => Value) {
  const groups = new Map<string, Value[]>();
  for (const row of rows) {
    const key = String(row.item_id);
    groups.set(key, [...(groups.get(key) ?? []), pick(row)]);
  }
  return groups;
}
