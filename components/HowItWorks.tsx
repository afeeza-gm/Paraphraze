import { FilePenLine, SlidersHorizontal, Sparkles } from "lucide-react";

const STEPS = [
  {
    number: "1",
    title: "Enter text",
    description:
      "Type or paste a sentence or paragraph, or click Sample Text to try it right away.",
    icon: FilePenLine,
  },
  {
    number: "2",
    title: "Choose a style",
    description:
      "Pick Simple, Formal, Academic, or Creative to match the tone you need.",
    icon: SlidersHorizontal,
  },
  {
    number: "3",
    title: "Get new versions",
    description:
      "Click Paraphrase to receive 3 distinct rewritten versions ready to copy.",
    icon: Sparkles,
  },
];

/**
 * Concise 3-step explanation section showing how to use Paraphraze.
 */
export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="border-t border-slate-200 bg-[#F5F7FA] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2
            id="how-it-works-heading"
            className="text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl"
          >
            How it works
          </h2>
          <p className="mt-2 text-sm text-[#334155] sm:text-base">
            Rewrite your text in three quick steps.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.number}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF1FF] text-[#2563EB]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0B1F3A] text-xs font-bold text-white">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-[#0B1F3A]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
