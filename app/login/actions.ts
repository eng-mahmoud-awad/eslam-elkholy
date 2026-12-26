// app/login/actions.ts
"use server";

import crypto from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { siteConfig } from "../../site.config";

function timingSafeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function verifyScryptHash(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const expectedKey = Buffer.from(keyHex, "hex");
  const derivedKey = crypto.scryptSync(password, salt, expectedKey.length);
  if (derivedKey.length !== expectedKey.length) return false;
  return crypto.timingSafeEqual(derivedKey, expectedKey);
}

export async function loginAction(_prevState: unknown, formData: FormData) {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const envUser = process.env.ADMIN_USERNAME?.trim();
  const envPassHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  const envPassLegacy = process.env.ADMIN_PASSWORD;

  if (!envUser || (!envPassHash && !envPassLegacy)) {
    return { error: siteConfig.texts.login.errorNotConfigured };
  }

  const userOk = timingSafeEqualString(username, envUser);
  const passOk = envPassHash
    ? verifyScryptHash(password, envPassHash)
    : timingSafeEqualString(password, envPassLegacy ?? "");

  if (userOk && passOk) {
    const cookieStore = await cookies();

    cookieStore.set("admin-token", "authenticated", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    redirect("/dashboard");
  }

  return { error: siteConfig.texts.login.errorInvalid };
}
