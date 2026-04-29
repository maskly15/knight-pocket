import { NextResponse } from "next/server";

export function ok<T>(data: T, status = 200, code = "OK", message = "Request successful") {
  return NextResponse.json(
    {
      status: "success",
      code,
      message,
      data
    },
    { status }
  );
}

export function fail(message: string, status = 400, code = "ERROR") {
  return NextResponse.json(
    {
      status: "error",
      code,
      message,
      data: null
    },
    { status }
  );
}
