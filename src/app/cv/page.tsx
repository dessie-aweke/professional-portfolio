import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dessie Aweke - CV",
  description: "Dessie Aweke's curriculum vitae",
};

export default function CVPage() {
  return (
    <main className="min-h-screen bg-[#0b1120] px-4 py-6 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Dessie Aweke - CV</h1>
          <Link
            href="/"
            className="rounded-lg border border-gray-600 px-4 py-2 text-sm font-medium transition hover:border-blue-500 hover:text-blue-400"
          >
            Back to portfolio
          </Link>
        </div>
        <iframe
          src="/cv.pdf"
          title="Dessie Aweke CV"
          className="h-[calc(100vh-104px)] w-full rounded-lg border border-white/10 bg-white"
        />
      </div>
    </main>
  );
}
