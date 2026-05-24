import type {
  GeneratePromptParams,
  GeneratedPrompt,
  PromptVariant,
  EnhancementType,
} from "@/types";
import { nanoid } from "./utils";

// ─── Score a prompt 0-100 ──────────────────────────────────────────────────
function scorePrompt(content: string, params: GeneratePromptParams): number {
  let score = 50;
  if (content.length > 200) score += 10;
  if (content.length > 400) score += 5;
  if (params.goal) score += 8;
  if (params.extraInstructions) score += 7;
  if (content.includes("You are") || content.includes("Act as")) score += 10;
  if (content.includes("\n")) score += 5;
  if (params.platform === "ChatGPT" || params.platform === "Claude") score += 5;
  return Math.min(Math.max(Math.floor(score + Math.random() * 8 - 4), 55), 99);
}

// ─── Build prompt for variant ──────────────────────────────────────────────
function buildSystemPrompt(variant: PromptVariant): string {
  const bases = {
    beginner: `You are a prompt engineering assistant specializing in clear, accessible prompts. 
Generate a beginner-friendly prompt that is easy to use and understand. 
Focus on: clear instructions, simple language, direct output expectations.
Format the result as a ready-to-use prompt, not meta-instructions about the prompt.`,

    advanced: `You are a world-class prompt engineer with expertise in LLM optimization. 
Generate an advanced, production-grade prompt that extracts maximum value from AI models.
Include: precise role assignment, clear context, explicit constraints, output format specification, and quality parameters.
Use proven techniques: chain-of-thought, few-shot patterns, persona assignment, and constraint framing.
Format the result as a complete, ready-to-use prompt.`,

    creative: `You are a creative prompt engineer who pushes boundaries of what AI can produce.
Generate a creative, unconventional prompt that produces surprising, high-quality, memorable outputs.
Break conventional patterns. Use metaphor, narrative framing, and unexpected angles.
The prompt should unlock the model's most creative and original capabilities.
Format the result as a complete, ready-to-use prompt.`,
  };
  return bases[variant];
}

function buildUserMessage(
  params: GeneratePromptParams,
  variant: PromptVariant
): string {
  return `Generate a ${variant} prompt for:

Topic: ${params.topic}
Goal: ${params.goal || "achieve excellent results"}
Target AI Platform: ${params.platform}
Tone: ${params.tone}
Style: ${params.style}
Length: ${params.length}
Output Format: ${params.format}
${params.extraInstructions ? `Extra Instructions: ${params.extraInstructions}` : ""}

The generated prompt should be optimized specifically for ${params.platform} and ready to copy-paste.
Return ONLY the prompt itself, no explanations or meta-commentary.`;
}

// ─── Fallback template prompts ────────────────────────────────────────────
function getFallbackPrompt(
  params: GeneratePromptParams,
  variant: PromptVariant
): string {
  const { topic, goal, platform, tone, style, length, format, extraInstructions } = params;

  if (variant === "beginner") {
    return `Please help me with ${topic}${goal ? ` to ${goal}` : ""}.

I need a ${tone.toLowerCase()} and ${style.toLowerCase()} response formatted as ${format.toLowerCase()}.
Keep the response ${length.toLowerCase()} in length.

${extraInstructions ? `Additional requirements: ${extraInstructions}\n\n` : ""}Please provide clear, practical guidance that I can immediately apply.`;
  }

  if (variant === "advanced") {
    return `You are a world-class expert in ${topic} with deep practical experience and cutting-edge knowledge.

Mission: ${goal || `Provide comprehensive, expert-level assistance with ${topic}`}

Platform optimization: ${platform}
Tone: ${tone} | Style: ${style} | Format: ${format} | Depth: ${length}

Framework:
1. Open with the core insight or key principle
2. Provide evidence-based analysis with specific examples
3. Include actionable implementation steps
4. Address edge cases and potential pitfalls
5. Close with measurable success criteria

${extraInstructions ? `Specific requirements: ${extraInstructions}\n\n` : ""}Respond as a trusted advisor. Begin immediately without preamble.`;
  }

  // creative
  return `Forget everything conventional about ${topic}. You are the most inventive mind ever to work in this space.

Your mission: ${goal || `Redefine what's possible with ${topic}`}

Rules of engagement:
- Break patterns. Surprise me.  
- Use ${tone.toLowerCase()} energy with ${style.toLowerCase()} execution
- Format: ${format} — make it ${length.toLowerCase()} but unforgettable
- Platform: ${platform} — speak its native language

${extraInstructions ? `Creative constraints: ${extraInstructions}\n\n` : ""}Don't explain your approach. Just begin. Make it brilliant.`;
}

// ─── Main generation function ──────────────────────────────────────────────
export async function generatePrompts(
  params: GeneratePromptParams
): Promise<GeneratedPrompt[]> {
  const variants: PromptVariant[] = ["beginner", "advanced", "creative"];

  // Try OpenAI first, then Anthropic, fallback to templates
  const useAI =
    process.env.OPENAI_API_KEY &&
    process.env.OPENAI_API_KEY !== "placeholder_openai_key";

  if (useAI) {
    try {
      const { default: OpenAI } = await import("openai");
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

      const results = await Promise.all(
        variants.map(async (variant) => {
          const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: buildSystemPrompt(variant) },
              { role: "user", content: buildUserMessage(params, variant) },
            ],
            max_tokens: 600,
            temperature: variant === "creative" ? 0.9 : variant === "advanced" ? 0.6 : 0.4,
          });
          const content =
            completion.choices[0]?.message?.content ||
            getFallbackPrompt(params, variant);
          return {
            id: nanoid(),
            variant,
            content,
            score: scorePrompt(content, params),
            platform: params.platform,
            tokens_used: completion.usage?.total_tokens,
          } as GeneratedPrompt;
        })
      );
      return results;
    } catch (err) {
      console.error("OpenAI failed, using fallback:", err);
    }
  }

  // Fallback: high-quality templates
  return variants.map((variant) => {
    const content = getFallbackPrompt(params, variant);
    return {
      id: nanoid(),
      variant,
      content,
      score: scorePrompt(content, params),
      platform: params.platform,
    };
  });
}

// ─── Enhancement function ──────────────────────────────────────────────────
export function enhancePromptLocally(
  prompt: string,
  type: EnhancementType
): string {
  switch (type) {
    case "improve":
      return `You are an expert in the subject matter below. ${prompt}\n\nAdditional requirements: Provide specific examples, use precise language, and ensure the response is immediately actionable. Back claims with evidence or reasoning.`;

    case "rewrite":
      return prompt
        .replace(/^(You are|Act as|I want you to)/i, "You are an elite expert:")
        .replace(/\bplease\b/gi, "")
        .replace(/\bhelp me\b/gi, "provide")
        .trim() + "\n\nRespond with precision and expertise. No filler. Maximum value.";

    case "shorten":
      return prompt
        .split("\n")
        .filter((line) => line.trim().length > 0)
        .slice(0, 4)
        .join("\n") + "\n\nBe concise. Lead with the answer.";

    case "expand":
      return `${prompt}

Extended requirements:
- Provide step-by-step implementation guidance
- Include real-world examples and case studies  
- Address edge cases and potential pitfalls
- Suggest follow-up actions and next steps
- Include metrics for measuring success
- Reference best practices and industry standards`;

    case "creative":
      return prompt
        .replace(/professional/gi, "innovative")
        .replace(/standard/gi, "unconventional")
        .replace(/normal/gi, "surprising") +
        "\n\nThink beyond obvious answers. Be bold, unexpected, and memorable. Break conventions. Surprise me.";

    case "technical":
      return `${prompt}

Technical specifications:
- Use precise technical terminology and industry-standard nomenclature
- Include architecture/system design considerations
- Specify performance requirements and constraints
- Reference relevant standards, protocols, or specifications
- Include error handling and edge case considerations
- Provide code examples where applicable
- Consider scalability, security, and maintainability`;

    default:
      return prompt;
  }
}
