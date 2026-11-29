// Pure bounded request policy; a per-call limit is not a durable spending ledger.
export function daemonRequest(query, model, approvedModel, enabled) {
  if (enabled !== "true") throw Error("DAEMON_DISABLED");
  if (typeof model !== "string" || !/^gemini-[a-z0-9.-]+$/.test(model) || model !== approvedModel) throw Error("MODEL_NOT_APPROVED");
  if (typeof query !== "string" || !query.trim() || query.length > 1000) throw Error("INVALID_DAEMON_QUERY");
  return {contents:[{role:"user",parts:[{text:query.trim()}]}], generationConfig:{maxOutputTokens:128, candidateCount:1, temperature:0.2}};
}
export function daemonEndpoint(base) {
  const allowed = "https://generativelanguage.googleapis.com";
  if (base !== allowed && base !== allowed + "/") throw Error("DAEMON_ORIGIN_NOT_APPROVED");
  return allowed;
}
