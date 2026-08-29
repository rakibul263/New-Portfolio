import { SignJWT, jwtVerify } from "jose";

function getSecretKey(): Uint8Array {
  const secret =
    process.env.JWT_SECRET ||
    process.env.ADMIN_JWT_SECRET ||
    "portfolio-super-secret-jwt-key-2026-rakibul-shuvo-e9b4d8a1c7";
  return new TextEncoder().encode(secret);
}

export interface AdminTokenPayload {
  userId: string;
  username: string;
  role: "admin" | "editor";
  [key: string]: any;
}

/**
 * Generate a signed JWT token with standard HS256 algorithm and 7 days expiry
 */
export async function signAdminToken(payload: AdminTokenPayload): Promise<string> {
  const secretKey = getSecretKey();
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secretKey);
}

/**
 * Verify and decode an incoming JWT token
 */
export async function verifyAdminToken(token: string): Promise<AdminTokenPayload | null> {
  try {
    const secretKey = getSecretKey();
    const { payload } = await jwtVerify(token, secretKey);
    return {
      userId: (payload.userId as string) || (payload.sub as string) || "",
      username: (payload.username as string) || "",
      role: (payload.role as "admin" | "editor") || "admin",
    };
  } catch (error) {
    return null;
  }
}
