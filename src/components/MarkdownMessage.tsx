import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import Markdown, { MarkdownIt } from 'react-native-markdown-display';
import * as Clipboard from 'expo-clipboard';
import { C } from '../constants/theme';

const mono = Platform.OS === 'ios' ? 'Menlo' : 'monospace';
const parser = MarkdownIt({ typographer: true, linkify: true });

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await Clipboard.setStringAsync(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <View style={{ backgroundColor: '#1E293B', borderRadius: 8, marginVertical: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 8 }}>
        <Text style={{ color: '#94A3B8', fontSize: 12 }}>{language || 'kode'}</Text>
        <TouchableOpacity onPress={copy} hitSlop={10}>
          <Text style={{ color: '#FFF', fontSize: 12 }}>{copied ? 'Tersalin' : 'Salin'}</Text>
        </TouchableOpacity>
      </View>
      <Text selectable style={{ color: '#F1F5F9', fontFamily: mono, fontSize: 13, padding: 10 }}>{code}</Text>
    </View>
  );
}

const block = (node: any) => (
  <CodeBlock key={node.key} code={node.content.replace(/\n$/, '')} language={node.sourceInfo || ''} />
);

export default function MarkdownMessage({ content }: { content: string }) {
  return (
    <Markdown markdownit={parser} rules={{ fence: block, code_block: block }}
      style={{ body: { color: C.ink, fontSize: 15, lineHeight: 22 }, code_inline: { fontFamily: mono } }}>
      {content}
    </Markdown>
  );
}
