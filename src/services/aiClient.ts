import { createOpenAI } from '@ai-sdk/openai';
import { createAnthropic } from '@ai-sdk/anthropic';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { generateText } from 'ai';
import { AIProvider } from '../types/chat';
import { getApiKey } from './keyStorage';

function getModel(provider: AIProvider, apiKey: string, modelId: string) {
  switch (provider) {
    case 'openai': return createOpenAI({ apiKey })(modelId);
    case 'anthropic': return createAnthropic({ apiKey })(modelId);
    case 'google': return createGoogleGenerativeAI({ apiKey })(modelId);
  }
}

function sanitize(err: unknown, apiKey: string): string {
  return (err instanceof Error ? err.message : String(err))
    .split(apiKey).join('[REDACTED_KEY]')
    .replace(/(sk-|AIza)[a-zA-Z0-9_-]+/g, '[REDACTED_KEY]')
    .replace(/Bearer\s+[a-zA-Z0-9._-]+/gi, 'Bearer [REDACTED_KEY]');
}

export async function sendPromptToAI(
  provider: AIProvider,
  modelId: string,
  messages: { role: 'user' | 'assistant'; content: string }[],
) {
  const apiKey = await getApiKey(provider);
  if (!apiKey) throw new Error(`API Key untuk ${provider.toUpperCase()} belum diatur.`);
  try {
    const { text } = await generateText({ model: getModel(provider, apiKey, modelId), messages });
    return text;
  } catch (error) {
    const safe = sanitize(error, apiKey);
    console.warn(`[AI Request Failed - ${provider}]`, safe);
    throw new Error(safe);
  }
}
