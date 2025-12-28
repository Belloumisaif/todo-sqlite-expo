import * as SQLite from "expo-sqlite";

export async function openDatabase() {
  const db = await SQLite.openDatabaseAsync("todo.db");

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT,
      deadline TEXT
    );
  `);

  return db;
}
