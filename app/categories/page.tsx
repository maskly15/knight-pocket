import { db } from "@/lib/db/index";

export default function CategoriesPage() {
  const categories = db.prepare("SELECT id, name, type, color FROM categories ORDER BY id DESC").all() as Array<{
    id: number;
    name: string;
    type: string;
    color: string;
  }>;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <h1>Categories</h1>
      <table width="100%" cellPadding={8}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Color</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.type}</td>
              <td>{c.color}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
