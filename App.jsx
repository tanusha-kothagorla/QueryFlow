import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const examples = [
  "Which products have fewer than 10 items in stock?",
  "Show total orders by status.",
  "List the five most expensive products.",
  "Show each customer's order details."
];

export default function App() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [schema, setSchema] = useState({});
  const [apiStatus, setApiStatus] = useState("checking");
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("queryflow-history") || "[]"); }
    catch { return []; }
  });

  useEffect(() => {
    fetch(`${API}/api/health`)
      .then(r => { if (!r.ok) throw new Error("API unavailable"); return r.json(); })
      .then(() => setApiStatus("online"))
      .catch(() => setApiStatus("offline"));

    fetch(`${API}/api/schema`)
      .then(r => { if (!r.ok) throw new Error("Could not load database schema"); return r.json(); })
      .then(d => setSchema(d.schema || {}))
      .catch(() => setSchema({}));
  }, []);

  async function runQuery(e) {
    e?.preventDefault();
    if (!question.trim() || loading) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch(`${API}/api/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question.trim() })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Request failed");
      setResult(data);
      const next = [{ question: question.trim(), at: new Date().toISOString() }, ...history].slice(0, 8);
      setHistory(next);
      localStorage.setItem("queryflow-history", JSON.stringify(next));
    } catch (err) {
      setError(err.message || "Unable to reach the QueryFlow API.");
    } finally {
      setLoading(false);
    }
  }

  return <main className="shell">
    <header>
      <div className="mark">Q</div>
      <div><h1>QueryFlow</h1><p>Ask your database in plain English.</p></div>
      <span className={`tag ${apiStatus}`}>{apiStatus === "online" ? "API connected" : apiStatus === "offline" ? "API offline" : "Connecting…"}</span>
    </header>

    <section className="hero">
      <p className="eyebrow">NATURAL LANGUAGE DATABASE ASSISTANT</p>
      <h2>Turn questions into SQL.</h2>
      <p className="muted">Describe what you need. QueryFlow uses your database schema to generate and run a read-only SQL query.</p>
      <form onSubmit={runQuery}>
        <textarea value={question} onChange={e => setQuestion(e.target.value)}
          placeholder="e.g. Which products have fewer than 10 items in stock?" rows="3" maxLength="500" />
        <div className="form-bottom">
          <small>{question.length}/500 characters</small>
          <button disabled={loading || !question.trim()}>{loading ? "Working…" : "Generate & run query →"}</button>
        </div>
      </form>
      <div className="examples"><span>TRY:</span>{examples.map(x =>
        <button type="button" className="example" key={x} onClick={() => setQuestion(x)}>{x}</button>
      )}</div>
    </section>

    {apiStatus === "offline" && <div className="notice">The backend is not responding. Start the server in a terminal, then refresh this page.</div>}
    {error && <div className="error" role="alert">{error}</div>}

    {result && <section className="panel">
      <div className="panel-head"><h3>Generated SQL</h3><span>{result.rowCount} rows</span></div>
      <pre>{result.sql}</pre>
      <div className="panel-head"><h3>Query results</h3></div>
      {result.rows?.length ? <div className="table-wrap"><table>
        <thead><tr>{result.columns.map(c => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>{result.rows.map((row, i) => <tr key={i}>
          {result.columns.map(c => <td key={c}>{String(row[c] ?? "")}</td>)}
        </tr>)}</tbody>
      </table></div> : <p className="muted">No rows returned.</p>}
    </section>}

    <div className="columns">
      <section className="panel"><h3>Database schema</h3>
        {Object.keys(schema).length ? Object.entries(schema).map(([table, cols]) =>
          <div className="schema" key={table}><strong>{table}</strong>
            <p>{cols.map(c => `${c.name} (${c.type})`).join(" · ")}</p>
          </div>
        ) : <p className="muted">Schema appears here after the API connects to MySQL.</p>}
      </section>
      <section className="panel"><h3>Recent questions</h3>
        {history.length ? history.map((h, i) =>
          <button type="button" className="history" key={`${h.at}-${i}`} onClick={() => setQuestion(h.question)}>{h.question}</button>
        ) : <p className="muted">Your recent questions will appear here.</p>}
      </section>
    </div>
    <footer>QueryFlow · Read-only SQL generation · Demo project — review queries before use.</footer>
  </main>;
}
