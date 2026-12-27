import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Button, Alert } from 'react-native';
import { getThreads, createThread, deleteThread } from '../db/database';
import { C } from '../constants/theme';

export default function ThreadsScreen({ activeId, onOpen }: { activeId: string; onOpen: (id: string) => void }) {
  const [threads, setThreads] = useState(getThreads);

  const confirmDelete = (id: string) => Alert.alert('Hapus obrolan?', 'Semua pesannya ikut terhapus.', [
    { text: 'Batal', style: 'cancel' },
    { text: 'Hapus', style: 'destructive', onPress: () => {
      deleteThread(id);
      if (id === activeId) onOpen(getThreads()[0]?.id ?? createThread());
      else setThreads(getThreads());
    } },
  ]);

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Button title="Obrolan baru" onPress={() => onOpen(createThread())} />
      <FlatList data={threads} keyExtractor={(t) => t.id} renderItem={({ item }) => (
        <TouchableOpacity onPress={() => onOpen(item.id)} onLongPress={() => confirmDelete(item.id)}
          style={{ backgroundColor: C.card, padding: 14, borderRadius: 10, marginBottom: 8 }}>
          <Text style={{ color: C.ink, fontWeight: item.id === activeId ? '700' : '400' }}>{item.title}</Text>
        </TouchableOpacity>
      )} />
      <Text style={{ color: C.muted }}>Tekan lama untuk menghapus obrolan.</Text>
    </View>
  );
}
