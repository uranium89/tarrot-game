// @ts-expect-error Remote ESM import is resolved by Deno at Edge Function runtime.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { buildTarotPrompt, MAX_PROMPT_CARDS, type PromptCardInput } from './promptBuilder.ts';
import { selectAiProviderAdapter } from './providers/index.ts';

declare const Deno: {
  env: {
    get(key: string): string | undefined;
  };
  serve(handler: (req: Request) => Response | Promise<Response>): void;
};

const DEFAULT_AI_DAILY_LIMIT = 5;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

interface TarotInterpretRequestPayload {
  readonly readingId?: string;
  readonly question?: string;
  readonly topic: string;
  readonly locale: 'en' | 'vi';
  readonly spreadId: string;
  readonly spreadName?: string;
  readonly cards: readonly PromptCardInput[];
}

interface QuotaRow {
  readonly request_count: number;
}

function buildCorsHeaders(): Record<string, string> {
  const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN')?.trim() || '*';
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  corsHeaders: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json',
    },
  });
}

function parseDailyLimit(): number {
  const raw = Deno.env.get('AI_DAILY_LIMIT')?.trim();
  if (!raw) {
    return DEFAULT_AI_DAILY_LIMIT;
  }
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_AI_DAILY_LIMIT;
}

function parseRequestPayload(raw: unknown): TarotInterpretRequestPayload | string {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return 'Request body must be a JSON object.';
  }

  const record = raw as Record<string, unknown>;

  if (typeof record.spreadId !== 'string' || record.spreadId.trim().length === 0) {
    return 'spreadId is required.';
  }
  if (typeof record.topic !== 'string' || record.topic.trim().length === 0) {
    return 'topic is required.';
  }
  if (record.locale !== 'en' && record.locale !== 'vi') {
    return 'locale must be "en" or "vi".';
  }
  if (record.readingId !== undefined && record.readingId !== null) {
    if (typeof record.readingId !== 'string' || !UUID_RE.test(record.readingId.trim())) {
      return 'readingId must be a valid UUID.';
    }
  }
  if (record.question !== undefined && typeof record.question !== 'string') {
    return 'question must be a string.';
  }
  if (record.spreadName !== undefined && typeof record.spreadName !== 'string') {
    return 'spreadName must be a string.';
  }

  if (
    !Array.isArray(record.cards) ||
    record.cards.length === 0 ||
    record.cards.length > MAX_PROMPT_CARDS
  ) {
    return `cards must contain between 1 and ${MAX_PROMPT_CARDS} items.`;
  }

  const cards: PromptCardInput[] = [];
  for (const item of record.cards) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      return 'Each card entry must be an object.';
    }
    const cardRecord = item as Record<string, unknown>;
    if (typeof cardRecord.cardName !== 'string' || cardRecord.cardName.trim().length === 0) {
      return 'Each card must include a cardName.';
    }
    if (
      typeof cardRecord.positionLabel !== 'string' ||
      cardRecord.positionLabel.trim().length === 0
    ) {
      return 'Each card must include a positionLabel.';
    }
    if (typeof cardRecord.isReversed !== 'boolean') {
      return 'Each card must include a boolean isReversed.';
    }
    cards.push({
      cardId: typeof cardRecord.cardId === 'string' ? cardRecord.cardId : undefined,
      cardName: cardRecord.cardName,
      positionIndex:
        typeof cardRecord.positionIndex === 'number' ? cardRecord.positionIndex : undefined,
      positionLabel: cardRecord.positionLabel,
      isReversed: cardRecord.isReversed,
      element: typeof cardRecord.element === 'string' ? cardRecord.element : undefined,
      keywords: Array.isArray(cardRecord.keywords)
        ? cardRecord.keywords.filter((kw): kw is string => typeof kw === 'string')
        : undefined,
    });
  }

  return {
    readingId: typeof record.readingId === 'string' ? record.readingId.trim() : undefined,
    question: typeof record.question === 'string' ? record.question : '',
    topic: record.topic.trim(),
    locale: record.locale,
    spreadId: record.spreadId.trim(),
    spreadName: typeof record.spreadName === 'string' ? record.spreadName : undefined,
    cards,
  };
}

Deno.serve(async (req: Request): Promise<Response> => {
  const corsHeaders = buildCorsHeaders();

  if (req.method === 'OPTIONS') {
    return new Response('ok', { status: 200, headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'METHOD_NOT_ALLOWED' }, 405, corsHeaders);
  }

  const authHeader = req.headers.get('Authorization') ?? req.headers.get('authorization') ?? '';
  if (!authHeader.startsWith('Bearer ') || authHeader.slice(7).trim().length === 0) {
    return jsonResponse({ error: 'UNAUTHORIZED' }, 401, corsHeaders);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')?.trim() ?? '';
  const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')?.trim() ?? '';
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')?.trim() ?? '';

  if (!supabaseUrl || !supabaseAnonKey) {
    return jsonResponse({ error: 'SERVER_MISCONFIGURED' }, 500, corsHeaders);
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return jsonResponse(
      { error: 'INVALID_PAYLOAD', message: 'Invalid JSON request body.' },
      400,
      corsHeaders,
    );
  }

  const payload = parseRequestPayload(rawBody);
  if (typeof payload === 'string') {
    return jsonResponse({ error: 'INVALID_PAYLOAD', message: payload }, 400, corsHeaders);
  }

  // Strictly verify caller JWT and derive user_id exclusively from verified auth user.
  const authClient = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: authHeader } },
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const jwt = authHeader.slice(7).trim();
  const { data: userData, error: authError } = await authClient.auth.getUser(jwt);
  const userId = userData?.user?.id ?? null;
  if (authError || !userId) {
    return jsonResponse({ error: 'UNAUTHORIZED' }, 401, corsHeaders);
  }

  const dbClient = serviceRoleKey
    ? createClient(supabaseUrl, serviceRoleKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : authClient;

  const dailyLimit = parseDailyLimit();
  const usageDate = new Date().toISOString().slice(0, 10);

  const { error: initQuotaError } = await dbClient.from('ai_usage_daily').upsert(
    {
      user_id: userId,
      usage_date: usageDate,
      request_count: 0,
    },
    { onConflict: 'user_id,usage_date', ignoreDuplicates: true },
  );

  if (initQuotaError) {
    return jsonResponse({ error: 'QUOTA_CHECK_FAILED' }, 500, corsHeaders);
  }

  let reservedCount: number | null = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const { data: currentRow, error: readQuotaError } = await dbClient
      .from('ai_usage_daily')
      .select('request_count')
      .eq('user_id', userId)
      .eq('usage_date', usageDate)
      .maybeSingle();

    if (readQuotaError) {
      return jsonResponse({ error: 'QUOTA_CHECK_FAILED' }, 500, corsHeaders);
    }

    const currentCount = (currentRow as QuotaRow | null)?.request_count ?? 0;
    if (currentCount >= dailyLimit) {
      return jsonResponse({ error: 'QUOTA_EXCEEDED', remaining: 0 }, 429, corsHeaders);
    }

    const { data: updatedRow, error: updateQuotaError } = await dbClient
      .from('ai_usage_daily')
      .update({ request_count: currentCount + 1 })
      .eq('user_id', userId)
      .eq('usage_date', usageDate)
      .eq('request_count', currentCount)
      .lt('request_count', dailyLimit)
      .select('request_count')
      .maybeSingle();

    if (updateQuotaError) {
      return jsonResponse({ error: 'QUOTA_CHECK_FAILED' }, 500, corsHeaders);
    }

    if (updatedRow) {
      reservedCount = (updatedRow as QuotaRow).request_count;
      break;
    }
  }

  if (reservedCount === null) {
    return jsonResponse({ error: 'QUOTA_EXCEEDED', remaining: 0 }, 429, corsHeaders);
  }

  const prompt = buildTarotPrompt({
    question: payload.question,
    topic: payload.topic,
    spreadId: payload.spreadId,
    spreadName: payload.spreadName,
    locale: payload.locale,
    cards: payload.cards,
  });

  const adapter = selectAiProviderAdapter();

  let synthesis: string;
  try {
    synthesis = await adapter.generateSynthesis(prompt);
  } catch {
    // Best-effort rollback so upstream outages do not consume the user's daily quota.
    await dbClient
      .from('ai_usage_daily')
      .update({ request_count: Math.max(0, reservedCount - 1) })
      .eq('user_id', userId)
      .eq('usage_date', usageDate)
      .eq('request_count', reservedCount);

    return jsonResponse({ error: 'AI_PROVIDER_UNAVAILABLE' }, 502, corsHeaders);
  }

  if (payload.readingId) {
    await dbClient
      .from('readings')
      .update({ ai_synthesis: synthesis })
      .eq('id', payload.readingId)
      .eq('user_id', userId);
  }

  const remainingQuota = Math.max(0, dailyLimit - reservedCount);
  return jsonResponse(
    {
      synthesis,
      provider: adapter.name,
      remainingQuota,
    },
    200,
    corsHeaders,
  );
});
