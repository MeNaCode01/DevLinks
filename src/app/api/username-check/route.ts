import { prisma } from "@/lib/db";
import { useSearchParams } from "next/navigation";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get("username");

  if (!username) {
    return NextResponse.json({ available: false });
  }

  const user = await prisma.user.findUnique({
    where: {
      username,
    },
  });

  return NextResponse.json({ available: !user });
}
