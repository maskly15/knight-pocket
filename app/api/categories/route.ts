import { db } from "@/lib/db/index";
import { categorySchema } from "@/lib/validations/finance";
import { fail, ok } from "@/lib/utils/api-response";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const type = url.searchParams.get("type");
  const rows = type
    ? db
        .prepare("SELECT * FROM categories WHERE type = ? OR type = 'both' ORDER BY id DESC")
        .all(type)
    : db.prepare("SELECT * FROM categories ORDER BY id DESC").all();
  return ok(rows);
}

export async function POST(req: Request) {
  const json = await req.json();
  const parsed = categorySchema.safeParse(json);
  if (!parsed.success) return fail(parsed.error.message, 400);
  const now = Math.floor(Date.now() / 1000);
  const result = db
    .prepare(
      "INSERT INTO categories(name, type, color, icon, created_at) VALUES (?, ?, ?, ?, ?)"
    )
    .run(parsed.data.name, parsed.data.type, parsed.data.color, parsed.data.icon, now);
  return ok({ id: result.lastInsertRowid }, 201);
}
