const test = require("node:test");
const assert = require("node:assert/strict");
const { makeHandler } = require("../api/budget");
const { cosmosStore } = require("../api/budget/cosmos");
const memory = require("../tools/memory.cjs");
const fixture = {trip:{title:"Test trip",budgetCents:300000}, expenses:[{
  id:"30bd4659-21dc-4703-909e-83a89ded01f2",label:"Hotel",date:"2026-12-01",category:"Accommodation",cents:48050}],
  revision:null};
function session(user,provider="aad") {
  return user ? Buffer.from(JSON.stringify({identityProvider:provider,userId:user,userRoles:["authenticated"]})).toString("base64") : "";
}
function setup() {
  const data=memory(), handle=makeHandler(()=>data);
  return async (method,user,body,media="application/json")=>{
    const ctx={}; await handle(ctx,{method,headers:{"x-ms-client-principal":session(user),"content-type":media},body});
    return ctx.res;
  };
}
test("anonymous access is blocked",async ()=> {
  const call=setup();
  assert.equal((await call("GET")).status,401);
  assert.equal((await call("PUT",null,fixture)).status,401);
});
test("Microsoft and GitHub identities with the same ID have separate budgets",async ()=>{
  const handler=makeHandler(()=>store),store=memory();
  const call=async(provider,method,body)=>{
    const ctx={};
    await handler(ctx,{method,headers:{"x-ms-client-principal":session("same-id",provider),"content-type":"application/json"},body});
    return ctx.res;
  };
  assert.equal((await call("aad","PUT",fixture)).status,200);
  assert.equal((await call("github","GET")).body.revision,null);
  assert.equal((await call("unknown","GET")).status,401);
});
test("creates the first budget and isolates a second signed-in user",async ()=>{
  const call=setup();
  assert.equal((await call("GET","other")).body.revision,null);
  const saved=await call("PUT","one",{...fixture,ownerId:"other"});
  assert.equal(saved.status,200);assert.equal(saved.body.expenses[0].cents,48050);
  assert.equal((await call("GET","one")).body.trip.title,"Test trip");
  assert.equal((await call("GET","other")).body.trip.budgetCents,0);
});
test("rejects a stale revision and saves a current one",async ()=>{
  const call=setup();
  const first=await call("PUT","one",fixture);
  assert.equal((await call("PUT","one",fixture)).status,409);
  const draft={...first.body,expenses:[]};
  assert.equal((await call("PUT","one",draft)).body.expenses.length,0);
  assert.equal((await call("PUT","one",draft)).status,409);
});
test("rejects invalid cents, dates and content types",async ()=>{
  const call=setup();
  for(const patch of [{date:"2026-02-30"},{cents:10.1},{cents:0},{category:"None"}])
    assert.equal((await call("PUT","one",{...fixture,expenses:[{...fixture.expenses[0],...patch}]})).status,400);
  assert.equal((await call("PUT","one","{")).status,400);
  assert.equal((await call("PUT","one",fixture,"text/plain")).status,415);
});
test("Cosmos adapter uses the partition key, signed request and conditional replace",async ()=>{
  const seen=[];
  const store=cosmosStore("https://test.documents.azure.com/","dGVzdA==",async(url,opts)=>{
    seen.push({url:url.pathname,...opts});
    return new Response(JSON.stringify(fixture),{status:200,headers:{etag:'"rev"'}});
  });
  assert.equal((await store.save("person",fixture,null)).revision,'"rev"');
  await store.save("person",fixture,'"rev"');
  assert.equal(seen[0].method,"POST");
  assert.equal(seen[0].url,"/dbs/tripbudget/colls/budgets/docs");
  assert.equal(seen[1].url,seen[0].url+"/budget");
  assert.equal(seen[1].headers["if-match"],'"rev"');
  assert.equal(seen[1].headers["x-ms-documentdb-partitionkey"],'["person"]');
  assert.match(decodeURIComponent(seen[0].headers.authorization),/^type=master&ver=1.0&sig=/);
});
