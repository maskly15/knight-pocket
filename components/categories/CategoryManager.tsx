"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Category = {
  id: number;
  name: string;
  type: string;
  color: string;
};

export function CategoryManager({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [type, setType] = useState("expense");
  const [busyId, setBusyId] = useState<number | null>(null);

  async function onCreate() {
    if (!name.trim()) return;
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim(),
        type,
        color: "#5b4a8a",
        icon: "tag"
      })
    });
    if (res.ok) {
      setName("");
      router.refresh();
    }
  }

  async function onDelete(id: number) {
    setBusyId(id);
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    setBusyId(null);
    if (res.ok) router.refresh();
  }

  async function onEdit(category: Category) {
    const nextName = prompt("Category name", category.name);
    if (nextName === null || !nextName.trim()) return;
    const nextType = prompt("Type (income|expense|both)", category.type);
    if (nextType === null) return;
    setBusyId(category.id);
    const res = await fetch(`/api/categories/${category.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: nextName.trim(),
        type: nextType,
        color: category.color,
        icon: "tag"
      })
    });
    setBusyId(null);
    if (res.ok) router.refresh();
  }

  return (
    <>
      <div className="card card--accent" style={{ display: "grid", gap: 12, maxWidth: 560 }}>
        <h3>Create Category</h3>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Category name" />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
          <option value="both">Both</option>
        </select>
        <div>
          <button className="button-primary" onClick={onCreate} type="button">
            Create
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Color</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.type}</td>
                <td className="mono">{c.color}</td>
                <td>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="button-ghost" disabled={busyId === c.id} onClick={() => onEdit(c)}>
                      Edit
                    </button>
                    <button className="button-ghost" disabled={busyId === c.id} onClick={() => onDelete(c.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
