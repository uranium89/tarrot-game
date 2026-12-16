import { createGeminiProvider } from './geminiProvider.ts';
import { createOpenAiCompatibleProvider } from './openaiCompatibleProvider.ts';
import {
  defaultDenoEnvReader,
  type AiProviderAdapter,
  type ProviderFactoryOptions,
} from './types.ts';

export type {
  AiLocale,
  AiProviderAdapter,
  EnvReader,
  ProviderFactoryOptions,
  StructuredSynthesisPrompt,
  SynthesisPromptInput,
} from './types.ts';
export { createGeminiProvider } from './geminiProvider.ts';
export { createOpenAiCompatibleProvider } from './openaiCompatibleProvider.ts';

export function selectAiProviderAdapter(options: ProviderFactoryOptions = {}): AiProviderAdapter {
  const getEnv = options.getEnv ?? defaultDenoEnvReader;
  const rawProvider = (getEnv('AI_PROVIDER') ?? '').trim().toLowerCase();

  if (
    rawProvider === 'openai' ||
    rawProvider === 'openai_compatible' ||
    rawProvider === 'openai-compatible'
  ) {
    return createOpenAiCompatibleProvider(options);
  }

  // Default & safe fallback when AI_PROVIDER is unset, 'gemini', or unrecognized.
  return createGeminiProvider(options);
}
