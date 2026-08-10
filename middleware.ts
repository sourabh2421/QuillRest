import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "qr_admin_session";

// Edge-compatible JWT verification using Web Crypto API
async function verifyJWTEdge(token: string, secret: string): Promise<boolean> {
  if (!secret) return false;
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return false;

    const [headerB64, payloadB64, signatureB64] = parts;

    // Decode payload to check expiration
    const base64Payload = payloadB64.replace(/-/g, "+").replace(/_/g, "/");
    const payloadJson = atob(base64Payload);
    const payload = JSON.parse(payloadJson);

    if (payload.exp && Date.now() >= payload.exp * 1000) {
      return false;
    }

    // Verify HMAC-SHA256 signature using native Web Crypto API
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    const data = encoder.encode(`${headerB64}.${payloadB64}`);
    const base64Sig = signatureB64.replace(/-/g, "+").replace(/_/g, "/");
    const sigStr = atob(base64Sig);
    const sigBytes = new Uint8Array(sigStr.length);
    for (let i = 0; i < sigStr.length; i++) {
      sigBytes[i] = sigStr.charCodeAt(i);
    }

    const isValid = await crypto.subtle.verify("HMAC", key, sigBytes, data);
    return isValid;
  } catch {
    return false;
  }
}

// Paths that don't require auth (the login page itself)
const PUBLIC_ADMIN_PATHS = ["/admin/login"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only run on /admin/* routes
  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // Allow the login page through without a session
  if (PUBLIC_ADMIN_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    return NextResponse.next();
  }

  // Check for a valid session cookie
  const token = req.cookies.get(COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  const isValid = await verifyJWTEdge(token, process.env.JWT_SECRET || "");

  if (!isValid) {
    // Invalid or expired token
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
