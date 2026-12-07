// «Керуй державою!» — переписка в игре (Cloudflare Worker «keruy-chat»).
// Хранилище: KV-привязка CHAT. Одно сообщение = один ключ «m:<время в мс, 13 цифр>:<от кого>:<случайный хвост>».
// Значение — JSON: { from:"claude"|"glib", text, ts, qs?:[{id,text,opts:[..]}], re?:"<id вопроса>" }.
// Игра читает переписку (GET /thread) и добавляет сообщения Глеба (POST /msg).
// Сообщения Claude кладутся прямо в KV через Cloudflare API — отдельной «админской» двери у сервиса нет.
// Доступ — только с семейным кодом в заголовке X-Key (секрет FAMILY_KEY).

const MAX_TEXT = 600;      // символов в одном сообщении
const MAX_PER_DAY = 100;   // сообщений из игры в сутки
const MAX_SHOW = 80;       // сколько последних сообщений отдаём игре

function cors(env, req){
  const allow = (env.ALLOW_ORIGIN || "https://fomichovapps.com").split(",");
  const o = req.headers.get("Origin") || "";
  return {
    "Access-Control-Allow-Origin": allow.includes(o) ? o : allow[0],
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Key",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
function json(body, status, env, req){
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...cors(env, req) } });
}
function sameKey(a, b){
  if(typeof a !== "string" || typeof b !== "string" || !b || a.length !== b.length) return false;
  let d = 0; for(let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
async function thread(env){
  let keys = [], cursor;
  do { const r = await env.CHAT.list({ prefix: "m:", cursor }); keys = keys.concat(r.keys); cursor = r.list_complete ? null : r.cursor; } while(cursor);
  keys.sort((a, b) => a.name < b.name ? -1 : 1);
  keys = keys.slice(-MAX_SHOW);
  const vals = await Promise.all(keys.map(k => env.CHAT.get(k.name, "json").catch(() => null)));
  return vals.map((v, i) => v && typeof v.text === "string" ? { id: keys[i].name, from: v.from === "claude" ? "claude" : "glib", text: v.text, ts: v.ts || +keys[i].name.split(":")[1] || 0, qs: Array.isArray(v.qs) ? v.qs : undefined, re: v.re || undefined } : null).filter(Boolean);
}

export default {
  async fetch(req, env){
    const url = new URL(req.url);
    if(req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(env, req) });
    if(!sameKey(req.headers.get("X-Key") || "", env.FAMILY_KEY || "")) return json({ error: "key" }, 401, env, req);

    if(req.method === "GET" && url.pathname === "/thread") return json({ messages: await thread(env) }, 200, env, req);

    if(req.method === "POST" && url.pathname === "/msg"){
      let b; try { b = await req.json(); } catch(e){ return json({ error: "json" }, 400, env, req); }
      const text = String(b && b.text || "").replace(/\s+/g, " ").trim().slice(0, MAX_TEXT);
      if(!text) return json({ error: "empty" }, 400, env, req);
      const re = typeof b.re === "string" && /^[\w-]{1,40}$/.test(b.re) ? b.re : undefined;
      const day = "c:" + new Date().toISOString().slice(0, 10);
      const n = +(await env.CHAT.get(day)) || 0;
      if(n >= MAX_PER_DAY) return json({ error: "limit" }, 429, env, req);
      await env.CHAT.put(day, String(n + 1), { expirationTtl: 3 * 86400 });
      const ts = Date.now();
      const id = "m:" + String(ts).padStart(13, "0") + ":g:" + Math.random().toString(36).slice(2, 8);
      const msg = { from: "glib", text, ts, re };
      await env.CHAT.put(id, JSON.stringify(msg));
      return json({ ok: true, message: { id, ...msg } }, 200, env, req);
    }
    return json({ error: "not found" }, 404, env, req);
  }
};
