
import {
  Code2,
  Server,
  Database,
  Bug,
  Wrench,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Python", "Java", "PHP", "C++", "C#"],
  },
  {
    title: "Database Management",
    icon: Database,
    skills: ["MySQL", "PostgreSQL"],
  },
  {
    title: "Software Testing",
    icon: Bug,
    skills: [
      "Postman",
      "Playwright",
      "Pytest",
      "Apache JMeter",
      "API Testing",
      "Regression Testing",
    ],
  },
  {
    title: "Development Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "Jira", "Tuleap"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 bg-[#0b1120] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-blue-500">
            My Expertise
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Technical <span className="text-blue-500">Skills</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Technologies and tools I use in software development
            and quality engineering.
          </p>
        </div>

        {/* Skill categories */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="rounded-xl border border-white/10 bg-[#111827] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50"
              >
                <div className="mb-5 flex items-center gap-3">

                  <div className="rounded-lg bg-blue-500/10 p-3">
                    <Icon size={25} className="text-blue-400" />
                  </div>

                  <h3 className="font-semibold text-white">
                    {category.title}
                  </h3>

                </div>

                <div className="flex flex-wrap gap-2">

                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300 transition hover:border-blue-500/50 hover:text-blue-400"
                    >
                      {skill}
                    </span>
                  ))}

                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
