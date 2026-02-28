import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

// 数据目录：本地默认 ./data，部署时可通过环境变量 DATA_DIR 指向挂载卷
const dataDir = process.env.DATA_DIR || path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

// SQLite 文件路径
const dbPath = path.join(dataDir, "app.db");
const db = new Database(dbPath);

// 初始化表
db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

export type MessageRow = {
  id: number;
  content: string;
  created_at: string;
};

export function listMessages(): MessageRow[] {
  return db
    .prepare("SELECT id, content, created_at FROM messages ORDER BY id DESC LIMIT 50")
    .all() as MessageRow[];
}

export function addMessage(content: string): number {
  const stmt = db.prepare("INSERT INTO messages (content, created_at) VALUES (?, ?)");
  const info = stmt.run(content, new Date().toISOString());
  return Number(info.lastInsertRowid);
}
