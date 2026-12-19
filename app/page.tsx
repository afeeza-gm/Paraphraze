"use client";

import { useState } from "react";
import {
  AlertCircle,
  Loader2,
  RotateCcw,
  Sparkles,
  Wand2,
} from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HowItWorks from "@/components/HowItWorks";
import ResultCard from "@/components/ResultCard";
import ResultSkeleton from "@/components/ResultSkeleton";
import StyleSelector from "@/components/StyleSelector";
import TextInput from "@/components/TextInput";
import { MAX_INPUT_LENGTH, type WritingStyle } from "@/lib/prompt";

const SAMPLE_TEXT =
  "Artificial intelligence is transforming education by helping students understand difficult concepts faster and enabling teachers to personalize classroom learning for every individual.";

interface ParaphraseApiResponse {
  versions?: unknown;
  message?: unknown;
}

export default function HomePage() {
  const [inputText, setInputText] = useState("");
  const [selectedStyle, setSelectedStyle] = useState<WritingStyle>("Simple");
  const [versions, setVersions] = useState<string[]>([]);
  const [lastStyleUsed, setLastStyleUsed] = useState<WritingStyle | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleInputChange(nextValue: string) {
    setInputText(nextValue);
    if (errorMessage) {
      setErrorMessage(null);
    }
  }

  function handleLoadSample() {
    setInputText(SAMPLE_TEXT);
    setErrorMessage(null);
  }

  function handleClear() {
    setInputText("");
    setVersions([]);
    setLastStyleUsed(null);
    setErrorMessage(null);
  }

  async function handleParaphrase() {
    const trimmed = inputText.trim();

    if (trimmed.length === 0) {
      setErrorMessage("Please enter some text before clicking Paraphrase.");
      return;
    }

    if (trimmed.length > MAX_INPUT_LENGTH) {
      setErrorMessage(
        `Your text is too long (${trimmed.length} characters). Please keep it within ${MAX_INPUT_LENGTH} characters.`
      );
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setVersions([]);

    try {
      const response = await fetch("/api/paraphrase", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: trimmed,
          style: selectedStyle,
        }),
      });

      let data: ParaphraseApiResponse | null = null;
      try {
        data = (await response.json()) as ParaphraseApiResponse;
      } catch {
        setErrorMessage(
          "We received an unexpected response from the server. Please try again."
        );
        return;
      }

      if (!response.ok) {
        const serverMessage =
          typeof data?.message === "string" && data.message.trim().length > 0
            ? data.message
            : "Unable to paraphrase right now. Please try again in a moment.";
        setErrorMessage(serverMessage);
        return;
      }

      if (
        !data ||
        !Array.isArray(data.versions) ||
        data.versions.length !== 3 ||
        data.versions.some(
          (item) => typeof item !== "string" || item.trim().length === 0
        )
      ) {
        setErrorMessage(
          "The AI returned an incomplete response. Please click Paraphrase to try again."
        );
        return;
      }

      setVersions(data.versions as string[]);
      setLastStyleUsed(selectedStyle);
    } catch {
      setErrorMessage(
        "Network error: Could not connect to the server. Please check your connection and try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-slate-100 bg-gradient-to-b from-[#EAF1FF]/70 via-white to-white">
          <div className="mx-auto max-w-4xl px-4 pb-10 pt-12 text-center sm:px-6 sm:pb-12 sm:pt-14 lg:px-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-5xl">
              Paraphraze
            </h1>
            <p className="mt-2.5 text-lg font-semibold text-[#2563EB] sm:text-xl">
              AI Paraphrasing Tool
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
              Rewrite sentences in different ways without changing their
              meaning.
            </p>
          </div>
        </section>

        {/* Main Two-Column Tool Card */}
        <section
          aria-label="Paraphrasing Workspace"
          className="mx-auto max-w-6xl px-4 pb-14 pt-6 sm:px-6 sm:pb-16 lg:px-8"
        >
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg shadow-[#0B1F3A]/5">
            <div className="grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              {/* Left Panel: Input & Controls */}
              <div className="flex flex-col gap-6 p-5 sm:p-7">
                <TextInput
                  value={inputText}
                  onChange={handleInputChange}
                  onLoadSample={handleLoadSample}
                  disabled={isLoading}
                  hasError={Boolean(errorMessage)}
                />

                <StyleSelector
                  selectedStyle={selectedStyle}
                  onSelect={setSelectedStyle}
                  disabled={isLoading}
                />

                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleParaphrase}
                    disabled={isLoading}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#132f57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
                  >
                    {isLoading ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        Paraphrasing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        Paraphrase
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleClear}
                    disabled={
                      isLoading ||
                      (inputText.length === 0 &&
                        versions.length === 0 &&
                        !errorMessage)
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#334155] transition-colors duration-150 hover:border-slate-400 hover:bg-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Clear
                  </button>
                </div>
              </div>

              {/* Right Panel: Results */}
              <div className="flex flex-col bg-[#F5F7FA]/45 p-5 sm:p-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-[#0B1F3A]">
                    Paraphrased Versions
                  </h2>
                  {versions.length === 3 && lastStyleUsed && !isLoading && (
                    <span className="rounded-full border border-[#2563EB]/20 bg-[#EAF1FF] px-2.5 py-0.5 text-xs font-medium text-[#2563EB]">
                      Style: {lastStyleUsed}
                    </span>
                  )}
                </div>

                {/* Error Banner */}
                {errorMessage && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="mb-4 flex items-start gap-3 rounded-xl border border-[#DC2626]/30 bg-[#DC2626]/5 p-4 text-sm text-[#DC2626]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <p className="leading-relaxed">{errorMessage}</p>
                  </div>
                )}

                {/* Results Content */}
                <div className="flex-1">
                  {isLoading ? (
                    <ResultSkeleton />
                  ) : versions.length === 3 ? (
                    <div className="space-y-4" aria-live="polite">
                      {versions.map((version, index) => (
                        <ResultCard
                          key={`${index}-${version.slice(0, 16)}`}
                          versionNumber={index + 1}
                          text={version}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
                      <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF1FF] text-[#2563EB]">
                        <Wand2 className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-semibold text-[#0B1F3A]">
                        Your rewritten versions will appear here
                      </h3>
                      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-500">
                        Enter a sentence on the left, pick a writing style, and
                        click{" "}
                        <span className="font-semibold text-[#0B1F3A]">
                          Paraphrase
                        </span>{" "}
                        to generate 3 distinct options.
                      </p>
                    </div>
                  )}
                </div>

                {/* Disclaimer under results */}
                <p className="mt-5 text-xs leading-relaxed text-slate-500">
                  AI can sometimes change the meaning. Please read each version
                  before using it.
                </p>
              </div>
            </div>
          </div>
        </section>

        <HowItWorks />
      </main>

      <Footer />
    </div>
  );
}
