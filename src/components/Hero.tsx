
import Image from "next/image";
import Link from "next/link";
import {
  GitBranch,
  Briefcase,
  Mail,
  ArrowUpRight,
  Download,
  Eye,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-2">

        {/* Introduction */}
        <div className="order-2 space-y-7 md:order-1">

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            Software Development & Quality Engineering
          </div>

          <div className="space-y-3">
            <p className="text-lg font-medium text-gray-400">
              Hello, I&apos;m
            </p>

            <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
              Dessie
              <span className="text-blue-500"> Aweke.</span>
            </h1>

            <h2 className="text-2xl font-semibold text-gray-300 md:text-3xl">
              Software Developer & QA Engineer
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-gray-400">
            Computer Science graduate passionate about building
            reliable software applications and ensuring quality
            through modern testing practices. Experienced in
            enterprise applications, financial technology systems,
            and software quality engineering.
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-4">

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              View Projects
              <ArrowUpRight size={18} />
            </a>

            {/* Read CV inside portfolio */}
            <Link
              href="/cv"
              className="inline-flex items-center gap-2 rounded-lg border border-blue-500 px-6 py-3 font-medium text-blue-400 transition hover:bg-blue-500 hover:text-white"
            >
              View CV
              <Eye size={18} />
            </Link>

            {/* Download CV */}
            <a
              href="/cv.pdf"
              download="Dessie_Aweke_CV.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-600 px-6 py-3 font-medium text-white transition hover:border-blue-500 hover:text-blue-400"
            >
              Download CV
              <Download size={18} />
            </a>

          </div>

          {/* Social links */}
          <div className="flex items-center gap-5 pt-3">

            <a
              href="https://github.com/dessie-aweke"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-400 transition hover:text-white"
            >
              <GitBranch size={24} />
            </a>

            <a
              href="https://linkedin.com/in/dessie-aweke"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 transition hover:text-blue-400"
            >
              <Briefcase size={24} />
            </a>

            <a
              href="mailto:awekedessie250@gmail.com"
              aria-label="Email"
              className="text-gray-400 transition hover:text-blue-400"
            >
              <Mail size={24} />
            </a>

          </div>
        </div>

        {/* Updated Profile Image */}
        <div className="order-1 flex justify-center md:order-2">

          <div className="relative h-[360px] w-[290px] overflow-hidden rounded-3xl border border-white/10 bg-gray-900 shadow-2xl shadow-blue-950/30 md:h-[500px] md:w-[400px]">

            <Image
              src="/images/profile.jpg"
              alt="Dessie Aweke - Software Developer and QA Engineer"
              fill
              priority
              sizes="(max-width: 768px) 290px, 400px"
              className="object-cover object-center transition duration-500 hover:scale-105"
            />

          </div>

        </div>

      </div>
    </section>
  );
}
