const { createHash } = require("node:crypto");
const { cosmosStore } = require("./cosmos");
const categories = ["Flights","Accommodation","Food","Transport","Activities","Other"];
const MAX = 100000000;
const LIMIT = 100;
const money = (v, zero = false) => Number.isSafeInteger(v) && v >= (zero ? 0 : 1) && v <= MAX;
const string = (s, max) => typeof s === "string" && s.trim().length > 0 && s.trim().length <= max;
const validDate = (v) => {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(v + "T00:00:00Z");
  return !Number.isNaN(+d) && d.toISOString().slice(0,10) === v;
};
function validate(body) {
  if (!body || !string(body.trip?.title,80) || !money(body.trip?.budgetCents,true) ||
      !Array.isArray(body.expenses) || body.expenses.length > LIMIT) return null;
  if (body.revision !== null && (typeof body.revision !== "string" || !/^"[\w-]{1,120}"$/.test(body.revision))) return null;
  const ids = new Set();
  const expenses = [];
  for (const row of body.expenses) {
    if (!row || typeof row.id !== "string" || !/^[a-f0-9-]{36}$/.test(row.id) ||
        ids.has(row.id) || !string(row.label,80) || !validDate(row.date) ||
        !categories.includes(row.category) || !money(row.cents)) return null;
    ids.add(row.id);
    expenses.push({id:row.id,label:row.label.trim(),date:row.date,category:row.category,cents:row.cents});
  }
  return {trip:{title:body.trip.title.trim(),budgetCents:body.trip.budgetCents},expenses};
}
function identify(headers) {
  try {
    const principal = JSON.parse(Buffer.from(headers["x-ms-client-principal"], "base64").toString("utf8"));
    if (!principal.userRoles?.includes("authenticated") ||
        !["github","aad"].includes(principal.identityProvider) || !string(principal.userId,256)) return null;
    return createHash("sha256").update(principal.identityProvider+"\n"+principal.userId).digest("hex");
  } catch { return null; }
}
function makeHandler(getStore) {
  return async function (context, req) {
    const respond = (status, body) => { context.res = {status,body,headers:{"Content-Type":"application/json","Cache-Control":"private, no-store"}}; };
    const owner = identify(req.headers || {});
    if (!owner) return respond(401,{error:"Sign in to access your budget."});
    if (!["GET","PUT"].includes(req.method)) return respond(405,{error:"Method not allowed."});
    try {
      if (req.method === "GET") return respond(200, (await getStore().get(owner)) ||
        {trip:{title:"My family trip",budgetCents:0},expenses:[],revision:null});
      if ((req.headers?.["content-type"] || "").split(";")[0].trim().toLowerCase() !== "application/json")
        return respond(415,{error:"Send application/json."});
      let input = req.body;
      if (typeof input === "string") {
        if (input.length > 50000) return respond(413,{error:"Budget is too large."});
        try { input = JSON.parse(input); } catch { return respond(400,{error:"Invalid JSON."}); }
      }
      const doc = validate(input);
      if (!doc) return respond(400,{error:"Check your trip title, amounts, dates and spending categories. Limit: 100 expenses."});
      const saved = await getStore().save(owner,doc,input.revision);
      if (saved.conflict) return respond(409,{error:"This budget changed in another tab. Reload before saving again."});
      return respond(200,saved);
    } catch (error) {
      context.log?.error?.("Budget store unavailable");
      return respond(503,{error:"Budget storage unavailable. Check Azure settings or try again."});
    }
  };
}
module.exports = makeHandler(() => cosmosStore(process.env.COSMOS_ENDPOINT,process.env.COSMOS_KEY));
module.exports.makeHandler = makeHandler;
