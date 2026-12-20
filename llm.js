export async function generateSql(question, schema) {
  if (!process.env.LLM_API_KEY) {
    throw new Error("LLM_API_KEY is missing. Add it to server/.env.");
  }
  const base = (process.env.LLM_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const response = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.LLM_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: process.env.LLM_MODEL || "gpt-4o-mini",
      temperature: 0,
      messages: [
        { role: "system", content:
          "You generate MySQL 8 read-only SQL. Use only the supplied schema. " +
          "Return only one SQL query, without markdown. Never generate INSERT, UPDATE, DELETE, DDL, " +
          "stored procedures, file access, or multiple statements. Limit results to 100 rows unless aggregation is used."
        },
        { role: "user", content: `Schema:\n${JSON.stringify(schema, null, 2)}\n\nQuestion: ${question}` }
      ]
    })
  });
  let data;
  try { data = await response.json(); }
  catch { throw new Error("The language-model service returned an unreadable response."); }
  if (!response.ok) throw new Error(data.error?.message || "LLM request failed.");
  return data.choices?.[0]?.message?.content?.trim() || "";
}
