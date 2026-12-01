import { NextRequest, NextResponse } from "next/server";
import { authenticate, isResponse } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const STATUSES = ["WANT_TO_PLAY", "PLAYING", "COMPLETED", "DROPPED"] as const;
type Status = typeof STATUSES[number];
const validStatus = (value: unknown): value is Status => typeof value === "string" && STATUSES.includes(value as Status);

export async function GET(request: NextRequest) {
  const auth = authenticate(request); if (isResponse(auth)) return auth;
  try { const library = await prisma.userGame.findMany({ where: { userId: auth.id }, include: { game: true }, orderBy: { updatedAt: "desc" } }); return NextResponse.json({ count: library.length, library }); }
  catch (error) { console.error("Failed to fetch user library:", error); return NextResponse.json({ message: "Failed to retrieve library." }, { status: 500 }); }
}

export async function POST(request: NextRequest) {
  const auth = authenticate(request); if (isResponse(auth)) return auth;
  const { gameId, status: requested } = await request.json().catch(() => ({}));
  if (typeof gameId !== "number" || !Number.isSafeInteger(gameId) || gameId <= 0) return NextResponse.json({ message: "gameId must be a positive integer." }, { status: 400 });
  if (requested !== undefined && !validStatus(requested)) return NextResponse.json({ message: "Invalid game status.", allowedStatuses: STATUSES }, { status: 400 });
  try {
    if (!(await prisma.game.findUnique({ where: { id: gameId }, select: { id: true } }))) return NextResponse.json({ message: "Game not found." }, { status: 404 });
    const libraryEntry = await prisma.userGame.create({ data: { userId: auth.id, gameId, status: requested ?? "WANT_TO_PLAY" }, include: { game: true } });
    return NextResponse.json({ message: "Game added to your library.", libraryEntry }, { status: 201 });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") return NextResponse.json({ message: "This game is already in your library." }, { status: 409 });
    console.error("Failed to add game to library:", error); return NextResponse.json({ message: "Failed to add game to library." }, { status: 500 });
  }
}
