import { NextRequest, NextResponse } from "next/server";
import { searchRawgGames } from "@/lib/rawg";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query");
  if (!query || query.trim().length < 2) return NextResponse.json({ message: "Query must contain at least 2 characters." }, { status: 400 });
  const key = process.env.RAWG_API_KEY;
  if (!key) return NextResponse.json({ message: "Game catalog integration is not configured." }, { status: 500 });
  try { return NextResponse.json(await searchRawgGames(query.trim(), key)); }
  catch (error) { console.error("RAWG search failed:", error); return NextResponse.json({ message: "The external game catalog is currently unavailable." }, { status: 502 }); }
}
