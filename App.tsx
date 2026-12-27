import React, { useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { initDatabase, getThreads, createThread } from './src/db/database';
import ChatScreen from './src/screens/ChatScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import ThreadsScreen from './src/screens/ThreadsScreen';
import { C } from './src/constants/theme';

initDatabase();

export default function App() {
  const [threadId, setThreadId] = useState(() => getThreads()[0]?.id ?? createThread());
  const [page, setPage] = useState<'chat' | 'settings' | 'threads'>('chat');
  const open = (id: string) => { setThreadId(id); setPage('chat'); };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
        {page === 'chat' && (
          <ChatScreen key={threadId} threadId={threadId}
            onOpenSettings={() => setPage('settings')} onOpenThreads={() => setPage('threads')} />
        )}
        {page === 'settings' && <SettingsScreen onBack={() => setPage('chat')} />}
        {page === 'threads' && <ThreadsScreen activeId={threadId} onOpen={open} />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
