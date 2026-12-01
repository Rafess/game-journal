import { NextRequest, NextResponse } from "next/server";
import { authenticate, isResponse } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const auth = authenticate(request);
  if (isResponse(auth)) return auth;
  try {
    const user = await prisma.user.findUnique({ where: { id: auth.id }, select: { id: true, username: true, email: true, createdAt: true } });
    if (!user) return NextResponse.json({ message: "User not found." }, { status: 404 });
    return NextResponse.json({ user });
  } catch (error) {
    console.error("Failed to fetch authenticated user:", error);
    return NextResponse.json({ message: "Failed to retrieve user profile." }, { status: 500 });
  }
}
