import * as SQLite from 'expo-sqlite';
import { Message, Thread } from '../types/chat';

const db = SQLite.openDatabaseSync('ai_client.db');
export const newId = () => `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

export function initDatabase() {
  db.execSync(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS threads (
      id TEXT PRIMARY KEY NOT NULL, title TEXT NOT NULL, updatedAt INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY NOT NULL, threadId TEXT NOT NULL, role TEXT NOT NULL,
      content TEXT NOT NULL, model TEXT NOT NULL, createdAt INTEGER NOT NULL,
      FOREIGN KEY (threadId) REFERENCES threads(id) ON DELETE CASCADE
    );
  `);
}

export const getThreads = () => db.getAllSync<Thread>('SELECT * FROM threads ORDER BY updatedAt DESC');

export function createThread(): string {
  const id = newId();
  db.runSync('INSERT INTO threads VALUES (?, ?, ?)', [id, 'Obrolan baru', Date.now()]);
  return id;
}

export const deleteThread = (id: string) => db.runSync('DELETE FROM threads WHERE id = ?', [id]);
export const deleteMessage = (id: string) => db.runSync('DELETE FROM messages WHERE id = ?', [id]);

export function saveMessage(m: Message) {
  db.runSync(
    'INSERT INTO messages (id, threadId, role, content, model, createdAt) VALUES (?, ?, ?, ?, ?, ?)',
    [m.id, m.threadId, m.role, m.content, m.model, m.createdAt],
  );
  db.runSync('UPDATE threads SET updatedAt = ? WHERE id = ?', [m.createdAt, m.threadId]);
  if (m.role === 'user') {
    db.runSync("UPDATE threads SET title = ? WHERE id = ? AND title = 'Obrolan baru'",
      [m.content.slice(0, 40), m.threadId]);
  }
}

export const getMessagesByThread = (threadId: string) =>
  db.getAllSync<Message>('SELECT * FROM messages WHERE threadId = ? ORDER BY createdAt ASC', [threadId]);
