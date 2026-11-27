export async function onRequestGet({ request, env }) {
  const token = cookie(request, "turath_session");
  const ok = token ? await verify(token, env.SESSION_SECRET) : false;
  return Response.json({ authenticated: !!ok });
}
function cookie(request, name) {
  const raw = request.headers.get("Cookie") || "";
  const item = raw.split(";").map(x => x.trim()).find(x => x.startsWith(name + "="));
  return item ? decodeURIComponent(item.slice(name.length + 1)) : "";
}
async function verify(token, secret) {
  if (!secret || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  const expected = await sign(payload, secret);
  if (sig !== expected) return false;
  try { const data = JSON.parse(atob(payload.replace(/-/g,"+").replace(/_/g,"/"))); return data.exp > Date.now(); } catch { return false; }
}
async function sign(value, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), {name:"HMAC",hash:"SHA-256"}, false, ["sign"]);
  const bytes = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value)));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}