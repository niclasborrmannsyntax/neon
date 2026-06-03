"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

function asNonEmptyString(value: FormDataEntryValue | null) {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export async function createEntry(formData: FormData) {
  const name = asNonEmptyString(formData.get("name"));
  const message = asNonEmptyString(formData.get("message"));

  if (!name || !message) {
    return;
  }

  await prisma.entry.create({
    data: {
      name,
      message,
    },
  });

  revalidatePath("/guestbook");
}

export async function deleteEntry(entryId: string) {
  if (!entryId) {
    return;
  }

  await prisma.entry.delete({
    where: {
      id: entryId,
    },
  });

  revalidatePath("/guestbook");
}
