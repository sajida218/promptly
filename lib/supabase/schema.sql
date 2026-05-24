-- ─── Profiles ───────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade unique not null,
  name text,
  avatar_url text,
  plan text default 'free' check (plan in ('free','pro','team')),
  stripe_customer_id text,
  stripe_subscription_id text,
  subscription_status text check (subscription_status in ('active','canceled','past_due','trialing')),
  daily_usage integer default 0,
  total_usage integer default 0,
  usage_reset_at timestamptz default now(),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ─── Prompts (saved) ─────────────────────────────────────────────────────────
create table if not exists public.saved_prompts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  content text not null,
  platform text not null,
  category text,
  variant text default 'advanced',
  is_favorite boolean default false,
  created_at timestamptz default now()
);

-- ─── Prompt History ───────────────────────────────────────────────────────────
create table if not exists public.prompt_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  topic text not null,
  platform text not null,
  category text,
  params jsonb not null default '{}',
  prompts jsonb not null default '[]',
  created_at timestamptz default now()
);

-- ─── Templates ───────────────────────────────────────────────────────────────
create table if not exists public.templates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text not null,
  platforms text[] default '{}',
  content text not null,
  uses integer default 0,
  is_trending boolean default false,
  tags text[] default '{}',
  is_active boolean default true,
  created_at timestamptz default now()
);

-- ─── Usage Tracking ───────────────────────────────────────────────────────────
create table if not exists public.usage_tracking (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  action text not null,
  metadata jsonb default '{}',
  created_at timestamptz default now()
);

-- ─── RLS ─────────────────────────────────────────────────────────────────────
alter table public.profiles enable row level security;
alter table public.saved_prompts enable row level security;
alter table public.prompt_history enable row level security;
alter table public.templates enable row level security;
alter table public.usage_tracking enable row level security;

create policy "Users can view own profile" on public.profiles for select using (auth.uid() = user_id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = user_id);
create policy "Users can view own prompts" on public.saved_prompts for all using (auth.uid() = user_id);
create policy "Users can view own history" on public.prompt_history for all using (auth.uid() = user_id);
create policy "Templates are public" on public.templates for select using (is_active = true);
create policy "Users can view own usage" on public.usage_tracking for all using (auth.uid() = user_id);

-- ─── Trigger: auto-create profile ─────────────────────────────────────────────
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (user_id, name, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── Seed templates ──────────────────────────────────────────────────────────
insert into public.templates (title, description, category, platforms, content, uses, is_trending, tags) values
('Compelling product launch email', 'Generate a launch email that drives conversions with urgency and social proof.', 'Marketing', '{ChatGPT,Claude}', 'You are an expert email marketer with 10+ years of experience. Write a compelling product launch email for [PRODUCT] targeting [AUDIENCE]. Include: attention-grabbing subject line, personalized opening, clear value proposition, social proof elements, urgency trigger, and strong CTA. Tone: [TONE]. Keep it under 300 words.', 2400, true, '{email,launch,marketing}'),
('React component generator', 'Build a fully typed, accessible React component with hooks and tests.', 'Coding', '{ChatGPT,Claude,Copilot}', 'You are a senior React engineer. Create a fully typed TypeScript React component for [COMPONENT_NAME]. Requirements: proper TypeScript interfaces, React hooks, accessibility (ARIA), error boundary, loading states, unit tests with React Testing Library. Follow atomic design principles. Component should be production-ready and fully documented with JSDoc.', 5200, true, '{react,typescript,component}'),
('SEO meta description writer', 'Write click-worthy meta descriptions under 160 chars targeting primary keywords.', 'SEO', '{ChatGPT,Claude,Gemini}', 'Act as an SEO specialist. Write 5 compelling meta descriptions for [PAGE_TOPIC]. Each must: be under 160 characters, include the primary keyword [KEYWORD] naturally, have a clear value proposition, include a subtle CTA, and be unique. Target: [TARGET_AUDIENCE]. Provide a brief explanation for why each version works.', 3700, true, '{seo,meta,content}'),
('YouTube script outline', 'Build a complete video script with hook, body sections, transitions and CTA.', 'YouTube', '{ChatGPT,Claude}', 'You are a top YouTube scriptwriter with 1M+ subscriber clients. Create a full video script for: [TOPIC]. Structure: Hook (first 30 seconds to stop the scroll), Problem statement, Main content (3-5 key points with examples), Pattern interrupts every 2-3 minutes, Engagement prompt, CTA. Video length: [LENGTH]. Target audience: [AUDIENCE]. Tone: [TONE].', 3500, false, '{youtube,script,video}'),
('LinkedIn thought leader post', 'Write an insightful LinkedIn post that drives engagement and authority.', 'Social', '{ChatGPT,Claude}', 'Write a high-performing LinkedIn post about [TOPIC]. Structure: Bold opening line (no "I" start), personal story or insight (2-3 lines), the key lesson or framework, practical takeaway (numbered list), engagement question. Keep paragraphs to 1-2 lines max. Total: under 1300 characters. Tone: thought leader, authentic, not salesy.', 6200, true, '{linkedin,social,personal-brand}'),
('Cinematic Midjourney prompt', 'Create detailed Midjourney prompts for photorealistic cinematic scenes.', 'Midjourney', '{Midjourney}', 'Create a highly detailed Midjourney prompt for: [SCENE_DESCRIPTION]. Include: subject details, environment/setting, lighting (golden hour/dramatic/neon etc), camera angle (wide shot/close-up/aerial), lens (85mm portrait/24mm wide), mood/atmosphere, color palette, art style reference, quality parameters (--ar 16:9 --v 6 --q 2 --style raw). Generate 3 variations: realistic, cinematic, and artistic.', 7300, true, '{midjourney,ai-art,prompt}'),
('ATS-optimized resume bullet', 'Transform vague job duties into quantified achievement bullets.', 'Resume', '{ChatGPT,Claude}', 'Act as a professional resume writer and career coach. Transform this job duty into 3 powerful resume bullets: [JOB_DUTY]. Requirements: Start with strong action verb, include quantified metrics (%, $, time saved), follow STAR method implicitly, include relevant keywords for [INDUSTRY], keep under 20 words each. Also provide ATS keyword suggestions for [TARGET_ROLE].', 8100, true, '{resume,career,job-search}'),
('Blog post from notes', 'Transform rough notes into a polished, engaging long-form blog post.', 'Blogging', '{ChatGPT,Claude,Gemini}', 'You are a professional content strategist and blogger. Transform these notes into a compelling blog post: [NOTES]. Requirements: Engaging headline (include power word), hook intro (problem + promise), 5-7 H2 sections with H3 subpoints, expert insights and examples, data/statistics where relevant, internal linking opportunities, conclusion with CTA. Target word count: [LENGTH]. SEO keyword: [KEYWORD]. Tone: [TONE].', 4100, false, '{blogging,content,writing}'),
('Cold email sequence', 'Write a personalized cold outreach sequence with high reply rates.', 'Email', '{ChatGPT,Claude}', 'Create a 4-email cold outreach sequence targeting [TARGET] for [OFFER]. Email 1: Pattern interrupt opener, their problem, soft CTA. Email 2 (3 days): Value add (tip/insight), different angle. Email 3 (5 days): Social proof/case study. Email 4 (7 days): Breakup email. Each email: under 100 words, personalization token, clear single CTA, no attachments. Subject lines optimized for 40%+ open rate.', 5500, true, '{email,sales,outreach}'),
('Startup pitch narrative', 'Write a compelling investor pitch covering problem, solution and traction.', 'Business', '{ChatGPT,Claude}', 'You are a pitch coach who has helped companies raise $500M+. Write an investor pitch narrative for [STARTUP_NAME] that covers: Problem (make it visceral), Solution (unique insight), Market size (TAM/SAM/SOM), Business model (unit economics), Traction (key metrics), Team (why us), Ask (amount, use of funds). Target: [INVESTOR_TYPE]. Stage: [FUNDING_STAGE]. Keep it under 500 words, investor-grade language.', 2100, false, '{startup,pitch,fundraising}'),
('ELI5 concept explainer', 'Explain any complex concept with analogies a 10-year-old would understand.', 'Education', '{ChatGPT,Claude,Gemini}', 'Explain [CONCEPT] to a 10-year-old using the Feynman Technique. Structure: Start with a simple analogy from everyday life, break it into 3-4 core ideas (one at a time), use a story or scenario, check understanding with a question, then give the technical definition. Avoid jargon. If technical terms are necessary, define them immediately. End with a fun fact that makes it memorable.', 3900, false, '{education,teaching,explainer}'),
('Facebook ad copy variations', 'Create high-converting ad variations for cold audiences.', 'Marketing', '{ChatGPT,Claude}', 'Create 5 Facebook ad copy variations for [PRODUCT/SERVICE] targeting [AUDIENCE]. For each variation provide: Hook (first line stops the scroll), Body (problem-agitate-solution), CTA, and suggested visual direction. Variations: Problem-focused, Benefit-focused, Social proof, Curiosity gap, Direct response. Character limits: Headline 40, Primary text 125. Include emoji strategically. Tone: [TONE].', 1800, false, '{facebook,ads,marketing}');
