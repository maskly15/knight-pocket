import { db } from "@/lib/db/index";
import { TransactionForm } from "@/components/transactions/TransactionForm";

export default async function NewTransactionPage() {
  const categories = db.prepare("SELECT id, name FROM categories ORDER BY name").all() as Array<{
    id: number;
    name: string;
  }>;
  return (
    <div className="page">
      <h1>New Transaction</h1>
      <TransactionForm categories={categories} />
    </div>
  );
}
