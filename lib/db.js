import Database from 'better-sqlite3';
import path from 'path';

// Путь к БД настраивается через переменную окружения DATABASE_PATH,
// по умолчанию — dev.db в корне проекта.
const DB_PATH = process.env.DATABASE_PATH || path.join(process.cwd(), 'dev.db');

// better-sqlite3 — синхронный драйвер, соединение можно держать открытым.
// В dev-режиме Next.js перезагружает модули при HMR, поэтому кэшируем
// соединение в globalThis, чтобы не открывать новый дескриптор каждый раз.
const globalForDb = globalThis;

function createConnection() {
  return new Database(DB_PATH);
}

export function getDb() {
  if (!globalForDb.__nextClinicDb) {
    globalForDb.__nextClinicDb = createConnection();
  }
  return globalForDb.__nextClinicDb;
}
