import { GitBranch, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-[#080d19] px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 md:flex-row">

        {/* Portfolio identity */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-bold text-white">
            Dessie Aweke
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Software Developer | QA & Process Engineer
          </p>
        </div>

        {/* Social links */}
        <div className="flex gap-5">
          <a
            href="https://linkedin.com/in/dessie-aweke"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-gray-400 transition hover:text-blue-400"
          >
            <span className="flex h-5 w-5 items-center justify-center text-xs font-bold">
              in
            </span>
          </a>

          <a
            href="https://github.com/dessie-aweke"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-gray-400 transition hover:text-blue-400"
          >
            <GitBranch size={20} />
          </a>

          <a
            href="mailto:awekedessie250@gmail.com"
            aria-label="Email"
            className="text-gray-400 transition hover:text-blue-400"
          >
            <Mail size={20} />
          </a>
        </div>

        {/* Back to top */}
        <a
          href="#home"
          className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
        >
          Back to top
          <ArrowUp size={16} />
        </a>

      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-gray-800 pt-6 text-center">
        <p className="text-sm text-gray-500">
          © 2026 Dessie Aweke. All rights reserved.
        </p>
      </div>
    </footer>
  );
}