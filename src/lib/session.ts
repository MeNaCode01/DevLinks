import { cookies } from "next/headers";

export async function createSession(userId: string) {
  const cookieStore = await cookies();

  cookieStore.set("session", userId, {
    httpOnly: true,
    path: "/",
  });
}

export async function destroySession() {
  const cookieStore = await cookies();

  cookieStore.delete("session");
}
