type CsvRow = Record<string, string | number | null>;

export function toCsv(rows: CsvRow[]): string {
  const headers = ["ID", "Type", "Amount", "Description", "Category", "Date", "Note"];
  const body = rows.map((r) =>
    [r.ID, r.Type, r.Amount, r.Description, r.Category, r.Date, r.Note ?? ""]
      .map((value) => `"${String(value).replaceAll('"', '""')}"`)
      .join(",")
  );
  return [headers.join(","), ...body].join("\n");
}
