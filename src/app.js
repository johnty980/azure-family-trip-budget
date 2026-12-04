"use strict";
const id = s => document.getElementById(s);
const categories = ["Flights","Accommodation","Food","Transport","Activities","Other"];
const dollars = new Intl.NumberFormat("en-AU",{style:"currency",currency:"AUD"});
const fmt = cents => dollars.format(cents/100);
const toCents = s => {
  if (!/^\d+(\.\d{1,2})?$/.test(s)) throw new Error("Enter a dollar amount with up to two decimal places.");
  const [whole, decimal = ""] = s.split(".");
  return Number(whole)*100 + Number(decimal.padEnd(2,"0"));
};
const say = text => { id("notice").textContent = text; };
let model, busy = false;
function node(tag,text) { const n = document.createElement(tag); if(text) n.textContent = text; return n; }
function render() {
  const {trip,expenses} = model;
  id("title").value = trip.title;
  id("budget").value = (trip.budgetCents/100).toFixed(2);
  id("trip-heading").textContent = trip.title;
  const spent = expenses.reduce((s,e)=>s+e.cents,0);
  const left = trip.budgetCents-spent;
  id("planned").textContent = fmt(trip.budgetCents);
  id("spent").textContent = fmt(spent);
  id("remaining-label").textContent = left < 0 ? "Over budget" : "Remaining";
  id("remaining").textContent = fmt(Math.abs(left));
  id("remaining").classList.toggle("over",left<0);
  id("breakdown").replaceChildren(...categories.map(category=>{
    const total = expenses.filter(e=>e.category===category).reduce((s,e)=>s+e.cents,0);
    const row = node("div"); const meter = node("meter");
    meter.min=0; meter.max=spent||1; meter.value=total;
    meter.setAttribute("aria-label",category+" share of spend");
    row.append(node("small",category+" · "+fmt(total)),meter); return row;
  }));
  id("empty").hidden = expenses.length>0;
  id("entries").replaceChildren(...[...expenses].sort((a,b)=>b.date.localeCompare(a.date)).map(e=>{
    const row=node("li"), left=node("div",e.label), remove=node("button","Remove");
    left.append(node("small",e.date+" · "+e.category+" · "+fmt(e.cents)));
    remove.type="button"; remove.setAttribute("aria-label","Remove "+e.label);
    remove.addEventListener("click", async ()=>{
      if (window.confirm("Remove this expense?"))
        await save({...model,expenses:model.expenses.filter(k=>k.id!==e.id)},"Expense removed.");
    });
    row.append(left,remove); return row;
  }));
}
async function request(path, options) {
  const r = await fetch(path,{...options,signal:AbortSignal.timeout(20000),cache:"no-store"});
  if(r.status===401 || r.status===403) throw new Error("Session expired or access denied. Sign in again.");
  const data = await r.json();
  if(!r.ok) throw new Error(data.error || "Request failed.");
  return data;
}
async function save(draft, message) {
  if(busy) return false;
  busy=true; document.querySelectorAll("#dashboard button").forEach(b=>b.disabled=true);
  say("Saving…");
  try {
    model=await request("/api/budget",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(draft)});
    render(); say(message); return true;
  } catch(e) { say(e.message); return false; }
  finally {busy=false;document.querySelectorAll("#dashboard button").forEach(b=>b.disabled=false);}
}
id("trip-form").addEventListener("submit", e=>{
  e.preventDefault();
  try { void save({...model,trip:{title:id("title").value.trim(),budgetCents:toCents(id("budget").value)}},"Trip saved."); }
  catch(error){say(error.message);}
});
id("expense-form").addEventListener("submit",async e=>{
  e.preventDefault();
  try {
    const expense={id:crypto.randomUUID(),label:id("label").value.trim(),date:id("date").value,
      category:id("category").value,cents:toCents(id("amount").value)};
    if(await save({...model,expenses:[...model.expenses,expense]},"Expense saved.")) {
      id("label").value="";id("amount").value="";id("label").focus();
    }
  } catch(error){say(error.message);}
});
(async ()=>{
  try {
    const {clientPrincipal} = await request("/.auth/me");
    if(!clientPrincipal){say("Sign in to create or open your own trip.");return;}
    id("login").hidden=true;id("logout").hidden=false;
    say("Loading your budget…");
    model=await request("/api/budget");
    render();
    const now=new Date(), local = new Date(+now-now.getTimezoneOffset()*60000);
    id("date").value=local.toISOString().slice(0,10);
    id("dashboard").hidden=false;say("Signed in. Your budget is saved in Azure after changes.");
  } catch(e){say(e.message);}
})();
