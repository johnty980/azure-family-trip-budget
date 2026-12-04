const { createHmac } = require("node:crypto");
const collection = "dbs/tripbudget/colls/budgets";
const item = collection + "/docs/budget";
function token(method, link, date, key) {
  const message = method.toLowerCase() + "\ndocs\n" + link + "\n" + date.toLowerCase() + "\n\n";
  const sig = createHmac("sha256", Buffer.from(key, "base64")).update(message).digest("base64");
  return encodeURIComponent("type=master&ver=1.0&sig=" + sig);
}
function cosmosStore(endpoint, key, request = fetch) {
  const url = new URL(endpoint || "");
  if (url.protocol !== "https:" || !/^[a-z0-9-]+\.documents\.azure\.com$/.test(url.hostname) ||
      url.username || url.password || url.port || !key) throw new Error("Database settings invalid.");
  async function call(method, ownerId, doc, revision) {
    const create = method === "POST";
    const date = new Date().toUTCString();
    const headers = {
      "x-ms-date": date, "x-ms-version": "2018-12-31",
      "x-ms-documentdb-partitionkey": JSON.stringify([ownerId]),
      authorization: token(method, create ? collection : item, date, key),
    };
    if (doc) headers["content-type"] = "application/json";
    if (revision) headers["if-match"] = revision;
    const res = await request(new URL("/" + (create ? collection + "/docs" : item), url.origin), {
      method, headers, body: doc ? JSON.stringify({ ...doc, id: "budget", ownerId }) : undefined,
      signal: AbortSignal.timeout(9000), redirect: "error",
    });
    if (method === "GET" && res.status === 404) {
      // Cosmos uses 404 both for a missing item and for a missing database/container.
      // A read of the container confirms setup, without treating a misnamed container as empty.
      const check = await request(new URL("/" + collection, url.origin), {
        headers: {"x-ms-date":date,"x-ms-version":"2018-12-31",
          authorization: encodeURIComponent("type=master&ver=1.0&sig=" + createHmac("sha256",Buffer.from(key,"base64"))
            .update("get\ncolls\n"+collection+"\n"+date.toLowerCase()+"\n\n").digest("base64"))},
        signal: AbortSignal.timeout(9000), redirect:"error",
      });
      if (check.ok) return null;
      throw new Error("Database container status " + check.status);
    }
    if (res.status === 409 || res.status === 412) return { conflict: true };
    if (!res.ok) throw new Error("Cosmos status " + res.status);
    const saved = await res.json();
    const etag = res.headers.get("etag") || saved._etag;
    if (!etag) throw new Error("Database revision unavailable.");
    return { trip: saved.trip, expenses: saved.expenses, revision: etag };
  }
  return { get: (owner) => call("GET", owner), save: (owner, doc, revision) =>
    call(revision ? "PUT" : "POST", owner, doc, revision) };
}
module.exports = { cosmosStore, token };
