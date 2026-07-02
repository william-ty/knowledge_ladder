import { createHmac, timingSafeEqual } from 'crypto';
import { getAdminSecret } from './config.js';

const COOKIE_NAME = 'kl_session';
const SESSION_MAX_AGE = 7 * 24 * 60 * 60;

function sign(payload) {
  return createHmac('sha256', getAdminSecret()).update(payload).digest('hex');
}

function createToken() {
  const expires = Date.now() + SESSION_MAX_AGE * 1000;
  const payload = `admin:${expires}`;
  const signature = sign(payload);
  return `${payload}.${signature}`;
}

function verifyToken(token) {
  if (!token) return false;
  const lastDot = token.lastIndexOf('.');
  if (lastDot === -1) return false;
  const payload = token.slice(0, lastDot);
  const signature = token.slice(lastDot + 1);
  const expected = sign(payload);
  try {
    const sigBuf = Buffer.from(signature, 'hex');
    const expBuf = Buffer.from(expected, 'hex');
    if (sigBuf.length !== expBuf.length) return false;
    if (!timingSafeEqual(sigBuf, expBuf)) return false;
  } catch {
    return false;
  }
  const [, expiresStr] = payload.split(':');
  const expires = Number(expiresStr);
  return Number.isFinite(expires) && expires > Date.now();
}

export function getSessionToken(req) {
  const cookieHeader = req.headers.cookie || '';
  const cookies = Object.fromEntries(
    cookieHeader.split(';').map((c) => {
      const [k, ...v] = c.trim().split('=');
      return [k, v.join('=')];
    })
  );
  return cookies[COOKIE_NAME] || null;
}

export function isAuthenticated(req) {
  return verifyToken(getSessionToken(req));
}

export function setSessionCookie(res) {
  const token = createToken();
  const cookie = `${COOKIE_NAME}=${token}; HttpOnly; Path=/; Max-Age=${SESSION_MAX_AGE}; SameSite=Strict`;
  return cookie;
}

export function clearSessionCookie() {
  return `${COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=Strict`;
}

export function verifyPassword(password) {
  const secret = getAdminSecret();
  const input = (password || '').trim();
  if (!secret || secret === 'dev-secret-change-me') {
    return input === secret;
  }
  if (input.length !== secret.length) return false;
  return timingSafeEqual(Buffer.from(input), Buffer.from(secret));
}

export function requireAuth(req, res) {
  if (isAuthenticated(req)) return true;
  return false;
}
