import {
  defaultDenoEnvReader,
  normalizePromptInput,
  type AiProviderAdapter,
  type ProviderFactoryOptions,
  type SynthesisPromptInput,
} from './types.ts';

const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';
const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';

interface GeminiCandidatePart {
  readonly text?: string;
}

interface GeminiGenerateContentResponse {
  readonly candidates?: readonly {
    readonly content?: {
      readonly parts?: readonly GeminiCandidatePart[];
    };
  }[];
  readonly error?: {
    readonly message?: string;
  };
}

export function createGeminiProvider(options: ProviderFactoryOptions = {}): AiProviderAdapter {
  const getEnv = options.getEnv ?? defaultDenoEnvReader;
  const fetchFn = options.fetchFn ?? fetch;

  return {
    name: 'gemini',
    async generateSynthesis(promptInput: SynthesisPromptInput): Promise<string> {
      const apiKey = (getEnv('AI_PROVIDER_API_KEY') ?? getEnv('GEMINI_API_KEY') ?? '').trim();
      if (!apiKey) {
        throw new Error('AI_PROVIDER_NOT_CONFIGURED');
      }

      const model =
        (getEnv('GEMINI_MODEL') ?? getEnv('AI_MODEL') ?? DEFAULT_GEMINI_MODEL).trim() ||
        DEFAULT_GEMINI_MODEL;
      const prompt = normalizePromptInput(promptInput);
      const endpoint = `${GEMINI_API_BASE}/${encodeURIComponent(model)}:generateContent`;

      const payload: Record<string, unknown> = {
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt.userPrompt }],
          },
        ],
        generationConfig: {
          temperature: prompt.temperature ?? 0.7,
          maxOutputTokens: prompt.maxTokens ?? 700,
        },
      };

      if (prompt.systemPrompt.trim().length > 0) {
        payload.systemInstruction = {
          parts: [{ text: prompt.systemPrompt }],
        };
      }

      const response = await fetchFn(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`GEMINI_UPSTREAM_ERROR_${response.status}`);
      }

      const data = (await response.json()) as GeminiGenerateContentResponse;
      const parts = data.candidates?.[0]?.content?.parts ?? [];
      const text = parts
        .map((part) => (typeof part.text === 'string' ? part.text : ''))
        .join('')
        .trim();

      if (!text) {
        throw new Error('GEMINI_EMPTY_RESPONSE');
      }

      return text;
    },
  };
}
