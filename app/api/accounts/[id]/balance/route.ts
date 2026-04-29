import { db } from "@/lib/db/index";
import { fail } from "@/lib/utils/api-response";
import { NextResponse } from "next/server";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_: Request, context: RouteContext) {
  const { id } = await context.params;
  const numericId = Number(id);
  if (Number.isNaN(numericId)) {
    return fail("Invalid account id", 400);
  }

  const row = db
    .prepare("SELECT id, balance, status FROM accounts WHERE id = ?")
    .get(numericId) as { id: number; balance: number; status: string } | undefined;

  if (!row) {
    return fail("Account not found", 404);
  }

  return NextResponse.json({
    status: "success",
    code: "ACCOUNT_BALANCE_OK",
    message: "Account balance fetched successfully",
    data: {
      id: row.id,
      balance: row.balance,
      status: row.status
    }
  });
}
