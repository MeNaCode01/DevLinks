"use client";

import { createProject, deleteProject } from "@/actions/projects";
import SubmitButton from "./SubmitButton";

type Project = {
  id: string;
  title: string;
  description: string | null;
  githubUrl: string | null;
};

type Props = {
  projects: Project[];
  className?: string;
};

function ProjectsEditor({ projects, className }: Props) {
  return (
    <div className={`panel-dark space-y-5 p-6 ${className ?? ""}`}>
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-white">Projects</h2>
        <p className="text-sm text-white/60">
          Showcase what you are building and where people can find the code.
        </p>
      </div>

      <form action={createProject} className="space-y-3">
        <input
          name="title"
          placeholder="Project title"
          className="field-dark"
        />

        <input
          name="githubUrl"
          placeholder="GitHub URL"
          className="field-dark"
        />

        <textarea
          name="description"
          placeholder="Description"
          rows={4}
          className="field-dark resize-none"
        />

        {/* <button type="submit" className="button-primary-dark">
          Add Project
        </button> */}
        <SubmitButton text="Add Project" className="w-full" />
      </form>

      {projects.length > 0 ? (
        <div className="space-y-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="space-y-2 rounded-xl border border-white/10 bg-black/20 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <strong className="text-white">{project.title}</strong>

                <form action={deleteProject}>
                  <input type="hidden" name="projectId" value={project.id} />
                  <button
                    type="submit"
                    className="cursor-pointer text-sm font-medium text-red-300 transition hover:text-red-200"
                  >
                    Delete
                  </button>
                </form>
              </div>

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
                  View Repository
                </a>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-white/10 bg-black/20 px-4 py-6 text-center text-sm text-white/60">
          No projects added yet.
        </p>
      )}
    </div>
  );
}

export default ProjectsEditor;
