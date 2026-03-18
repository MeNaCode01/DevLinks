"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { link } from "fs";

export async function createLink(formData: FormData) {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const title = formData.get("title") as string;
  const url = formData.get("url") as string;

  await prisma.link.create({
    data: {
      title,
      url,
      userId: user.id,
    },
  });

  revalidatePath("/dashboard");
}

export async function deleteLink(formData: FormData) {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const linkId = formData.get("linkId") as string;

  await prisma.link.delete({
    where: {
      id: linkId,
    },
  });

  revalidatePath("/dashboard");
}
