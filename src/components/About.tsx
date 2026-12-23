
import { GraduationCap, BriefcaseBusiness, Code2 } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "BSc in Computer Science",
  },
  {
    icon: BriefcaseBusiness,
    title: "Professional Experience",
    description: "QA & Process Engineering",
  },
  {
    icon: Code2,
    title: "Technical Interest",
    description: "Software Development & Testing",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-[#0f172a] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-blue-500">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            About <span className="text-blue-500">Me</span>
          </h2>
        </div>

        <div className="grid items-start gap-12 md:grid-cols-2">

          {/* Biography */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white">
              Building Software. Ensuring Quality.
            </h3>

            <p className="leading-8 text-gray-400">
              I am a Computer Science graduate and Software Quality
              Assurance professional with experience in enterprise
              applications and financial technology systems.
            </p>

            <p className="leading-8 text-gray-400">
              My professional experience includes functional,
              regression, integration, API and performance testing.
              I work with tools such as Postman, Playwright,
              Pytest and Apache JMeter.
            </p>

            <p className="leading-8 text-gray-400">
              I am also developing my software engineering skills
              with React, Next.js and TypeScript, with an interest
              in building reliable, scalable and user-friendly
              applications.
            </p>
          </div>

          {/* Highlight cards */}
          <div className="grid gap-5">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-5 rounded-xl border border-white/10 bg-[#111827] p-6 transition hover:border-blue-500/50"
                >
                  <div className="rounded-lg bg-blue-500/10 p-4">
                    <Icon className="text-blue-400" size={28} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="mt-1 text-sm text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
