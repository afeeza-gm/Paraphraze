"use client";

import type { ReactNode } from "react";
import { Briefcase, Feather, GraduationCap, MessageSquareText } from "lucide-react";
import { WRITING_STYLES, type WritingStyle } from "@/lib/prompt";

interface StyleSelectorProps {
  selectedStyle: WritingStyle;
  onSelect: (style: WritingStyle) => void;
  disabled?: boolean;
}

const STYLE_ICONS: Record<WritingStyle, ReactNode> = {
  Simple: <MessageSquareText className="h-4 w-4" aria-hidden="true" />,
  Formal: <Briefcase className="h-4 w-4" aria-hidden="true" />,
  Academic: <GraduationCap className="h-4 w-4" aria-hidden="true" />,
  Creative: <Feather className="h-4 w-4" aria-hidden="true" />,
};

/**
 * Accessible writing style selector rendered as four clickable cards.
 */
export default function StyleSelector({
  selectedStyle,
  onSelect,
  disabled = false,
}: StyleSelectorProps) {
  return (
    <div className="space-y-2.5">
      <p
        id="style-selector-label"
        className="text-sm font-semibold text-[#0B1F3A]"
      >
        Choose Writing Style
      </p>

      <div
        role="radiogroup"
        aria-labelledby="style-selector-label"
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
      >
        {WRITING_STYLES.map((style) => {
          const isSelected = selectedStyle === style.value;

          return (
            <button
              key={style.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onSelect(style.value)}
              className={`group flex flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60 ${
                isSelected
                  ? "border-[#2563EB] bg-[#EAF1FF] shadow-sm"
                  : "border-slate-200 bg-white hover:border-[#2563EB]/45 hover:bg-[#F5F7FA]"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm font-semibold text-[#0B1F3A]">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors duration-150 ${
                      isSelected
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#F5F7FA] text-[#0B1F3A] group-hover:bg-[#EAF1FF] group-hover:text-[#2563EB]"
                    }`}
                  >
                    {STYLE_ICONS[style.value]}
                  </span>
                  {style.label}
                </span>

                <span
                  aria-hidden="true"
                  className={`h-4 w-4 rounded-full border-2 transition-colors duration-150 ${
                    isSelected
                      ? "border-[#2563EB] bg-[#2563EB] shadow-[inset_0_0_0_3px_#EAF1FF]"
                      : "border-slate-300 bg-white"
                  }`}
                />
              </div>

              <span className="mt-1.5 text-xs leading-snug text-[#334155]">
                {style.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
