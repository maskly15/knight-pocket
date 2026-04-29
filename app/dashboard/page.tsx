import { db } from "@/lib/db/index";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { ExpenseChart } from "@/components/dashboard/ExpenseChart";
import { CategoryPieChart } from "@/components/dashboard/CategoryPieChart";

export default function DashboardPage() {
  const summary = db
    .prepare(
      "SELECT SUM(CASE WHEN type='income' THEN amount ELSE 0 END) as totalIncome, SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) as totalExpense FROM transactions"
    )
    .get() as { totalIncome: number | null; totalExpense: number | null };

  const byPeriod = db
    .prepare(
      "SELECT date as label, SUM(CASE WHEN type='income' THEN amount ELSE 0 END) as income, SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) as expense FROM transactions GROUP BY date ORDER BY date DESC LIMIT 10"
    )
    .all() as Array<{ label: string; income: number; expense: number }>;

  const byCategory = db
    .prepare(
      "SELECT c.name as categoryName, SUM(t.amount) as total FROM transactions t JOIN categories c ON c.id=t.category_id WHERE t.type='expense' GROUP BY c.name ORDER BY total DESC LIMIT 6"
    )
    .all() as Array<{ categoryName: string; total: number }>;

  const totalExpense = summary.totalExpense ?? 0;
  const pie = byCategory.map((x) => ({
    ...x,
    percentage: totalExpense > 0 ? (x.total / totalExpense) * 100 : 0
  }));

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h1>Dashboard</h1>
      <SummaryCards
        totalIncome={summary.totalIncome ?? 0}
        totalExpense={totalExpense}
        balance={(summary.totalIncome ?? 0) - totalExpense}
      />
      <ExpenseChart points={byPeriod} />
      <CategoryPieChart points={pie} />
    </div>
  );
}
