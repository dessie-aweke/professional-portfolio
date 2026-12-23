import { GraduationCap, Award, BookOpen } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="bg-[#0b1120] px-6 py-20">
      <div className="mx-auto max-w-6xl">

        <div className="mb-12 text-center">
          <p className="mb-3 font-semibold text-blue-400">
            ACADEMIC BACKGROUND
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Education
          </h2>
        </div>

        <div className="mx-auto max-w-3xl rounded-xl border border-gray-800 bg-[#111827] p-8">

          <div className="mb-6 flex items-start gap-4">
            <div className="rounded-lg bg-blue-500/10 p-3">
              <GraduationCap size={30} className="text-blue-400" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                Bachelor of Science in Computer Science
              </h3>

              <p className="mt-2 text-blue-400">
                Debre Markos University
              </p>

              <p className="mt-2 text-sm text-gray-400">
                Ethiopia
              </p>
            </div>
          </div>

          <div className="grid gap-4 border-t border-gray-800 pt-6 sm:grid-cols-2">

            <div className="flex items-center gap-3">
              <Award className="text-blue-400" size={22} />

              <div>
                <p className="text-sm text-gray-400">CGPA</p>
                <p className="font-semibold text-white">3.68</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <BookOpen className="text-blue-400" size={22} />

              <div>
                <p className="text-sm text-gray-400">Exit Exam Result</p>
                <p className="font-semibold text-white">82%</p>
              </div>
            </div>

          </div>

          <div className="mt-6 border-t border-gray-800 pt-6">
            <h4 className="mb-2 font-semibold text-white">
              Final Year Project
            </h4>

            <p className="text-sm leading-6 text-gray-400">
              Web-Based Class Scheduling System developed using HTML,
              CSS, JavaScript, PHP and MySQL to organize academic
              timetables and help reduce scheduling conflicts.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}