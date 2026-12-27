import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, TextInput, Button, Alert } from 'react-native';
import { AIProvider } from '../types/chat';
import { saveApiKey, getApiKey, deleteApiKey } from '../services/keyStorage';
import { C, PROVIDER_COLOR } from '../constants/theme';

const PROVIDERS: [AIProvider, string][] = [['openai', 'OpenAI'], ['anthropic', 'Anthropic'], ['google', 'Google Gemini']];

function KeyRow({ provider, label }: { provider: AIProvider; label: string }) {
  const [value, setValue] = useState('');
  const [saved, setSaved] = useState(false);
  useEffect(() => { getApiKey(provider).then((k) => setSaved(!!k)); }, [provider]);

  const save = async () => {
    try { await saveApiKey(provider, value); setValue(''); setSaved(true); }
    catch { Alert.alert('Gagal menyimpan', 'Kunci tidak tersimpan. Coba lagi.'); }
  };
  const remove = async () => { await deleteApiKey(provider); setSaved(false); };

  return (
    <View style={{ backgroundColor: C.card, padding: 12, borderRadius: 12, borderLeftWidth: 4, borderLeftColor: PROVIDER_COLOR[provider], gap: 8 }}>
      <Text style={{ color: C.ink, fontWeight: '700' }}>{label}: {saved ? 'tersimpan' : 'belum diatur'}</Text>
      <TextInput value={value} onChangeText={setValue} secureTextEntry autoCapitalize="none" autoCorrect={false}
        placeholder="Tempel API key" placeholderTextColor={C.muted}
        style={{ borderWidth: 1, borderColor: C.line, borderRadius: 8, padding: 10, color: C.ink }} />
      <Button title="Simpan kunci" onPress={save} disabled={!value.trim()} />
      {saved && <Button title="Hapus kunci" color="#B42318" onPress={remove} />}
    </View>
  );
}

export default function SettingsScreen({ onBack }: { onBack: () => void }) {
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }} keyboardShouldPersistTaps="handled">
      <Button title="Kembali ke obrolan" onPress={onBack} />
      {PROVIDERS.map(([p, l]) => <KeyRow key={p} provider={p} label={l} />)}
    </ScrollView>
  );
}
