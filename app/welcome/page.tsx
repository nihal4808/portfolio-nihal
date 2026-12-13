import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WelcomePage() {
  return (
    <main className="min-h-screen bg-[#E5E8CE] text-[#263329] w-full flex flex-col items-center justify-center px-6">
      <div className="max-w-2xl text-center space-y-8 surface-card rounded-3xl p-10 md:p-14">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#CDD4B9] bg-[#E5E8CE] px-4 py-1.5 text-xs font-medium tracking-wide text-[#657264]">
          <span className="h-2 w-2 rounded-full bg-[#789575]" />
          Muhammed Nihal KP
        </span>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#263329] leading-tight">
          Engineering intelligent systems with clarity and precision.
        </h1>
        <p className="text-base text-[#657264] leading-relaxed max-w-lg mx-auto">
          Explore selected AI, computer vision, and full-stack software projects.
        </p>
        <div>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#789575] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#647F61] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#789575] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F2E5]"
          >
            Enter Portfolio
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
