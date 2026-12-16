import {
  defaultDenoEnvReader,
  normalizePromptInput,
  type AiProviderAdapter,
  type ProviderFactoryOptions,
  type SynthesisPromptInput,
} from './types.ts';

const DEFAULT_OPENAI_BASE_URL = 'https://api.openai.com/v1';
const DEFAULT_OPENAI_MODEL = 'gpt-4o-mini';

interface OpenAiChatCompletionResponse {
  readonly choices?: readonly {
    readonly message?: {
      readonly content?: string | null;
    };
  }[];
}

export function createOpenAiCompatibleProvider(
  options: ProviderFactoryOptions = {},
): AiProviderAdapter {
  const getEnv = options.getEnv ?? defaultDenoEnvReader;
  const fetchFn = options.fetchFn ?? fetch;

  return {
    name: 'openai_compatible',
    async generateSynthesis(promptInput: SynthesisPromptInput): Promise<string> {
      const apiKey = (getEnv('AI_PROVIDER_API_KEY') ?? getEnv('OPENAI_API_KEY') ?? '').trim();
      if (!apiKey) {
        throw new Error('AI_PROVIDER_NOT_CONFIGURED');
      }

      const baseUrl =
        (
          getEnv('OPENAI_BASE_URL') ??
          getEnv('AI_PROVIDER_BASE_URL') ??
          DEFAULT_OPENAI_BASE_URL
        ).trim() || DEFAULT_OPENAI_BASE_URL;

      const model =
        (getEnv('OPENAI_MODEL') ?? getEnv('AI_MODEL') ?? DEFAULT_OPENAI_MODEL).trim() ||
        DEFAULT_OPENAI_MODEL;

      const prompt = normalizePromptInput(promptInput);
      const messages: Array<{ role: 'system' | 'user'; content: string }> = [];

      if (prompt.systemPrompt.trim().length > 0) {
        messages.push({ role: 'system', content: prompt.systemPrompt });
      }
      messages.push({ role: 'user', content: prompt.userPrompt });

      const endpoint = `${baseUrl.replace(/\/+$/, '')}/chat/completions`;
      const response = await fetchFn(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: prompt.temperature ?? 0.7,
          max_tokens: prompt.maxTokens ?? 700,
        }),
      });

      if (!response.ok) {
        throw new Error(`OPENAI_COMPATIBLE_UPSTREAM_ERROR_${response.status}`);
      }

      const data = (await response.json()) as OpenAiChatCompletionResponse;
      const content = data.choices?.[0]?.message?.content?.trim() ?? '';
      if (!content) {
        throw new Error('OPENAI_COMPATIBLE_EMPTY_RESPONSE');
      }

      return content;
    },
  };
}
