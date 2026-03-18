"use server";

import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateProfile(formData: FormData) {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const bio = formData.get("bio") as string;
  const name = formData.get("name") as string;
  const username = formData.get("username") as string;

  if (!username) {
    throw new Error("Username Mandatory");
  }

  await prisma.user.update({
    where: {
      id: user.id,
    },
    data: {
      bio,
      name,
      username,
    },
  });

  revalidatePath("/dashboard");
}
