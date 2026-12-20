import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool, getSchema } from "./db.js";
import { generateSql } from "./llm.js";
import { validateReadOnlySql } from "./sqlSafety.js";

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "QueryFlow API" }));

app.get("/api/schema", async (_req, res) => {
  try { res.json({ schema: await getSchema() }); }
  catch (error) { res.status(500).json({ error: error.message }); }
});

app.post("/api/query", async (req, res) => {
  try {
    const question = String(req.body?.question || "").trim();
    if (!question || question.length > 500) {
      return res.status(400).json({ error: "Enter a question of 1–500 characters." });
    }
    const schema = await getSchema();
    const generated = await generateSql(question, schema);
    const sql = validateReadOnlySql(generated);
    const [rows, fields] = await pool.query({ sql, timeout: 10000 });
    res.json({ question, sql, rows, columns: fields.map(f => f.name), rowCount: rows.length });
  } catch (error) {
    res.status(400).json({ error: error.message || "Unable to process the question." });
  }
});

const port = Number(process.env.PORT || 5000);
const server = app.listen(port, () => console.log(`QueryFlow API running at http://localhost:${port}`));

async function shutdown() {
  server.close();
  await pool.end();
  process.exit(0);
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
