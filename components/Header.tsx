import { Sparkles } from "lucide-react";

/**
 * Sticky navy navigation bar displaying the Paraphraze brand identity.
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B1F3A] text-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F3A]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight text-white">
            Paraphraze
          </span>
        </a>

        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-[#EAF1FF] sm:text-sm">
          AI Paraphrasing Tool
        </span>
      </div>
    </header>
  );
}
