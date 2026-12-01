import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createAccessToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const { email, password } = await request.json().catch(() => ({}));
  if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) return NextResponse.json({ message: "Email and password are required." }, { status: 400 });
  if (Buffer.byteLength(password, "utf8") > 72) return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
  if (!process.env.JWT_SECRET) return NextResponse.json({ message: "Authentication is not configured." }, { status: 500 });
  try {
    const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
    const safeUser = { id: user.id, username: user.username, email: user.email, createdAt: user.createdAt };
    return NextResponse.json({ message: "Login successful.", user: safeUser, token: createAccessToken(user) });
  } catch (error) {
    console.error("User login failed:", error);
    return NextResponse.json({ message: "Failed to log in." }, { status: 500 });
  }
}
