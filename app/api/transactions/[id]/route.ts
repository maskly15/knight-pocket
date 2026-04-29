import { db } from "@/lib/db/index";
import { transactionUpdateSchema } from "@/lib/validations/finance";
import { fail, ok } from "@/lib/utils/api-response";

type RouteContext = { params: Promise<{ id: string }> };

export async function PUT(req: Request, context: RouteContext) {
  const { id } = await context.params;
  const numericId = Number(id);
  const json = await req.json();
  const parsed = transactionUpdateSchema.safeParse(json);
  if (!parsed.success) return fail(parsed.error.message, 400);
  type CurrentRow = {
    type: "income" | "expense";
    amount: number;
    description: string;
    category_id: number;
    date: string;
    note: string | null;
  };
  const current = db.prepare("SELECT * FROM transactions WHERE id = ?").get(numericId) as
    | CurrentRow
    | undefined;
  if (!current) return fail("Not found", 404);

  const data = {
    type: parsed.data.type ?? current.type,
    amount: parsed.data.amount ?? current.amount,
    description: parsed.data.description ?? current.description,
    categoryId: parsed.data.categoryId ?? current.category_id,
    date: parsed.data.date ?? current.date,
    note: parsed.data.note ?? current.note
  };
  db.prepare(
    "UPDATE transactions SET type=?, amount=?, description=?, category_id=?, date=?, note=?, updated_at=? WHERE id=?"
  ).run(
    data.type,
    data.amount,
    data.description,
    data.categoryId,
    data.date,
    data.note ?? null,
    Math.floor(Date.now() / 1000),
    numericId
  );
  return ok({ id: numericId });
}

export async function DELETE(_: Request, context: RouteContext) {
  const { id } = await context.params;
  db.prepare("DELETE FROM transactions WHERE id = ?").run(Number(id));
  return new Response(null, { status: 204 });
}
