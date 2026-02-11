import "dotenv/config";
import path from "path";
import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

// Prisma 7 requires a driver adapter for SQLite; pass a non-empty options object.
// Resolve DB path the same way Prisma CLI does: file:./dev.db => cwd/dev.db
const dbUrl = process.env.DATABASE_URL?.trim() || "file:./dev.db";
const dbFile = dbUrl.replace(/^file:/i, "").trim() || "dev.db";
const dbPath = path.isAbsolute(dbFile)
  ? dbFile
  : path.resolve(process.cwd(), dbFile);
const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` });
const prisma = new PrismaClient({ adapter });

export default prisma;

