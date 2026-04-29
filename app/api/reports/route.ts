import { db } from "@/lib/db/index";
import { ok } from "@/lib/utils/api-response";

export async function GET() {
  const summary = db
    .prepare(
      "SELECT SUM(CASE WHEN type='income' THEN amount ELSE 0 END) as totalIncome, SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) as totalExpense FROM transactions"
    )
    .get() as { totalIncome: number | null; totalExpense: number | null };

  const byCategory = db
    .prepare(
      "SELECT c.id as categoryId, c.name as categoryName, c.color, SUM(t.amount) as total FROM transactions t JOIN categories c ON c.id=t.category_id WHERE t.type='expense' GROUP BY c.id, c.name, c.color ORDER BY total DESC"
    )
    .all() as Array<{ categoryId: number; categoryName: string; color: string; total: number }>;

  const byPeriod = db
    .prepare(
      "SELECT date as label, SUM(CASE WHEN type='income' THEN amount ELSE 0 END) as income, SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) as expense FROM transactions GROUP BY date ORDER BY date DESC LIMIT 30"
    )
    .all();

  const totalExpense = summary.totalExpense ?? 0;
  return ok({
    summary: {
      totalIncome: summary.totalIncome ?? 0,
      totalExpense,
      balance: (summary.totalIncome ?? 0) - totalExpense
    },
    byPeriod,
    byCategory: byCategory.map((item) => ({
      ...item,
      percentage: totalExpense > 0 ? (item.total / totalExpense) * 100 : 0
    }))
  });
}
