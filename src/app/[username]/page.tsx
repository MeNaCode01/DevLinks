import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    username: string;
  }>;
};

export default async function ProfilePage({ params }: Props) {
  const { username } = await params;

  const user = await prisma.user.findUnique({
    where: { username },
    include: {
      links: true,
      projects: true,
    },
  });

  if (!user) {
    notFound();
  }

  const displayName = user.name?.trim() ? user.name : user.username;

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="mx-auto w-full max-w-xl panel-dark space-y-8 p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">{displayName}</h1>

          {user.bio && <p className="mt-3 text-white/70">{user.bio}</p>}
        </div>

        {user.links.length > 0 ? (
          <div className="space-y-3">
            {user.links.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="block w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-center text-white transition hover:border-emerald-400/50 hover:bg-black/35 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
              >
                {link.title}
              </a>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-white/10 bg-black/20 px-4 py-6 text-center text-sm text-white/60">
            No links added yet.
          </p>
        )}
        <div className="space-y-3">
          <h2 className="text-center text-lg font-semibold text-white">
            Projects
          </h2>

          {user.projects.length > 0 ? (
            user.projects.map((project) => (
              <div
                key={project.id}
                className="space-y-2 rounded-xl border border-white/10 bg-black/20 p-4 text-center"
              >
                <p className="font-medium text-white">{project.title}</p>

                {project.description && (
                  <p className="text-sm text-white/70">{project.description}</p>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-sm text-emerald-300 underline decoration-emerald-400/40 underline-offset-4"
                  >
                    View Repo
                  </a>
                )}
              </div>
            ))
          ) : (
            <p className="rounded-xl border border-white/10 bg-black/20 px-4 py-6 text-center text-sm text-white/60">
              No projects added yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
