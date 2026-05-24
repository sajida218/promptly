import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generatePrompts } from "@/lib/prompt-engine";
import type { GeneratePromptParams } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("plan, daily_usage, usage_reset_at")
        .eq("user_id", user.id)
        .single();

      if (profile && profile.plan === "free") {
        const DAILY_LIMIT = 10;
        const resetAt = new Date(profile.usage_reset_at || 0);
        const now = new Date();
        const hoursSinceReset = (now.getTime() - resetAt.getTime()) / 3600000;
        let dailyUsage = profile.daily_usage || 0;

        if (hoursSinceReset >= 24) {
          dailyUsage = 0;
          await supabase
            .from("profiles")
            .update({ daily_usage: 0, usage_reset_at: now.toISOString() })
            .eq("user_id", user.id);
        }

        if (dailyUsage >= DAILY_LIMIT) {
          return NextResponse.json(
            { error: "Daily limit reached. Upgrade to Pro for unlimited generations." },
            { status: 429 }
          );
        }
      }
    }

    const body: GeneratePromptParams = await req.json();
    if (!body.topic || !body.platform) {
      return NextResponse.json({ error: "Topic and platform are required." }, { status: 400 });
    }

    const prompts = await generatePrompts(body);

    if (user) {
      await supabase.from("prompt_history").insert({
        user_id: user.id,
        topic: body.topic,
        platform: body.platform,
        category: body.category || null,
        params: body,
        prompts,
      })

      await supabase
        .from("profiles")
        .update({ daily_usage: (0 + 1) })
        .eq("user_id", user.id)
        
    }

    return NextResponse.json({ prompts });
  } catch (err) {
    console.error("Generate API error:", err);
    return NextResponse.json({ error: "Generation failed. Please try again." }, { status: 500 });
  }
}
