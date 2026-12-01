import { NextRequest, NextResponse } from "next/server";
import { authenticate, isResponse } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const STATUSES = ["WANT_TO_PLAY", "PLAYING", "COMPLETED", "DROPPED"] as const;
type Context = { params: Promise<{ gameId: string }> };

export async function PATCH(request: NextRequest, context: Context) {
  const auth = authenticate(request); if (isResponse(auth)) return auth;
  const { gameId: rawId } = await context.params;
  const gameId = Number(rawId);
  const { status } = await request.json().catch(() => ({}));
  if (!Number.isSafeInteger(gameId) || gameId <= 0) return NextResponse.json({ message: "A valid gameId is required." }, { status: 400 });
  if (typeof status !== "string" || !STATUSES.includes(status as typeof STATUSES[number])) return NextResponse.json({ message: "A valid status is required.", allowedStatuses: STATUSES }, { status: 400 });
  try {
    const libraryEntry = await prisma.userGame.update({ where: { userId_gameId: { userId: auth.id, gameId } }, data: { status: status as typeof STATUSES[number] }, include: { game: true } });
    return NextResponse.json({ message: "Game status updated successfully.", libraryEntry });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2025") return NextResponse.json({ message: "Game not found in your library." }, { status: 404 });
    console.error("Failed to update library entry:", error); return NextResponse.json({ message: "Failed to update game status." }, { status: 500 });
  }
}
