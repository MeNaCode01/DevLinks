import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import ProfileForm from "@/components/ProfileForm";
import LinksEditor from "@/components/LinksEditor";
import ProjectsEditor from "@/components/ProjectsEditor";
import { prisma } from "@/lib/db";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const links = await prisma.link.findMany({
    where: { userId: user.id },
  });

  const projects = await prisma.project.findMany({
    where: {
      userId: user.id,
    },
  });

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-emerald-400">Dashboard</h1>
        <p className="mt-1 text-white/60">Welcome back, {user.username}.</p>
      </div>

      <div className="panel-dark p-6 space-y-2">
        <p className="text-sm text-white/70">
          Use the sidebar to manage your profile, links, and projects.
        </p>
        <a
          href={`/${user.username}`}
          className="inline-block text-sm text-emerald-300 underline decoration-emerald-400/40 underline-offset-4"
        >
          View your public page ↗
        </a>
      </div>
    </div>
  );
}
