/**
 * Simple Admin Authentication
 * For production, use NextAuth.js or similar solution
 */

const ADMIN_CREDENTIALS = {
  username: process.env.ADMIN_USERNAME || 'admin',
  password: process.env.ADMIN_PASSWORD || 'admin123', // Override via .env.local in production
};

export function validateAdminCredentials(username: string, password: string): boolean {
  return username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password;
}

export function generateAdminToken(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export function verifyAdminToken(token: string | null): boolean {
  if (!token) return false;
  // In production, verify against stored sessions/JWT
  return token.length > 0;
}
