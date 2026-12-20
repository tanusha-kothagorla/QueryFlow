export function validateReadOnlySql(sql) {
  if (typeof sql !== "string" || !sql.trim()) {
    throw new Error("The model did not return a SQL query.");
  }
  const cleaned = sql.trim().replace(/```(?:sql)?/gi, "").replace(/```/g, "").trim();
  const withoutTrailingSemicolon = cleaned.replace(/;+\s*$/, "");
  if (withoutTrailingSemicolon.includes(";")) {
    throw new Error("Only one SQL statement is allowed.");
  }
  if (!/^(SELECT|WITH)\b/i.test(withoutTrailingSemicolon)) {
    throw new Error("Only read-only SELECT queries are allowed.");
  }
  if (/\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|TRUNCATE|REPLACE|GRANT|REVOKE|CALL|LOAD_FILE|INTO\s+OUTFILE)\b/i.test(withoutTrailingSemicolon)) {
    throw new Error("The query contains a prohibited SQL operation.");
  }
  return withoutTrailingSemicolon;
}
