import { NextResponse } from "next/server";

export function databaseUnavailable() {
  return NextResponse.json({ message: "This feature is temporarily unavailable while the database is not configured." }, { status: 503 });
}

