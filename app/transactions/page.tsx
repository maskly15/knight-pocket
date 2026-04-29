import { TransactionList } from "@/components/transactions/TransactionList";
import { db } from "@/lib/db/index";

export default function TransactionsPage() {
  const rows = db
    .prepare(
      "SELECT t.id, t.date, t.description, t.type, t.amount, c.name as categoryName FROM transactions t LEFT JOIN categories c ON c.id=t.category_id ORDER BY t.date DESC, t.id DESC LIMIT 50"
    )
    .all();
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h1>Transactions</h1>
      <a href="/api/export">Export CSV</a>
      <TransactionList rows={rows as never} />
    </div>
  );
}
