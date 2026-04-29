import { TransactionList } from "@/components/transactions/TransactionList";
import { db } from "@/lib/db/index";

type SearchParams = {
  type?: string;
  page?: string;
  pageSize?: string;
};

export default async function TransactionsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const type = params.type === "income" || params.type === "expense" ? params.type : undefined;
  const page = Math.max(1, Number(params.page ?? "1") || 1);
  const parsedSize = Number(params.pageSize ?? "50") || 50;
  const pageSize = [20, 50, 100].includes(parsedSize) ? parsedSize : 50;
  const offset = (page - 1) * pageSize;

  const total = type
    ? (db
        .prepare("SELECT COUNT(*) as count FROM transactions WHERE type = ?")
        .get(type) as { count: number }).count
    : (db.prepare("SELECT COUNT(*) as count FROM transactions").get() as { count: number }).count;

  const rows = type
    ? db
        .prepare(
          "SELECT t.id, t.date, t.description, t.type, t.amount, c.name as categoryName FROM transactions t LEFT JOIN categories c ON c.id=t.category_id WHERE t.type = ? ORDER BY t.date DESC, t.id DESC LIMIT ? OFFSET ?"
        )
        .all(type, pageSize, offset)
    : db
        .prepare(
          "SELECT t.id, t.date, t.description, t.type, t.amount, c.name as categoryName FROM transactions t LEFT JOIN categories c ON c.id=t.category_id ORDER BY t.date DESC, t.id DESC LIMIT ? OFFSET ?"
        )
        .all(pageSize, offset);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const base = new URLSearchParams();
  if (type) base.set("type", type);
  base.set("pageSize", String(pageSize));

  function makePageHref(nextPage: number) {
    const qp = new URLSearchParams(base);
    qp.set("page", String(nextPage));
    return `/transactions?${qp.toString()}`;
  }

  function makeTypeHref(nextType?: string) {
    const qp = new URLSearchParams();
    if (nextType) qp.set("type", nextType);
    qp.set("page", "1");
    qp.set("pageSize", String(pageSize));
    return `/transactions?${qp.toString()}`;
  }

  function makePageSizeHref(nextSize: number) {
    const qp = new URLSearchParams();
    if (type) qp.set("type", type);
    qp.set("page", "1");
    qp.set("pageSize", String(nextSize));
    return `/transactions?${qp.toString()}`;
  }

  return (
    <div className="page">
      <h1>Transactions</h1>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <a className="button-ghost" href={makeTypeHref()}>
          All
        </a>
        <a className="button-ghost" href={makeTypeHref("income")}>
          Income
        </a>
        <a className="button-ghost" href={makeTypeHref("expense")}>
          Expense
        </a>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <span className="mono">Page size:</span>
        {[20, 50, 100].map((size) => (
          <a key={size} className="button-ghost" href={makePageSizeHref(size)}>
            {size}
          </a>
        ))}
      </div>
      <a className="button-ghost" href="/api/export">
        Export CSV
      </a>
      <TransactionList rows={rows as never} />
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <a className="button-ghost" href={makePageHref(Math.max(1, page - 1))}>
          Prev
        </a>
        <span className="mono">
          Page {page} / {totalPages} ({total} rows)
        </span>
        <a className="button-ghost" href={makePageHref(Math.min(totalPages, page + 1))}>
          Next
        </a>
      </div>
    </div>
  );
}
