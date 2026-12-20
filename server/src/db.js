import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "queryflow",
  waitForConnections: true,
  connectionLimit: 5,
  multipleStatements: false
});

export async function getSchema() {
  const [tables] = await pool.query(
    `SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_TYPE = 'BASE TABLE'`
  );
  const schema = {};
  for (const row of tables) {
    const [columns] = await pool.query(
      `SELECT COLUMN_NAME, DATA_TYPE FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?`,
      [row.TABLE_NAME]
    );
    schema[row.TABLE_NAME] = columns.map(c => ({ name: c.COLUMN_NAME, type: c.DATA_TYPE }));
  }
  return schema;
}
