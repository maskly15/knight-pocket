import { db } from "@/lib/db/index";
import { transactionCreateSchema } from "@/lib/validations/finance";
import { fail, ok } from "@/lib/utils/api-response";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const type = url.searchParams.get("type");
  const limit = Number(url.searchParams.get("limit") ?? 50);
  const rows = type
    ? db
        .prepare(
          "SELECT t.*, c.name as categoryName FROM transactions t LEFT JOIN categories c ON c.id = t.category_id WHERE t.type = ? ORDER BY date DESC, id DESC LIMIT ?"
        )
        .all(type, limit)
    : db
        .prepare(
          "SELECT t.*, c.name as categoryName FROM transactions t LEFT JOIN categories c ON c.id = t.category_id ORDER BY date DESC, id DESC LIMIT ?"
        )
        .all(limit);
  return ok(rows);
}

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = transactionCreateSchema.safeParse(json);
  if (!parsed.success) return fail(parsed.error.message, 400);
  const now = Math.floor(Date.now() / 1000);
  const result = db
    .prepare(
      "INSERT INTO transactions(type, amount, description, category_id, date, note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    )
    .run(
      parsed.data.type,
      parsed.data.amount,
      parsed.data.description,
      parsed.data.categoryId,
      parsed.data.date,
      parsed.data.note ?? null,
      now,
      now
    );
  return ok({ id: result.lastInsertRowid }, 201);
}
