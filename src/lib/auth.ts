import type { AstroCookies } from 'astro';
import bcrypt from 'bcryptjs';
import type { Session } from '../types';

const SESSION_COOKIE_NAME = 'session';
const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 天

export function createSession(userId: number, username: string): Session {
  return {
    userId,
    username,
    expiresAt: Date.now() + SESSION_DURATION,
  };
}

export function setSessionCookie(cookies: AstroCookies, session: Session) {
  cookies.set(SESSION_COOKIE_NAME, JSON.stringify(session), {
    path: '/',
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: SESSION_DURATION / 1000,
  });
}

export function getSession(cookies: AstroCookies): Session | null {
  const sessionCookie = cookies.get(SESSION_COOKIE_NAME);
  if (!sessionCookie) return null;

  try {
    const session = JSON.parse(sessionCookie.value) as Session;
    if (session.expiresAt < Date.now()) {
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export function clearSession(cookies: AstroCookies) {
  cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * 验证管理员账号和密码（从环境变量）
 */
export async function verifyAdminCredentials(
  username: string,
  password: string,
  adminUsername: string,
  adminPassword: string
): Promise<boolean> {
  // 用户名必须完全匹配
  if (username !== adminUsername) {
    return false;
  }
  // 直接比对明文密码
  return password === adminPassword;
}
