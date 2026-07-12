import * as SQLite from 'expo-sqlite';
import type { PracticeSession, VocabBook } from '@/types/models';

let db: SQLite.SQLiteDatabase | null = null;
const database = async () => {
  if (!db) db = await SQLite.openDatabaseAsync('daneojang.db');
  return db;
};
export async function initializeDatabase() {
  const connection = await database();
  await connection.execAsync(`PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS books (id TEXT PRIMARY KEY NOT NULL, payload TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY NOT NULL, payload TEXT NOT NULL, finished_at TEXT NOT NULL);`);
}
export async function loadBooks(): Promise<VocabBook[]> {
  const connection = await database();
  const rows = await connection.getAllAsync<{ payload: string }>('SELECT payload FROM books ORDER BY updated_at DESC');
  return rows.map((row) => JSON.parse(row.payload) as VocabBook);
}
export async function saveBook(book: VocabBook) { const connection = await database(); await connection.runAsync('INSERT OR REPLACE INTO books (id, payload, updated_at) VALUES (?, ?, ?)', book.id, JSON.stringify(book), book.updatedAt); }
export async function removeBook(bookId: string) { const connection = await database(); await connection.runAsync('DELETE FROM books WHERE id = ?', bookId); }
export async function saveSession(session: PracticeSession) { const connection = await database(); await connection.runAsync('INSERT OR REPLACE INTO sessions (id, payload, finished_at) VALUES (?, ?, ?)', session.id, JSON.stringify(session), session.finishedAt); }
export async function exportBooks() { return JSON.stringify({ version: 1, books: await loadBooks() }, null, 2); }
export async function importBooks(serialized: string) { const parsed: unknown = JSON.parse(serialized); if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as { books?: unknown }).books)) throw new Error('INVALID_FILE'); for (const item of (parsed as { books: VocabBook[] }).books) await saveBook(item); }
export async function clearAllData() { const connection = await database(); await connection.execAsync('DELETE FROM books; DELETE FROM sessions;'); }
