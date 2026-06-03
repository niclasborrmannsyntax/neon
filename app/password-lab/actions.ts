"use server";

import { createHash, randomBytes } from "node:crypto";
import { hash as argon2Hash, verify as argon2Verify } from "@node-rs/argon2";
import { type HashDemoState } from "@/app/password-lab/state";
import {
  getPassword,
  getVerifyInput,
  storeValue,
  verifyValue,
} from "@/app/password-lab/helpers";

export async function runCustomHashDemo(
  prevState: HashDemoState,
  formData: FormData,
): Promise<HashDemoState> {
  const intent = formData.get("intent");

  if (intent === "verify") {
    if (!prevState.output || !prevState.salt) {
      return {
        ...prevState,
        verifyResult: "Run hash first before using verify.",
        error: "",
      };
    }

    const verifyPassword = getVerifyInput(formData);
    if (!verifyPassword) {
      return {
        ...prevState,
        verifyResult: "Please enter a password to verify.",
        error: "",
      };
    }

    const stored = `${prevState.salt}:${prevState.output}`;
    const isMatch = verifyValue(verifyPassword, stored);

    return {
      ...prevState,
      lastVerifyInput: verifyPassword,
      verified: isMatch,
      verifyResult: isMatch
        ? "Verify result: input matches the last submitted password."
        : "Verify result: input does not match the last submitted password.",
      error: "",
    };
  }

  const password = getPassword(formData);

  if (!password) {
    return {
      ...prevState,
      explanation: "Custom hash + salt",
      error: "Please enter at least 8 characters.",
    };
  }

  const stored = storeValue(password);
  const [salt, hash] = stored.split(":");
  const verified = verifyValue(password, stored);

  return {
    method: "custom",
    explanation:
      "Custom flow: generated random salt and hashed password + salt with SHA-256 on the server.",
    inputLength: password.length,
    salt: salt ?? "",
    output: hash ?? "",
    verified,
    lastSubmittedPassword: password,
    lastVerifyInput: "",
    verifyResult: "",
    error: "",
  };
}

export async function runArgon2HashDemo(
  prevState: HashDemoState,
  formData: FormData,
): Promise<HashDemoState> {
  const intent = formData.get("intent");

  if (intent === "verify") {
    if (!prevState.output) {
      return {
        ...prevState,
        verifyResult: "Run hash first before using verify.",
        error: "",
      };
    }

    const verifyPassword = getVerifyInput(formData);
    if (!verifyPassword) {
      return {
        ...prevState,
        verifyResult: "Please enter a password to verify.",
        error: "",
      };
    }

    const isMatch = await argon2Verify(prevState.output, verifyPassword);

    return {
      ...prevState,
      lastVerifyInput: verifyPassword,
      verified: isMatch,
      verifyResult: isMatch
        ? "Verify result: input matches the last submitted password."
        : "Verify result: input does not match the last submitted password.",
      error: "",
    };
  }

  const password = getPassword(formData);

  if (!password) {
    return {
      ...prevState,
      explanation: "Argon2id",
      error: "Please enter at least 8 characters.",
    };
  }

  const encodedHash = await argon2Hash(password);
  const verified = await argon2Verify(encodedHash, password);
  const parts = encodedHash.split("$");
  const salt = parts.length > 4 ? parts[4] : "(embedded in encoded hash)";

  return {
    method: "argon2",
    explanation:
      "Argon2id flow: a dedicated password hashing algorithm with tunable memory and time cost.",
    inputLength: password.length,
    salt,
    output: encodedHash,
    verified,
    lastSubmittedPassword: password,
    lastVerifyInput: "",
    verifyResult: "",
    error: "",
  };
}
