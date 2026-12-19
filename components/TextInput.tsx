"use client";

import { FileText } from "lucide-react";
import { MAX_INPUT_LENGTH, NEAR_LIMIT_THRESHOLD } from "@/lib/prompt";

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  onLoadSample: () => void;
  disabled?: boolean;
  hasError?: boolean;
}

/**
 * Counts words cleanly across spaces, tabs, and newlines.
 */
function countWords(text: string): number {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}

/**
 * Text input panel with a Sample Text button, accessible textarea,
 * and live word/character counters with near-limit warning highlighting.
 */
export default function TextInput({
  value,
  onChange,
  onLoadSample,
  disabled = false,
  hasError = false,
}: TextInputProps) {
  const charCount = value.length;
  const wordCount = countWords(value);
  const isNearOrAtLimit = charCount >= NEAR_LIMIT_THRESHOLD;
  const isOverLimit = charCount > MAX_INPUT_LENGTH;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor="source-text"
          className="text-sm font-semibold text-[#0B1F3A]"
        >
          Your Text
        </label>

        <button
          type="button"
          onClick={onLoadSample}
          disabled={disabled}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#2563EB]/25 bg-[#EAF1FF] px-3 py-1.5 text-xs font-medium text-[#0B1F3A] transition-colors duration-150 hover:border-[#2563EB]/50 hover:bg-[#dce7ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FileText className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
          Sample Text
        </button>
      </div>

      <textarea
        id="source-text"
        name="source-text"
        rows={7}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        placeholder="Type or paste the sentence or paragraph you want to rewrite..."
        aria-invalid={hasError || isOverLimit}
        aria-describedby="input-counters"
        className={`w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm leading-relaxed text-[#334155] placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-[#F5F7FA] disabled:text-slate-500 sm:text-base ${
          hasError || isOverLimit
            ? "border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20"
            : "border-slate-300 focus:border-[#2563EB] focus:ring-[#2563EB]/20"
        }`}
      />

      <div
        id="input-counters"
        className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
      >
        <span className="text-slate-500">
          {wordCount} {wordCount === 1 ? "word" : "words"}
        </span>

        <span
          className={`font-medium transition-colors duration-150 ${
            isNearOrAtLimit ? "text-[#DC2626]" : "text-slate-500"
          }`}
          aria-live="polite"
        >
          {charCount} / {MAX_INPUT_LENGTH} characters
          {isOverLimit && " (limit exceeded)"}
        </span>
      </div>
    </div>
  );
}
