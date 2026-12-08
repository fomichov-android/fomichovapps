// Cloudflare Worker «keruy-chat»: the in-game chat between Gleb and Claude.
// D1 binding DB → database keruy-chat (table messages: id, who, text, ts).
// The game writes Gleb's messages here; Claude adds replies straight into D1.
const H = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type","Content-Type":"application/json; charset=utf-8"};
const j = (o, s=200) => new Response(JSON.stringify(o), {status:s, headers:H});
export default { async fetch(req, env) {
  const u = new URL(req.url);
  if (req.method === "OPTIONS") return new Response(null, {headers:H});
  if (u.pathname !== "/messages") return j({error:"not found"}, 404);
  if (req.method === "GET") {
    const r = await env.DB.prepare("SELECT id, who, text, ts FROM messages ORDER BY id DESC LIMIT 200").all();
    return j({messages: r.results.reverse()});
  }
  if (req.method === "POST") {
    let b; try { b = await req.json(); } catch(e) { return j({error:"bad json"}, 400); }
    const text = String(b && b.text || "").trim().slice(0, 1500);
    if (!text) return j({error:"empty"}, 400);
    const c = await env.DB.prepare("SELECT COUNT(*) AS n FROM messages WHERE who='gleb' AND ts > ?").bind(Date.now() - 86400000).first();
    if (c.n >= 100) return j({error:"too many"}, 429);
    const r = await env.DB.prepare("INSERT INTO messages (who, text, ts) VALUES ('gleb', ?, ?) RETURNING id, who, text, ts").bind(text, Date.now()).first();
    return j({message: r});
  }
  return j({error:"method"}, 405);
}};
