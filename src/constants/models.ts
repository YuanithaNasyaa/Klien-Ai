import { AIProvider } from '../types/chat';

export interface ModelOption { id: string; label: string; provider: AIProvider; }

// Ganti di sini jika ada model baru atau model lama dipensiunkan
export const AVAILABLE_MODELS: ModelOption[] = [
  { id: 'gpt-6.2-sol', label: 'GPT-6.2 Sol', provider: 'openai' },
  { id: 'claude-sonnet-5-6', label: 'Claude Sonnet 5.6', provider: 'anthropic' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini Flash Lite', provider: 'google' },
];
