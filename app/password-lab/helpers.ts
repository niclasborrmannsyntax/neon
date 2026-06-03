import { createHash, randomBytes } from "node:crypto";

export function getPassword(formData: FormData) {
  const rawValue = formData.get("password");

  if (typeof rawValue !== "string") {
    return null;
  }

  const password = rawValue.trim();
  if (password.length < 8) {
    return null;
  }

  return password;
}

export function getVerifyInput(formData: FormData) {
  const rawValue = formData.get("verifyPassword");

  if (typeof rawValue !== "string") {
    return null;
  }

  const password = rawValue.trim();
  if (password.length === 0) {
    return null;
  }

  return password;
}

export function sha256(input: string) {
  return createHash("sha256").update(input).digest("hex");
}

export function storeValue(value: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = sha256(`${value}:${salt}`);

  return `${salt}:${hash}`;
}

export function verifyValue(inputValue: string, stored: string) {
  const [salt, hash] = stored.split(":");

  if (!salt || !hash) {
    return false;
  }

  const inputHash = sha256(`${inputValue}:${salt}`);
  return inputHash === hash;
}
