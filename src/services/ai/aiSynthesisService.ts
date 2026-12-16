import type { SupabaseClient } from '@supabase/supabase-js';
import { sanitizeQuestion } from '@domain/tarot/interpreter';
import type { RitualDrawnCard } from '@domain/tarot/ritual';
import type { Locale, ReadingTopic, SpreadId } from '@domain/tarot/types';
import { getSupabaseClient } from '@services/supabase/client';

export const DEFAULT_AI_DAILY_LIMIT = 5;

export type AiSynthesisStatus =
  'success' | 'unauthenticated' | 'quota_exceeded' | 'offline' | 'error';

export interface AiSynthesisRequest {
  readonly readingId?: string;
  readonly spreadId: SpreadId;
  readonly spreadName?: string;
  readonly topic: ReadingTopic;
  readonly locale: Locale;
  readonly question?: string;
  readonly drawnCards: readonly RitualDrawnCard[];
}

export interface AiSynthesisResult {
  readonly status: AiSynthesisStatus;
  readonly synthesis: string | null;
  readonly provider: string | null;
  readonly remainingQuota: number | null;
  readonly errorMessage: string | null;
}

export interface DailyAiQuotaStatus {
  readonly remaining: number;
  readonly limit: number;
}

interface EdgeSuccessPayload {
  readonly synthesis?: unknown;
  readonly provider?: unknown;
  readonly remainingQuota?: unknown;
}

interface EdgeErrorContextLike {
  readonly status?: unknown;
  json?: () => Promise<unknown>;
  clone?: () => EdgeErrorContextLike;
}

interface EdgeInvokeErrorLike {
  readonly name?: unknown;
  readonly message?: unknown;
  readonly status?: unknown;
  readonly context?: EdgeErrorContextLike;
}

function isNetworkFailure(err: unknown): boolean {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return true;
  }
  if (err instanceof TypeError) {
    return true;
  }
  if (!err || typeof err !== 'object') {
    return false;
  }
  const record = err as EdgeInvokeErrorLike;
  if (record.name === 'FunctionsFetchError') {
    return true;
  }
  const message = typeof record.message === 'string' ? record.message : '';
  return /network|fetch|offline|failed to send|timeout|connection|enotfound|econnrefused/i.test(
    message,
  );
}

async function readErrorDetails(err: unknown): Promise<{
  statusCode: number | null;
  errorCode: string | null;
}> {
  if (!err || typeof err !== 'object') {
    return { statusCode: null, errorCode: null };
  }
  const record = err as EdgeInvokeErrorLike;
  const ctx = record.context;

  let statusCode: number | null =
    typeof ctx?.status === 'number'
      ? ctx.status
      : typeof record.status === 'number'
        ? record.status
        : null;

  let errorCode: string | null = null;
  const readableCtx = typeof ctx?.clone === 'function' ? ctx.clone() : ctx;
  if (readableCtx && typeof readableCtx.json === 'function') {
    try {
      const parsed = (await readableCtx.json()) as Record<string, unknown> | null;
      if (parsed && typeof parsed === 'object' && typeof parsed.error === 'string') {
        errorCode = parsed.error;
      }
    } catch {
      // Ignore non-JSON error bodies.
    }
  }

  if (statusCode === null && typeof record.message === 'string') {
    if (/\b401\b/.test(record.message)) {
      statusCode = 401;
    } else if (/\b429\b/.test(record.message)) {
      statusCode = 429;
    }
  }

  return { statusCode, errorCode };
}

export async function getDailyAiQuotaStatus(
  injectedClient?: SupabaseClient | null,
  dailyLimit: number = DEFAULT_AI_DAILY_LIMIT,
): Promise<DailyAiQuotaStatus | null> {
  const client = injectedClient === undefined ? getSupabaseClient() : injectedClient;
  if (!client) {
    return null;
  }

  try {
    const {
      data: { session },
      error: sessionError,
    } = await client.auth.getSession();

    if (sessionError || !session?.user?.id) {
      return null;
    }

    const usageDate = new Date().toISOString().slice(0, 10);
    const { data, error } = await client
      .from('ai_usage_daily')
      .select('request_count')
      .eq('user_id', session.user.id)
      .eq('usage_date', usageDate)
      .maybeSingle<{ request_count: number }>();

    if (error) {
      return null;
    }

    const used = typeof data?.request_count === 'number' ? data.request_count : 0;
    return {
      remaining: Math.max(0, dailyLimit - used),
      limit: dailyLimit,
    };
  } catch {
    return null;
  }
}

export async function requestAiSynthesis(
  request: AiSynthesisRequest,
  injectedClient?: SupabaseClient | null,
): Promise<AiSynthesisResult> {
  const client = injectedClient === undefined ? getSupabaseClient() : injectedClient;
  if (!client) {
    return {
      status: 'unauthenticated',
      synthesis: null,
      provider: null,
      remainingQuota: null,
      errorMessage: null,
    };
  }

  let accessToken: string | null = null;
  try {
    const {
      data: { session },
      error: sessionError,
    } = await client.auth.getSession();

    if (sessionError || !session?.access_token) {
      return {
        status: 'unauthenticated',
        synthesis: null,
        provider: null,
        remainingQuota: null,
        errorMessage: null,
      };
    }
    accessToken = session.access_token;
  } catch (err) {
    if (isNetworkFailure(err)) {
      return {
        status: 'offline',
        synthesis: null,
        provider: null,
        remainingQuota: null,
        errorMessage: 'Offline mode: using rule-based reading.',
      };
    }
    return {
      status: 'unauthenticated',
      synthesis: null,
      provider: null,
      remainingQuota: null,
      errorMessage: null,
    };
  }

  const payload = {
    readingId: request.readingId,
    question: sanitizeQuestion(request.question ?? ''),
    topic: request.topic,
    locale: request.locale,
    spreadId: request.spreadId,
    spreadName: request.spreadName,
    cards: request.drawnCards.map((entry) => ({
      cardId: entry.card.id,
      cardName: entry.card.name[request.locale],
      positionIndex: entry.position.index,
      positionLabel: entry.position.label[request.locale],
      isReversed: entry.isReversed,
      element: entry.card.element,
      keywords: (entry.isReversed ? entry.card.reversed.keywords : entry.card.upright.keywords).map(
        (kw) => kw[request.locale],
      ),
    })),
  };

  try {
    const { data, error } = await client.functions.invoke<EdgeSuccessPayload>('tarot-interpret', {
      body: payload,
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (error) {
      const { statusCode, errorCode } = await readErrorDetails(error);

      if (statusCode === 401 || errorCode === 'UNAUTHORIZED') {
        return {
          status: 'unauthenticated',
          synthesis: null,
          provider: null,
          remainingQuota: null,
          errorMessage: 'Authentication required for AI synthesis.',
        };
      }

      if (statusCode === 429 || errorCode === 'QUOTA_EXCEEDED') {
        return {
          status: 'quota_exceeded',
          synthesis: null,
          provider: null,
          remainingQuota: 0,
          errorMessage: 'Daily AI synthesis quota reached.',
        };
      }

      if (isNetworkFailure(error)) {
        return {
          status: 'offline',
          synthesis: null,
          provider: null,
          remainingQuota: null,
          errorMessage: 'Offline or network unreachable.',
        };
      }

      return {
        status: 'error',
        synthesis: null,
        provider: null,
        remainingQuota: null,
        errorMessage: 'AI Oracle synthesis is temporarily unavailable.',
      };
    }

    const synthesis = typeof data?.synthesis === 'string' ? data.synthesis.trim() : '';
    if (!synthesis) {
      return {
        status: 'error',
        synthesis: null,
        provider: null,
        remainingQuota: null,
        errorMessage: 'AI Oracle returned an empty response.',
      };
    }

    return {
      status: 'success',
      synthesis,
      provider: typeof data?.provider === 'string' ? data.provider : null,
      remainingQuota: typeof data?.remainingQuota === 'number' ? data.remainingQuota : null,
      errorMessage: null,
    };
  } catch (err) {
    if (isNetworkFailure(err)) {
      return {
        status: 'offline',
        synthesis: null,
        provider: null,
        remainingQuota: null,
        errorMessage: 'Offline or network unreachable.',
      };
    }
    return {
      status: 'error',
      synthesis: null,
      provider: null,
      remainingQuota: null,
      errorMessage: 'AI Oracle synthesis is temporarily unavailable.',
    };
  }
}
