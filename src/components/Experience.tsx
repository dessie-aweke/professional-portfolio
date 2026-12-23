import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="bg-[#0b1120] px-6 py-24">
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold text-blue-400">
            MY CAREER JOURNEY
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Professional Experience
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            My professional journey in software quality assurance,
            application testing and technology.
          </p>
        </div>

        {/* Experience cards */}
        <div className="space-y-8">
          {experiences.map((experience) => (
            <div
              key={experience.id}
              className="rounded-xl border border-gray-800 bg-[#111827] p-6 transition hover:border-blue-500 md:p-8"
            >
              <div className="flex flex-col gap-5 md:flex-row md:justify-between">

                {/* Job information */}
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <div className="rounded-lg bg-blue-500/10 p-3">
                      <BriefcaseBusiness className="text-blue-400" size={24} />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {experience.position}
                      </h3>

                      <p className="mt-1 text-blue-400">
                        {experience.company}
                      </p>
                    </div>
                  </div>

                  <div className="mb-5 flex flex-wrap gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={16} />
                      {experience.period}
                    </span>

                    <span className="flex items-center gap-2">
                      <MapPin size={16} />
                      {experience.location}
                    </span>
                  </div>
                </div>

              </div>

              {/* Responsibilities */}
              <h4 className="mb-3 font-semibold text-white">
                Key Responsibilities
              </h4>

              <ul className="mb-6 space-y-3">
                {experience.responsibilities.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-sm leading-6 text-gray-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <h4 className="mb-3 font-semibold text-white">
                Technologies & Tools
              </h4>

              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-gray-800 px-3 py-1.5 text-xs text-gray-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}