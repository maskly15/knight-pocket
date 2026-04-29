export function CategoryPieChart({
  points
}: {
  points: Array<{ categoryName: string; total: number; percentage: number }>;
}) {
  return (
    <section style={{ background: "#fff", padding: 12, borderRadius: 8 }}>
      <h3>Expense by Category</h3>
      <ul>
        {points.map((p) => (
          <li key={p.categoryName}>
            {p.categoryName}: {p.total} ({p.percentage.toFixed(1)}%)
          </li>
        ))}
      </ul>
    </section>
  );
}
