import { NextRequest, NextResponse } from "next/server";
import { enhancePromptLocally } from "@/lib/prompt-engine";
import type { EnhancePromptParams } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const { prompt, type, platform }: EnhancePromptParams = await req.json();

    if (!prompt || !type) {
      return NextResponse.json({ error: "Prompt and enhancement type are required." }, { status: 400 });
    }

    // Try OpenAI for enhancement first
    const useAI = process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== "placeholder_openai_key";

    if (useAI) {
      try {
        const { default: OpenAI } = await import("openai");
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

        const instructions: Record<string, string> = {
          improve: "Improve this prompt by making it clearer, more specific, and more likely to get an excellent response. Keep the core intent.",
          rewrite: "Completely rewrite this prompt from scratch while preserving its goal. Use better structure and more effective prompt engineering techniques.",
          shorten: "Shorten this prompt significantly while keeping all the essential instructions and intent. Remove redundancy.",
          expand: "Expand this prompt with more context, constraints, examples, and specific requirements to get a much better AI response.",
          creative: "Rewrite this prompt to be more creative, unconventional, and likely to produce surprising, original, high-quality outputs.",
          technical: "Rewrite this prompt with precise technical language, specifications, constraints, and requirements for a technical/engineering context.",
        };

        const completion = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: `You are an expert prompt engineer. ${instructions[type] || instructions.improve} Return ONLY the enhanced prompt, no explanations.${platform ? ` Optimize for ${platform}.` : ""}`,
            },
            { role: "user", content: prompt },
          ],
          max_tokens: 500,
          temperature: type === "creative" ? 0.9 : 0.6,
        });

        const enhanced = completion.choices[0]?.message?.content;
        if (enhanced) return NextResponse.json({ enhanced });
      } catch {}
    }

    // Fallback
    const enhanced = enhancePromptLocally(prompt, type);
    return NextResponse.json({ enhanced });
  } catch (err) {
    console.error("Enhance API error:", err);
    return NextResponse.json({ error: "Enhancement failed." }, { status: 500 });
  }
}
