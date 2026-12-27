import * as SecureStore from 'expo-secure-store';
import { AIProvider } from '../types/chat';

const name = (p: AIProvider) => `api_key_${p}`;
export const saveApiKey = (p: AIProvider, key: string) => SecureStore.setItemAsync(name(p), key.trim());
export const getApiKey = (p: AIProvider) => SecureStore.getItemAsync(name(p));
export const deleteApiKey = (p: AIProvider) => SecureStore.deleteItemAsync(name(p));
