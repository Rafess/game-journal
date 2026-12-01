import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try { return NextResponse.json(await prisma.game.findMany({ orderBy: { title: "asc" } })); }
  catch (error) { console.error("Error fetching games:", error); return NextResponse.json({ message: "Failed to fetch games." }, { status: 500 }); }
}
