"use client";

import { useState } from "react";

type Category = { id: number; name: string };

export function TransactionForm({ categories }: { categories: Category[] }) {
  const [status, setStatus] = useState("");

  async function onSubmit(formData: FormData) {
    const payload = {
      type: String(formData.get("type") ?? "expense"),
      amount: Number(formData.get("amount") ?? 0),
      description: String(formData.get("description") ?? ""),
      categoryId: Number(formData.get("categoryId") ?? 0),
      date: String(formData.get("date") ?? ""),
      note: String(formData.get("note") ?? "")
    };
    const res = await fetch("/api/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    setStatus(res.ok ? "Saved" : "Failed");
  }

  return (
    <form action={onSubmit} className="card card--accent" style={{ display: "grid", gap: 12, maxWidth: 560 }}>
      <select name="type" defaultValue="expense">
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <input name="amount" type="number" placeholder="Amount" />
      <input name="description" placeholder="Description" />
      <select name="categoryId" defaultValue="">
        <option value="" disabled>
          Select category
        </option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <input name="date" type="date" />
      <textarea name="note" placeholder="Note" />
      <div>
        <button className="button-primary" type="submit">
          Save
        </button>
      </div>
      <small>{status}</small>
    </form>
  );
}
