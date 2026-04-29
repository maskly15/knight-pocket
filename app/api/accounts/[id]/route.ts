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
    .prepare("SELECT id, owner_name, email, status, balance, created_at FROM accounts WHERE id = ?")
    .get(numericId) as
    | {
        id: number;
        owner_name: string;
        email: string;
        status: string;
        balance: number;
        created_at: number;
      }
    | undefined;

  if (!row) {
    return fail("Account not found", 404);
  }

  return NextResponse.json({
    status: "success",
    code: "ACCOUNT_FOUND",
    message: "Account fetched successfully",
    data: {
      id: row.id,
      ownerName: row.owner_name,
      email: row.email,
      status: row.status,
      balance: row.balance,
      createdAt: row.created_at
    }
  });
}
