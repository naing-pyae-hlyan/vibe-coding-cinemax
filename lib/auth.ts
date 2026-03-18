import { createHash, timingSafeEqual } from "crypto";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const ADMIN_COOKIE_NAME = "cinemax_admin";

function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return timingSafeEqual(leftBuffer, rightBuffer);
}

function getAdminFingerprint() {
  const username = process.env.ADMIN_USERNAME ?? "admin";
  const password = process.env.ADMIN_PASSWORD ?? "changeme";
  const secret = process.env.ADMIN_SECRET ?? "cinemax-local-secret";

  return digest(`${username}:${password}:${secret}`);
}

export function getAdminSessionValue() {
  return getAdminFingerprint();
}

export function verifyAdminCredentials(username: string, password: string) {
  const expectedUsername = process.env.ADMIN_USERNAME ?? "admin";
  const expectedPassword = process.env.ADMIN_PASSWORD ?? "changeme";

  return username === expectedUsername && password === expectedPassword;
}

export async function setAdminSession() {
  const store = await cookies();
  store.set({
    name: ADMIN_COOKIE_NAME,
    value: getAdminFingerprint(),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/"
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE_NAME);
}

export async function isAdminAuthenticated() {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;

  return isAdminSessionValueValid(token);
}

export async function requireAdminSession() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }
}

export function isAdminSessionValueValid(token?: string) {
  if (!token) {
    return false;
  }

  return safeEqual(token, getAdminFingerprint());
}
