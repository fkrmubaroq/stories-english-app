import fs from "node:fs/promises";
import path from "node:path";
import dotenv from "dotenv";
import mysql from "mysql2/promise";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const sqlFilePath = path.resolve(process.cwd(), "sql/schema.sql");

const run = async (): Promise<void> => {
  const sql = await fs.readFile(sqlFilePath, "utf8");
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME ?? "stories_english",
    multipleStatements: true
  });

  try {
    await connection.query(sql);
    console.log("Migration completed.");
  } finally {
    await connection.end();
  }
};

run().catch((error) => {
  console.error("Migration failed:", error);
  process.exit(1);
});
