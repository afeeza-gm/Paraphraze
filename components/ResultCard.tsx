"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface ResultCardProps {
  versionNumber: number;
  text: string;
}

/**
 * Displays a single paraphrased version with a one-click Copy button
 * that confirms with "Copied!" in success green for 2 seconds.
 */
export default function ResultCard({ versionNumber, text }: ResultCardProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback for non-HTTPS local preview environments
        const tempInput = document.createElement("textarea");
        tempInput.value = text;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      setCopied(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Silently ignore clipboard rejection without crashing the UI
      setCopied(false);
    }
  }

  return (
    <article className="rounded-xl border border-[#2563EB]/15 bg-[#EAF1FF]/55 p-4 shadow-sm transition-all duration-150 hover:border-[#2563EB]/30 hover:bg-[#EAF1FF]/80">
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <span className="inline-flex items-center rounded-md bg-[#0B1F3A] px-2.5 py-1 text-xs font-semibold tracking-wide text-white">
          Version {versionNumber}
        </span>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={
            copied
              ? `Version ${versionNumber} copied to clipboard`
              : `Copy version ${versionNumber}`
          }
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${
            copied
              ? "border-[#16A34A]/40 bg-[#16A34A]/10 text-[#16A34A] focus-visible:ring-[#16A34A]"
              : "border-slate-300 bg-white text-[#0B1F3A] hover:border-[#2563EB]/50 hover:text-[#2563EB] focus-visible:ring-[#2563EB]"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>

      <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#334155] sm:text-base">
        {text}
      </p>
    </article>
  );
}
