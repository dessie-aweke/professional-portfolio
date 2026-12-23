
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-[#0f172a] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 text-center">

          <p className="mb-3 font-semibold uppercase tracking-widest text-blue-500">
            My Work
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Featured <span className="text-blue-500">Projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            A selection of my software development and quality
            engineering projects.
          </p>

        </div>

        {/* Project cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

      </div>
    </section>
  );
}
