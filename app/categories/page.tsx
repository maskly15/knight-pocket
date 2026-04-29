import { db } from "@/lib/db/index";
import { CategoryManager } from "@/components/categories/CategoryManager";

export default function CategoriesPage() {
  const categories = db.prepare("SELECT id, name, type, color FROM categories ORDER BY id DESC").all() as Array<{
    id: number;
    name: string;
    type: string;
    color: string;
  }>;

  return (
    <div className="page">
      <h1>Categories</h1>
      <CategoryManager categories={categories} />
    </div>
  );
}
