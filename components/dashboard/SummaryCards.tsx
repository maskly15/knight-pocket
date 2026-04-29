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
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: 16
      }}
    >
      <Card title="Income" value={formatVND(totalIncome)} />
      <Card title="Expense" value={formatVND(totalExpense)} />
      <Card title="Balance" value={formatVND(balance)} />
    </div>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="card card--accent">
      <h3 style={{ marginBottom: 8 }}>{title}</h3>
      <div className="mono" style={{ fontSize: 18 }}>
        {value}
      </div>
    </div>
  );
}
