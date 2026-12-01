import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createAccessToken } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const { username, email, password } = await request.json().catch(() => ({}));
  if (typeof username !== "string" || typeof email !== "string" || typeof password !== "string") return NextResponse.json({ message: "Username, email, and password are required." }, { status: 400 });
  const normalizedUsername = username.trim().toLowerCase();
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedUsername.length < 3 || normalizedUsername.length > 30 || !/^[a-z0-9_.-]+$/.test(normalizedUsername)) return NextResponse.json({ message: "Username must contain 3-30 characters and use only letters, numbers, dots, hyphens, or underscores." }, { status: 400 });
  if (normalizedEmail.length > 191 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) return NextResponse.json({ message: "A valid email address is required." }, { status: 400 });
  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) return NextResponse.json({ message: "Password must contain at least 8 characters and no more than 72 bytes." }, { status: 400 });
  if (!process.env.JWT_SECRET) return NextResponse.json({ message: "Authentication is not configured." }, { status: 500 });
  try {
    const exists = await prisma.user.findFirst({ where: { OR: [{ email: normalizedEmail }, { username: normalizedUsername }] } });
    if (exists) return NextResponse.json({ message: "Username or email is already in use." }, { status: 409 });
    const user = await prisma.user.create({ data: { username: normalizedUsername, email: normalizedEmail, passwordHash: await bcrypt.hash(password, 12) }, select: { id: true, username: true, email: true, createdAt: true } });
    return NextResponse.json({ message: "User registered successfully.", user, token: createAccessToken(user) }, { status: 201 });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") return NextResponse.json({ message: "Username or email is already in use." }, { status: 409 });
    console.error("User registration failed:", error);
    return NextResponse.json({ message: "Failed to register user." }, { status: 500 });
  }
}
