export function ExpenseChart({ points }: { points: Array<{ label: string; income: number; expense: number }> }) {
  return (
    <section style={{ background: "#fff", padding: 12, borderRadius: 8 }}>
      <h3>Income vs Expense</h3>
      <ul>
        {points.map((p) => (
          <li key={p.label}>
            {p.label}: +{p.income} / -{p.expense}
          </li>
        ))}
      </ul>
    </section>
  );
}
