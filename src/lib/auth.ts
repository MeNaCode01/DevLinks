import { cookies } from "next/headers";
import { prisma } from "@/lib/db";

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session");

  if (!session) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: {
      id: session.value,
    },
  });

  return user;
}
