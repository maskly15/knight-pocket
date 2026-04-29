export function ExpenseChart({ points }: { points: Array<{ label: string; income: number; expense: number }> }) {
  return (
    <section className="card">
      <h3>Income vs Expense</h3>
      <ul style={{ margin: "12px 0 0", paddingLeft: 18 }}>
        {points.map((p) => (
          <li key={p.label} className="mono" style={{ marginBottom: 6 }}>
            {p.label}: +{p.income} / -{p.expense}
          </li>
        ))}
      </ul>
    </section>
  );
}
