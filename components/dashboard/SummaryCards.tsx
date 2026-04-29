import { formatVND } from "@/lib/utils/format";

export function SummaryCards({
  totalIncome,
  totalExpense,
  balance
}: {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
      <Card title="Income" value={formatVND(totalIncome)} />
      <Card title="Expense" value={formatVND(totalExpense)} />
      <Card title="Balance" value={formatVND(balance)} />
    </div>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div style={{ background: "#fff", padding: 12, borderRadius: 8 }}>
      <strong>{title}</strong>
      <div>{value}</div>
    </div>
  );
}
