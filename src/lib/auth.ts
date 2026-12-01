import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

export type AuthenticatedUser = { id: number; username: string };

export function createAccessToken(user: AuthenticatedUser) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not configured.");
  return jwt.sign({ username: user.username }, secret, {
    subject: String(user.id), expiresIn: "1h",
  });
}

export function authenticate(request: NextRequest): AuthenticatedUser | NextResponse {
  const unauthorized = (message: string) => NextResponse.json({ message }, { status: 401 });
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return unauthorized("Authentication token is required.");
  const token = authorization.slice(7).trim();
  if (!token) return unauthorized("Authentication token is required.");
  const secret = process.env.JWT_SECRET;
  if (!secret) return NextResponse.json({ message: "Authentication is not configured." }, { status: 500 });
  try {
    const payload = jwt.verify(token, secret);
    if (typeof payload === "string" || typeof payload.sub !== "string" || typeof payload.username !== "string") return unauthorized("Invalid authentication token.");
    const id = Number(payload.sub);
    if (!Number.isSafeInteger(id) || id <= 0) return unauthorized("Invalid authentication token.");
    return { id, username: payload.username };
  } catch {
    return unauthorized("Invalid or expired authentication token.");
  }
}

export function isResponse(value: AuthenticatedUser | NextResponse): value is NextResponse {
  return value instanceof NextResponse;
}
