"use client";

type Row = {
  id: number;
  date: string;
  description: string;
  categoryName: string;
  type: string;
  amount: number;
};

export function TransactionList({ rows }: { rows: Row[] }) {
  return (
    <table width="100%" cellPadding={8} style={{ background: "#fff", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Date</th>
          <th>Description</th>
          <th>Category</th>
          <th>Type</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>{row.date}</td>
            <td>{row.description}</td>
            <td>{row.categoryName}</td>
            <td>{row.type}</td>
            <td>{row.amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
