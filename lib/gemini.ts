/**
 * Google Gemini API client wrapper using the official @google/genai SDK.
 *
 * This module runs strictly on the server (imported only by API route handlers).
 * It enforces structured JSON output via responseMimeType and responseSchema,
 * and includes markdown code-fence stripping and try/catch parsing as a safety fallback.
 */

import { GoogleGenAI, Type } from "@google/genai";

const DEFAULT_MODEL = "gemini-2.5-flash";
const REQUIRED_VERSION_COUNT = 3;

/**
 * Custom error carrying an HTTP status code and a safe, user-friendly message
 * that can be returned directly from the API route without exposing secrets or stack traces.
 */
export class GeminiServiceError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = "GeminiServiceError";
    this.statusCode = statusCode;
  }
}

/**
 * Strips optional markdown code fences (e.g. ```json ... ```) from a raw model response.
 * Used as a defensive fallback in case the response ever includes wrapper formatting.
 */
function stripCodeFences(rawText: string): string {
  const trimmed = rawText.trim();
  const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenceMatch ? fenceMatch[1].trim() : trimmed;
}

/**
 * Safely parses the model response and verifies it contains exactly 3 non-empty strings.
 */
function parseParaphraseArray(rawText: string): string[] {
  const cleaned = stripCodeFences(rawText);

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new GeminiServiceError(
      "The AI returned an unexpected response format. Please try again.",
      502
    );
  }

  if (!Array.isArray(parsed) || parsed.length !== REQUIRED_VERSION_COUNT) {
    throw new GeminiServiceError(
      "The AI did not return exactly 3 paraphrased versions. Please try again.",
      502
    );
  }

  const versions = parsed.map((item) =>
    typeof item === "string" ? item.trim() : ""
  );

  if (versions.some((version) => version.length === 0)) {
    throw new GeminiServiceError(
      "One or more generated versions were empty. Please try again.",
      502
    );
  }

  return versions;
}

/**
 * Maps raw SDK or network errors to friendly, non-technical messages.
 */
function mapApiError(error: unknown): GeminiServiceError {
  if (error instanceof GeminiServiceError) {
    return error;
  }

  const errorMessage = error instanceof Error ? error.message : String(error);
  const normalized = errorMessage.toLowerCase();

  // Detect invalid or unauthorized API key errors
  if (
    normalized.includes("api key") ||
    normalized.includes("api_key_invalid") ||
    normalized.includes("unauthenticated") ||
    normalized.includes("permission denied") ||
    normalized.includes("401") ||
    normalized.includes("403")
  ) {
    return new GeminiServiceError(
      "The Gemini API key is invalid or missing permissions. Please check GEMINI_API_KEY in .env.local.",
      500
    );
  }

  // Detect rate limit / quota errors
  if (
    normalized.includes("quota") ||
    normalized.includes("rate limit") ||
    normalized.includes("resource_exhausted") ||
    normalized.includes("429")
  ) {
    return new GeminiServiceError(
      "The AI service is temporarily busy or quota has been reached. Please wait a moment and try again.",
      502
    );
  }

  // Detect network connectivity failures
  if (
    normalized.includes("fetch failed") ||
    normalized.includes("network") ||
    normalized.includes("enotfound") ||
    normalized.includes("econnrefused") ||
    normalized.includes("timeout")
  ) {
    return new GeminiServiceError(
      "Unable to reach the Gemini AI service. Please check your internet connection and try again.",
      502
    );
  }

  // Detect invalid model name configuration
  if (normalized.includes("not found") || normalized.includes("404")) {
    return new GeminiServiceError(
      "The configured Gemini model could not be found. Please check GEMINI_MODEL in .env.local.",
      500
    );
  }

  return new GeminiServiceError(
    "Something went wrong while generating paraphrases. Please try again in a moment.",
    502
  );
}

/**
 * Calls the Google Gemini API with structured JSON output enabled and returns
 * exactly 3 paraphrased versions of the user's text.
 */
export async function generateParaphrases(prompt: string): Promise<string[]> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    throw new GeminiServiceError(
      "Gemini API key is not configured. Copy .env.example to .env.local and add your GEMINI_API_KEY.",
      500
    );
  }

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        // Structured output guarantees the response follows an array-of-3-strings schema
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
          },
          minItems: String(REQUIRED_VERSION_COUNT),
          maxItems: String(REQUIRED_VERSION_COUNT),
        },
        temperature: 0.8,
      },
    });

    const rawText = response.text;

    if (!rawText || rawText.trim().length === 0) {
      throw new GeminiServiceError(
        "The AI returned an empty response. Please try again.",
        502
      );
    }

    return parseParaphraseArray(rawText);
  } catch (error) {
    throw mapApiError(error);
  }
}
