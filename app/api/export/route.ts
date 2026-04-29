import { db } from "@/lib/db/index";
import { toCsv } from "@/lib/utils/csv";

export async function GET() {
  const month = new Date().toISOString().slice(0, 7);
  const rows = db
    .prepare(
      "SELECT t.id as ID, t.type as Type, t.amount as Amount, t.description as Description, c.name as Category, t.date as Date, t.note as Note FROM transactions t LEFT JOIN categories c ON c.id=t.category_id WHERE t.date LIKE ? ORDER BY t.date DESC"
    )
    .all(`${month}%`) as Record<string, string | number | null>[];

  const csv = toCsv(rows);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="speckit-${month}.csv"`
    }
  });
}
