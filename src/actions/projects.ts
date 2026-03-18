"use server";

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createProject(formData: FormData) {
  const user = await getCurrentUser();

  if (!user) throw new Error("Unauthorized");

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const githubUrl = formData.get("githubUrl") as string;

  await prisma.project.create({
    data: {
      title,
      description,
      githubUrl,
      userId: user.id,
    },
  });

  revalidatePath("/dashboard");
}

export async function deleteProject(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");

  const projectId = formData.get("projectId") as string;
  await prisma.project.delete({
    where: {
      id: projectId,
    },
  });
  revalidatePath("/dashboard");
}
