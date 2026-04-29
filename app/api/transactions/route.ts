import { db } from "@/lib/db/index";
import { transactionCreateSchema } from "@/lib/validations/finance";
import { fail, ok } from "@/lib/utils/api-response";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const type = url.searchParams.get("type");
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1) || 1);
  const parsedPageSize = Number(url.searchParams.get("pageSize") ?? 50) || 50;
  const pageSize = [20, 50, 100].includes(parsedPageSize) ? parsedPageSize : 50;
  const offset = (page - 1) * pageSize;

  if (type && type !== "income" && type !== "expense") {
    return fail("Invalid type filter", 400);
  }

  const total = type
    ? (db
        .prepare("SELECT COUNT(*) as count FROM transactions WHERE type = ?")
        .get(type) as { count: number }).count
    : (db.prepare("SELECT COUNT(*) as count FROM transactions").get() as { count: number }).count;

  const rows = type
    ? db
        .prepare(
          "SELECT t.*, c.name as categoryName FROM transactions t LEFT JOIN categories c ON c.id = t.category_id WHERE t.type = ? ORDER BY date DESC, id DESC LIMIT ? OFFSET ?"
        )
        .all(type, pageSize, offset)
    : db
        .prepare(
          "SELECT t.*, c.name as categoryName FROM transactions t LEFT JOIN categories c ON c.id = t.category_id ORDER BY date DESC, id DESC LIMIT ? OFFSET ?"
        )
        .all(pageSize, offset);

  return ok({
    data: rows,
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize))
    }
  });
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
