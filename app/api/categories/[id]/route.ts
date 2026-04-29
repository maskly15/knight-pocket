import { db } from "@/lib/db/index";
import { categorySchema } from "@/lib/validations/finance";
import { fail, ok } from "@/lib/utils/api-response";

type Params = { params: { id: string } };

type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(req: Request, context: RouteContext) {
  const { id } = await context.params;
  const numericId = Number(id);
  const json = await req.json();
  const parsed = categorySchema.safeParse(json);
  if (!parsed.success) return fail(parsed.error.message, 400);
  db.prepare("UPDATE categories SET name=?, type=?, color=?, icon=? WHERE id=?").run(
    parsed.data.name,
    parsed.data.type,
    parsed.data.color,
    parsed.data.icon,
    numericId
  );
  return ok({ id: numericId });
}

export async function DELETE(_: Request, context: RouteContext) {
  const { id } = await context.params;
  const numericId = Number(id);
  const linked = db
    .prepare("SELECT COUNT(*) as count FROM transactions WHERE category_id = ?")
    .get(numericId) as { count: number };
  if (linked.count > 0) return fail("Category has linked transactions", 409);
  db.prepare("DELETE FROM categories WHERE id = ?").run(numericId);
  return new Response(null, { status: 204 });
}
