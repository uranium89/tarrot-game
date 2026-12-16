import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ALL_TAROT_CARDS } from '@domain/tarot/cards';
import { getSpreadById } from '@domain/tarot/spreads';
import {
  DEFAULT_AI_DAILY_LIMIT,
  getDailyAiQuotaStatus,
  requestAiSynthesis,
  type AiSynthesisRequest,
} from '@services/ai/aiSynthesisService';

const { mockGetSupabaseClient } = vi.hoisted(() => ({
  mockGetSupabaseClient: vi.fn<() => SupabaseClient | null>(() => null),
}));

vi.mock('@services/supabase/client', () => ({
  getSupabaseClient: mockGetSupabaseClient,
}));

function buildSampleRequest(): AiSynthesisRequest {
  const spread = getSpreadById('daily_one')!;
  return {
    readingId: '11111111-1111-4111-8111-111111111111',
    spreadId: spread.id,
    spreadName: spread.name.en,
    topic: 'general',
    locale: 'en',
    question: 'What needs attention today?',
    drawnCards: [
      {
        card: ALL_TAROT_CARDS[0]!,
        position: spread.positions[0]!,
        isReversed: false,
        isRevealed: true,
      },
    ],
  };
}

function createMockSupabaseClient(options: {
  accessToken?: string | null;
  userId?: string | null;
  invokeImpl?: ReturnType<typeof vi.fn>;
  quotaUsed?: number | null;
  quotaError?: Error | null;
}): SupabaseClient {
  const session = options.accessToken
    ? {
        access_token: options.accessToken,
        user: { id: options.userId ?? 'user-123' },
      }
    : null;

  const maybeSingle = vi.fn().mockResolvedValue(
    options.quotaError
      ? { data: null, error: options.quotaError }
      : {
          data: typeof options.quotaUsed === 'number' ? { request_count: options.quotaUsed } : null,
          error: null,
        },
  );
  const eqDate = vi.fn(() => ({ maybeSingle }));
  const eqUser = vi.fn(() => ({ eq: eqDate }));
  const select = vi.fn(() => ({ eq: eqUser }));

  return {
    auth: {
      getSession: vi.fn().mockResolvedValue({ data: { session }, error: null }),
    },
    functions: {
      invoke: options.invokeImpl ?? vi.fn(),
    },
    from: vi.fn(() => ({ select })),
  } as unknown as SupabaseClient;
}

describe('aiSynthesisService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGetSupabaseClient.mockReturnValue(null);
  });

  it('returns unauthenticated when Supabase client or session is absent (Guest mode)', async () => {
    const resultWithoutClient = await requestAiSynthesis(buildSampleRequest());
    expect(resultWithoutClient).toEqual({
      status: 'unauthenticated',
      synthesis: null,
      provider: null,
      remainingQuota: null,
      errorMessage: null,
    });

    const invoke = vi.fn();
    mockGetSupabaseClient.mockReturnValue(
      createMockSupabaseClient({ accessToken: null, invokeImpl: invoke }),
    );
    const resultWithoutSession = await requestAiSynthesis(buildSampleRequest());
    expect(resultWithoutSession.status).toBe('unauthenticated');
    expect(invoke).not.toHaveBeenCalled();
  });

  it('returns synthesis, provider, and remainingQuota on Edge Function success', async () => {
    const invoke = vi.fn().mockResolvedValue({
      data: {
        synthesis: 'The Fool invites a poised step forward.',
        provider: 'gemini',
        remainingQuota: 4,
      },
      error: null,
    });
    mockGetSupabaseClient.mockReturnValue(
      createMockSupabaseClient({ accessToken: 'jwt-token-abc', invokeImpl: invoke }),
    );

    const result = await requestAiSynthesis(buildSampleRequest());

    expect(invoke).toHaveBeenCalledWith(
      'tarot-interpret',
      expect.objectContaining({
        headers: { Authorization: 'Bearer jwt-token-abc' },
        body: expect.objectContaining({
          readingId: '11111111-1111-4111-8111-111111111111',
          spreadId: 'daily_one',
          locale: 'en',
        }),
      }),
    );
    expect(result).toEqual({
      status: 'success',
      synthesis: 'The Fool invites a poised step forward.',
      provider: 'gemini',
      remainingQuota: 4,
      errorMessage: null,
    });
  });

  it('maps 401 Edge Function error to unauthenticated', async () => {
    const invoke = vi.fn().mockResolvedValue({
      data: null,
      error: {
        name: 'FunctionsHttpError',
        message: 'Edge Function returned a non-2xx status code',
        context: new Response(JSON.stringify({ error: 'UNAUTHORIZED' }), { status: 401 }),
      },
    });
    mockGetSupabaseClient.mockReturnValue(
      createMockSupabaseClient({ accessToken: 'expired-jwt', invokeImpl: invoke }),
    );

    const result = await requestAiSynthesis(buildSampleRequest());
    expect(result.status).toBe('unauthenticated');
    expect(result.synthesis).toBeNull();
  });

  it('maps 429 QUOTA_EXCEEDED error to quota_exceeded with 0 remainingQuota', async () => {
    const invoke = vi.fn().mockResolvedValue({
      data: null,
      error: {
        name: 'FunctionsHttpError',
        message: 'Edge Function returned a non-2xx status code',
        context: new Response(JSON.stringify({ error: 'QUOTA_EXCEEDED', remaining: 0 }), {
          status: 429,
        }),
      },
    });
    mockGetSupabaseClient.mockReturnValue(
      createMockSupabaseClient({ accessToken: 'jwt-valid', invokeImpl: invoke }),
    );

    const result = await requestAiSynthesis(buildSampleRequest());
    expect(result.status).toBe('quota_exceeded');
    expect(result.remainingQuota).toBe(0);
    expect(result.synthesis).toBeNull();
  });

  it('maps network and fetch errors to offline cleanly', async () => {
    const rejectedInvoke = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    mockGetSupabaseClient.mockReturnValue(
      createMockSupabaseClient({ accessToken: 'jwt-valid', invokeImpl: rejectedInvoke }),
    );

    const rejectedResult = await requestAiSynthesis(buildSampleRequest());
    expect(rejectedResult.status).toBe('offline');
    expect(rejectedResult.synthesis).toBeNull();

    const fetchErrorInvoke = vi.fn().mockResolvedValue({
      data: null,
      error: {
        name: 'FunctionsFetchError',
        message: 'Failed to send a request to the Edge Function',
      },
    });
    mockGetSupabaseClient.mockReturnValue(
      createMockSupabaseClient({ accessToken: 'jwt-valid', invokeImpl: fetchErrorInvoke }),
    );

    const fetchErrorResult = await requestAiSynthesis(buildSampleRequest());
    expect(fetchErrorResult.status).toBe('offline');
    expect(fetchErrorResult.synthesis).toBeNull();
  });

  it('reads daily AI quota status when authenticated and returns null when guest or errored', async () => {
    expect(await getDailyAiQuotaStatus()).toBeNull();

    const client = createMockSupabaseClient({
      accessToken: 'jwt-valid',
      userId: 'user-123',
      quotaUsed: 2,
    });
    expect(await getDailyAiQuotaStatus(client)).toEqual({
      remaining: DEFAULT_AI_DAILY_LIMIT - 2,
      limit: DEFAULT_AI_DAILY_LIMIT,
    });

    const erroredClient = createMockSupabaseClient({
      accessToken: 'jwt-valid',
      userId: 'user-123',
      quotaError: new Error('network down'),
    });
    expect(await getDailyAiQuotaStatus(erroredClient)).toBeNull();
  });
});
