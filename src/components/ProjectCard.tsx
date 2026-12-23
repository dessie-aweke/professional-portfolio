
import { GitBranch, ExternalLink, Code2 } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#111827] p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-500/50">

      {/* Project category */}
      <div className="mb-5 flex items-center justify-between">

        <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
          {project.category}
        </span>

        <Code2
          size={23}
          className="text-gray-500 transition group-hover:text-blue-400"
        />

      </div>

      {/* Project title */}
      <h3 className="mb-3 text-xl font-bold text-white">
        {project.title}
      </h3>

      {/* Description */}
      <p className="mb-6 flex-grow text-sm leading-7 text-gray-400">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="mb-6 flex flex-wrap gap-2">

        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300"
          >
            {technology}
          </span>
        ))}

      </div>

      {/* Project links */}
      <div className="flex items-center gap-5 border-t border-white/10 pt-5">

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
          >
            <GitBranch size={18} />
            GitHub
          </a>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
          >
            <ExternalLink size={18} />
            Live Demo
          </a>
        )}

        {!project.github && !project.demo && (
          <span className="text-xs text-gray-500">
            Project information
          </span>
        )}

      </div>

    </article>
  );
}
