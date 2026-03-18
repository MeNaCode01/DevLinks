import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import ProjectsEditor from "@/components/ProjectsEditor";

export default async function ProjectsPage() {
  const user = await getCurrentUser();

  const projects = await prisma.project.findMany({
    where: { userId: user!.id },
  });

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-white">Edit Projects</h1>

      <ProjectsEditor projects={projects} />
    </div>
  );
}
