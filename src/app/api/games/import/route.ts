import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getRawgGameById } from "@/lib/rawg";

export async function POST(request: NextRequest) {
  const { rawgId } = await request.json().catch(() => ({}));
  if (typeof rawgId !== "number" || !Number.isSafeInteger(rawgId) || rawgId <= 0) return NextResponse.json({ message: "rawgId must be a positive integer." }, { status: 400 });
  const key = process.env.RAWG_API_KEY;
  if (!key) return NextResponse.json({ message: "Game catalog integration is not configured." }, { status: 500 });
  let rawgGame;
  try { rawgGame = await getRawgGameById(rawgId, key); }
  catch (error) { console.error("RAWG game lookup failed:", error); return NextResponse.json({ message: "Failed to retrieve game details from RAWG." }, { status: 502 }); }
  if (!rawgGame) return NextResponse.json({ message: "Game not found in RAWG." }, { status: 404 });
  const gameData = { slug: rawgGame.slug, title: rawgGame.name, description: rawgGame.description_raw ?? null, coverUrl: rawgGame.background_image ?? null, releaseDate: rawgGame.released && /^\d{4}-\d{2}-\d{2}$/.test(rawgGame.released) ? new Date(`${rawgGame.released}T00:00:00.000Z`) : null };
  try {
    const game = await prisma.game.upsert({ where: { rawgId: rawgGame.id }, create: { rawgId: rawgGame.id, ...gameData, updatedAt: new Date() }, update: { ...gameData, updatedAt: new Date() } });
    return NextResponse.json({ message: "Game saved to GameJournal.", game });
  } catch (error) { console.error("Failed to save game:", error); return NextResponse.json({ message: "Failed to save game to the database." }, { status: 500 }); }
}
