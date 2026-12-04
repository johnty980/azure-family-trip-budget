// Loopback-only offline preview. Fake identity and in-memory storage, not Azure.
const http = require("node:http");
const path = require("node:path");
const { readFile } = require("node:fs/promises");
const { makeHandler } = require("../api/budget");
const memory = require("./memory.cjs")();
const config = require("../src/staticwebapp.config.json");
const handler = makeHandler(() => memory);
const files = {"/":["index.html","text/html"],"/app.js":["app.js","text/javascript"],"/style.css":["style.css","text/css"]};
http.createServer(async (req,res)=>{
  const url = new URL(req.url,"http://localhost");
  const pathname = url.pathname;
  const send = (status,data,headers={}) => {
    res.writeHead(status,{...config.globalHeaders,"content-type":"application/json",...headers});
    res.end(JSON.stringify(data));
  };
  let profile = (req.headers.cookie || "").match(/(?:^|; )demo=(one|two)(?:;|$)/)?.[1];
  if (pathname === "/.auth/login/aad") {
    profile = url.searchParams.get("person")==="two" ? "two" : "one";
    return res.writeHead(302,{location:"/","set-cookie":"demo="+profile+"; Path=/; HttpOnly; SameSite=Strict"}).end();
  }
  if (pathname === "/.auth/logout")
    return res.writeHead(302,{location:"/","set-cookie":"demo=; Max-Age=0; Path=/; HttpOnly; SameSite=Strict"}).end();
  const principal = profile ? {identityProvider:"aad",userId:profile,userRoles:["authenticated"]} : null;
  if (pathname === "/.auth/me") return send(200,{clientPrincipal:principal});
  if (pathname === "/api/budget") {
    const headers={...req.headers}; delete headers["x-ms-client-principal"];
    if(principal) headers["x-ms-client-principal"]=Buffer.from(JSON.stringify(principal)).toString("base64");
    let body = "";
    for await(const chunk of req.setEncoding("utf8")){
      body+=chunk;
      if(body.length>50000) return send(413,{error:"Budget is too large."});
    }
    const ctx={};
    await handler(ctx,{method:req.method,headers,body});
    return send(ctx.res.status,ctx.res.body,ctx.res.headers);
  }
  if (req.method === "GET" && Object.hasOwn(files,pathname)){
    const [name,mime] = files[pathname];
    res.writeHead(200,{...config.globalHeaders,"Content-Type":mime+"; charset=utf-8"});
    let content = await readFile(path.join(__dirname,"..","src",name),"utf8");
    if (name === "index.html") content = content.replace("TRAVEL PLANNER • AUD", "LOCAL PREVIEW • AUD").replace("Sign in with Microsoft", "Open local demo").replace("Portfolio demo.", "Local preview: simulated sign-in and temporary memory storage.");
    if (name === "app.js") content = content.replace("Signed in. Your budget is saved in Azure after changes.", "Local demo. Changes last until the preview server stops.");
    return res.end(content);
  }
  return send(404,{error:"Not found"});
}).listen(Number(process.env.PORT||8080),"127.0.0.1",()=>console.log("Open http://127.0.0.1:"+(process.env.PORT||8080)));
