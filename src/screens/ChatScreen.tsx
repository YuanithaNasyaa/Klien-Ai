import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { AVAILABLE_MODELS } from '../constants/models';
import { C, PROVIDER_COLOR } from '../constants/theme';
import { Message } from '../types/chat';
import { getMessagesByThread, saveMessage, deleteMessage, newId } from '../db/database';
import { sendPromptToAI } from '../services/aiClient';
import MarkdownMessage from '../components/MarkdownMessage';

interface Props { threadId: string; onOpenSettings: () => void; onOpenThreads: () => void; }

export default function ChatScreen({ threadId, onOpenSettings, onOpenThreads }: Props) {
  const [model, setModel] = useState(AVAILABLE_MODELS[0]);
  const [messages, setMessages] = useState<Message[]>(() => getMessagesByThread(threadId));
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const list = useRef<FlatList<Message>>(null);
  const color = PROVIDER_COLOR[model.provider];

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const userMsg: Message = { id: newId(), threadId, role: 'user', content: text, model: model.id, createdAt: Date.now() };
    saveMessage(userMsg);
    const history = [...messages, userMsg];
    setMessages(history);
    setInput('');
    setLoading(true);
    try {
      const reply = await sendPromptToAI(model.provider, model.id,
        history.map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content })));
      const aiMsg: Message = { id: newId(), threadId, role: 'assistant', content: reply, model: model.id, createdAt: Date.now() };
      saveMessage(aiMsg);
      setMessages((prev) => [...prev, aiMsg]);
    } catch (e) {
      // Batalkan pesan yang gagal dan kembalikan ke kotak input
      deleteMessage(userMsg.id);
      setMessages(messages);
      setInput(text);
      Alert.alert('Gagal mengirim', e instanceof Error ? e.message : 'Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: Message }) => {
    const option = AVAILABLE_MODELS.find((m) => m.id === item.model);
    if (item.role === 'user') {
      return <View style={[s.bubble, s.user]}><Text selectable style={s.userText}>{item.content}</Text></View>;
    }
    return (
      <View style={[s.bubble, s.ai, { borderLeftColor: option ? PROVIDER_COLOR[option.provider] : C.muted }]}>
        <Text style={s.badge}>{option?.label ?? item.model}</Text>
        <MarkdownMessage content={item.content} />
      </View>
    );
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <View style={s.header}>
        <View style={s.row}>
          <TouchableOpacity onPress={onOpenThreads}><Text style={s.link}>Riwayat</Text></TouchableOpacity>
          <TouchableOpacity onPress={onOpenSettings}><Text style={s.link}>API Keys</Text></TouchableOpacity>
        </View>
        <View style={s.pills}>
          {AVAILABLE_MODELS.map((m) => {
            const on = m.id === model.id;
            return (
              <TouchableOpacity key={m.id} disabled={loading} onPress={() => setModel(m)}
                style={[s.pill, on && { backgroundColor: PROVIDER_COLOR[m.provider] }]}>
                <Text style={{ fontSize: 12, fontWeight: '600', color: on ? '#FFF' : C.muted }}>{m.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      <FlatList ref={list} data={messages} keyExtractor={(m) => m.id} renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        onContentSizeChange={() => list.current?.scrollToEnd({ animated: true })}
        ListEmptyComponent={<Text style={s.empty}>Pilih model di atas, lalu tulis pesan pertama.</Text>} />
      {loading && (
        <View style={s.loading}>
          <ActivityIndicator color={color} /><Text style={{ color: C.muted }}>{model.label} sedang menjawab</Text>
        </View>
      )}
      <View style={s.inputRow}>
        <TextInput style={s.input} value={input} onChangeText={setInput} multiline editable={!loading}
          placeholder={`Tanya ${model.label}`} placeholderTextColor={C.muted} />
        <TouchableOpacity onPress={send} disabled={loading || !input.trim()}
          style={[s.send, { backgroundColor: color, opacity: loading || !input.trim() ? 0.4 : 1 }]}>
          <Text style={{ color: '#FFF', fontWeight: '600' }}>Kirim</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  header: { backgroundColor: C.card, padding: 12, borderBottomWidth: 1, borderColor: C.line, gap: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  link: { color: C.ink, fontWeight: '600', padding: 4 },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16, backgroundColor: C.bg },
  bubble: { marginBottom: 12, padding: 12, borderRadius: 14 },
  user: { alignSelf: 'flex-end', maxWidth: '85%', backgroundColor: C.ink },
  userText: { color: '#FFF', fontSize: 15, lineHeight: 21 },
  ai: { alignSelf: 'stretch', backgroundColor: C.card, borderLeftWidth: 4 },
  badge: { color: C.muted, fontSize: 12, marginBottom: 4 },
  empty: { color: C.muted, textAlign: 'center', marginTop: 80 },
  loading: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingBottom: 8 },
  inputRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, padding: 12, backgroundColor: C.card },
  input: { flex: 1, maxHeight: 120, minHeight: 42, backgroundColor: C.bg, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, color: C.ink },
  send: { height: 42, borderRadius: 21, paddingHorizontal: 18, justifyContent: 'center' },
});
