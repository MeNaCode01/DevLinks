"use server";

import bcrypt from "bcrypt";
import { prisma } from "@/lib/db";
import { cookies } from "next/headers";

import { redirect } from "next/navigation";
import { createSession, destroySession } from "@/lib/session";
import { getCurrentUser } from "@/lib/auth";
import { Prisma } from "@prisma/client";

function isNextRedirectError(error: unknown): boolean {
  if (!error || typeof error !== "object") {
    return false;
  }

  const digest = (error as { digest?: unknown }).digest;
  return typeof digest === "string" && digest.startsWith("NEXT_REDIRECT");
}

export async function signup(formData: FormData) {
  const email = formData.get("email") as string;
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  if (!email || !username || !password) {
    redirect("/signup?error=Missing Fields");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const user = await prisma.user.create({
      data: {
        email,
        username,
        password: hashedPassword,
      },
    });

    // Setting session cookie
    await createSession(user.id);
    redirect("/dashboard");
  } catch (error) {
    if (isNextRedirectError(error)) {
      throw error;
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        const field =
          (error.meta?.target as string[])?.[0] || "Email or Username";
        redirect(`/signup?error=${field} already exists`);
      }
    }
    redirect("/signup?error=An error occurred");
  }
}

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    redirect("/login?error=Missing Fields");
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      redirect("/login?error=Invalid Credentials");
    }

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      redirect("/login?error=Invalid Credentials");
    }

    await createSession(user.id);
    redirect("/dashboard");
  } catch (error) {
    if (isNextRedirectError(error)) {
      throw error;
    }
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      redirect("/login?error=An error occurred");
    }
    throw error;
  }
}

export async function logout() {
  await destroySession();
  redirect("/login");
}
