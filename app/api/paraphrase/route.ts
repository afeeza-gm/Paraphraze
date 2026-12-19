/**
 * Next.js App Router API Route Handler: POST /api/paraphrase
 *
 * Runs strictly on the Node.js runtime so GEMINI_API_KEY never reaches the browser.
 * Validates the incoming request body, builds the paraphrasing prompt, calls Gemini,
 * verifies that exactly 3 strings are returned, and responds with { versions: string[] }.
 */

import { NextRequest, NextResponse } from "next/server";
import { GeminiServiceError, generateParaphrases } from "@/lib/gemini";
import {
  buildPrompt,
  isValidWritingStyle,
  MAX_INPUT_LENGTH,
} from "@/lib/prompt";

// Ensure this route always executes on the server using Node.js
export const runtime = "nodejs";

interface ParaphraseRequestBody {
  text?: unknown;
  style?: unknown;
}

export async function POST(request: NextRequest) {
  let body: ParaphraseRequestBody;

  // 1. Parse JSON body safely
  try {
    body = (await request.json()) as ParaphraseRequestBody;
  } catch {
    return NextResponse.json(
      { message: "Invalid request format. Please send valid JSON." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { message: "Invalid request payload." },
      { status: 400 }
    );
  }

  // 2. Validate input text
  if (typeof body.text !== "string") {
    return NextResponse.json(
      { message: "Please enter some text to paraphrase." },
      { status: 400 }
    );
  }

  const trimmedText = body.text.trim();

  if (trimmedText.length === 0) {
    return NextResponse.json(
      { message: "Please enter some text before clicking Paraphrase." },
      { status: 400 }
    );
  }

  if (trimmedText.length > MAX_INPUT_LENGTH) {
    return NextResponse.json(
      {
        message: `Input text is too long. Please keep it within ${MAX_INPUT_LENGTH} characters.`,
      },
      { status: 400 }
    );
  }

  // 3. Validate writing style
  if (!isValidWritingStyle(body.style)) {
    return NextResponse.json(
      {
        message:
          "Please select a valid writing style: Simple, Formal, Academic, or Creative.",
      },
      { status: 400 }
    );
  }

  // 4. Build the prompt and call Google Gemini API
  try {
    const prompt = buildPrompt(trimmedText, body.style);
    const versions = await generateParaphrases(prompt);

    if (
      !Array.isArray(versions) ||
      versions.length !== 3 ||
      versions.some((item) => typeof item !== "string" || item.trim().length === 0)
    ) {
      return NextResponse.json(
        {
          message:
            "The AI returned an invalid response. Please try paraphrasing again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ versions }, { status: 200 });
  } catch (error) {
    if (error instanceof GeminiServiceError) {
      // Log only safe summary details on the server
      console.error("[/api/paraphrase] GeminiServiceError:", error.message);
      return NextResponse.json(
        { message: error.message },
        { status: error.statusCode }
      );
    }

    console.error("[/api/paraphrase] Unexpected server error");
    return NextResponse.json(
      {
        message:
          "An unexpected error occurred while processing your request. Please try again.",
      },
      { status: 500 }
    );
  }
}
