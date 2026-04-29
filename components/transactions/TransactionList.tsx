"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Row = {
  id: number;
  date: string;
  description: string;
  categoryName: string;
  type: string;
  amount: number;
};

export function TransactionList({ rows }: { rows: Row[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<number | null>(null);

  async function onDelete(id: number) {
    setBusyId(id);
    const res = await fetch(`/api/transactions/${id}`, { method: "DELETE" });
    setBusyId(null);
    if (res.ok) router.refresh();
  }

  async function onEdit(row: Row) {
    const amountRaw = prompt("Amount", String(row.amount));
    if (amountRaw === null) return;
    const description = prompt("Description", row.description);
    if (description === null) return;
    const amount = Number(amountRaw);
    if (!Number.isFinite(amount) || amount <= 0) return;
    setBusyId(row.id);
    const res = await fetch(`/api/transactions/${row.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount,
        description
      })
    });
    setBusyId(null);
    if (res.ok) router.refresh();
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Category</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td className="mono">{row.date}</td>
              <td>{row.description}</td>
              <td>{row.categoryName}</td>
              <td>{row.type}</td>
              <td className="mono">{row.amount}</td>
              <td>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="button-ghost" disabled={busyId === row.id} onClick={() => onEdit(row)}>
                    Edit
                  </button>
                  <button className="button-ghost" disabled={busyId === row.id} onClick={() => onDelete(row.id)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
