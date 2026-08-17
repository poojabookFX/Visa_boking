import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "trip2explore-dev-secret-change-me";
export const AUTH_COOKIE = "t2e_session";

export interface SessionPayload {
  userId: string;
  name: string;
  email: string;
}

export function signSession(payload: SessionPayload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifySession(token: string): SessionPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as SessionPayload;
  } catch {
    return null;
  }
}
