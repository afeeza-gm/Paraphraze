/**
 * Prompt builder and shared writing-style configuration for Paraphraze.
 * Kept in its own module so the prompt engineering logic is easy to read,
 * maintain, and explain in the project report.
 */

export const MAX_INPUT_LENGTH = 2000;
export const NEAR_LIMIT_THRESHOLD = 1800;

export const ALLOWED_STYLES = [
  "Simple",
  "Formal",
  "Academic",
  "Creative",
] as const;

export type WritingStyle = (typeof ALLOWED_STYLES)[number];

export interface WritingStyleOption {
  value: WritingStyle;
  label: string;
  description: string;
}

export const WRITING_STYLES: WritingStyleOption[] = [
  {
    value: "Simple",
    label: "Simple",
    description: "Clear, everyday words that are easy to read.",
  },
  {
    value: "Formal",
    label: "Formal",
    description: "Polite, professional tone for emails and reports.",
  },
  {
    value: "Academic",
    label: "Academic",
    description: "Scholarly phrasing suited for essays and research.",
  },
  {
    value: "Creative",
    label: "Creative",
    description: "Fresh, engaging wording with vivid expression.",
  },
];

const STYLE_GUIDANCE: Record<WritingStyle, string> = {
  Simple:
    "Use clear, plain, everyday language. Prefer shorter sentences and common words while keeping the exact meaning.",
  Formal:
    "Use a polished, respectful, and professional tone suitable for workplace emails, official letters, or business reports. Avoid slang and contractions.",
  Academic:
    "Use precise, objective, scholarly vocabulary and structured phrasing appropriate for research papers, assignments, and academic essays.",
  Creative:
    "Use expressive, varied, and engaging phrasing with fresh sentence structures while staying faithful to the original idea.",
};

/**
 * Checks whether an unknown value is one of the four allowed writing styles.
 */
export function isValidWritingStyle(value: unknown): value is WritingStyle {
  return (
    typeof value === "string" &&
    (ALLOWED_STYLES as readonly string[]).includes(value)
  );
}

/**
 * Builds the instruction prompt sent to the Gemini model.
 *
 * Instructs the model to:
 * 1. Act as a paraphrasing assistant
 * 2. Rewrite in the chosen style
 * 3. Provide exactly 3 distinct versions
 * 4. Preserve the original meaning
 * 5. Avoid adding new facts or removing important details
 * 6. Return ONLY a JSON array of 3 strings
 */
export function buildPrompt(text: string, style: WritingStyle): string {
  const guidance = STYLE_GUIDANCE[style];

  return [
    "You are an expert paraphrasing assistant.",
    `Rewrite the input text below in the "${style}" writing style.`,
    `Style guidance: ${guidance}`,
    "",
    "Strict rules:",
    "- Provide exactly 3 distinct paraphrased versions.",
    "- Each version must use meaningfully different wording or sentence structure from the others and from the original.",
    "- Preserve the original meaning accurately.",
    "- Do NOT add any new facts, opinions, examples, or assumptions.",
    "- Do NOT remove or omit any important details from the original text.",
    "- Return ONLY a valid JSON array containing exactly 3 strings, with no extra keys, labels, commentary, or markdown code fences.",
    "",
    "Input text to paraphrase:",
    `"""`,
    text.trim(),
    `"""`,
  ].join("\n");
}
