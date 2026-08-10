import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const COOKIE_NAME = "qr_admin_session";

export interface AdminJWTPayload {
  username: string;
  iat?: number;
  exp?: number;
}

/**
 * Call this at the top of any admin-only Route Handler.
 * Returns the decoded payload if the session is valid, otherwise returns null.
 */
export async function verifyAdminSession(): Promise<AdminJWTPayload | null> {
  const secret = process.env.JWT_SECRET;
  if (!secret) return null;

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;

    const payload = jwt.verify(token, secret) as AdminJWTPayload;
    return payload;
  } catch {
    return null;
  }
}

export { COOKIE_NAME };
