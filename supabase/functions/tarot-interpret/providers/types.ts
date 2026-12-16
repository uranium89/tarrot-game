export type AiLocale = 'en' | 'vi';

export interface StructuredSynthesisPrompt {
  readonly systemPrompt: string;
  readonly userPrompt: string;
  readonly locale?: AiLocale;
  readonly maxTokens?: number;
  readonly temperature?: number;
}

export type SynthesisPromptInput = string | StructuredSynthesisPrompt;

export interface AiProviderAdapter {
  readonly name: string;
  generateSynthesis(prompt: SynthesisPromptInput): Promise<string>;
}

export type EnvReader = (key: string) => string | undefined;

export interface ProviderFactoryOptions {
  readonly getEnv?: EnvReader;
  readonly fetchFn?: typeof fetch;
}

export function defaultDenoEnvReader(key: string): string | undefined {
  const maybeDeno = (
    globalThis as {
      Deno?: { env?: { get?: (name: string) => string | undefined } };
    }
  ).Deno;
  return maybeDeno?.env?.get?.(key);
}

export function normalizePromptInput(prompt: SynthesisPromptInput): StructuredSynthesisPrompt {
  if (typeof prompt === 'string') {
    return {
      systemPrompt: '',
      userPrompt: prompt,
    };
  }
  return prompt;
}
