export function CategoryPieChart({
  points
}: {
  points: Array<{ categoryName: string; total: number; percentage: number }>;
}) {
  return (
    <section className="card">
      <h3>Expense by Category</h3>
      <ul style={{ margin: "12px 0 0", paddingLeft: 18 }}>
        {points.map((p) => (
          <li key={p.categoryName} style={{ marginBottom: 6 }}>
            {p.categoryName}: {p.total} ({p.percentage.toFixed(1)}%)
          </li>
        ))}
      </ul>
    </section>
  );
}
