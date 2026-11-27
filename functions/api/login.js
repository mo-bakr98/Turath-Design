export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD || !env.SESSION_SECRET) return Response.json({error:"إعدادات تسجيل الدخول غير مكتملة في Cloudflare."},{status:503});
  const body = await request.json().catch(() => ({}));
  if (body.email !== env.ADMIN_EMAIL || body.password !== env.ADMIN_PASSWORD) return Response.json({error:"البريد الإلكتروني أو كلمة المرور غير صحيحة."},{status:401});
  const payload = btoa(JSON.stringify({sub:body.email,exp:Date.now()+8*60*60*1000})).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  const key = await crypto.subtle.importKey("raw",new TextEncoder().encode(env.SESSION_SECRET),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  const bytes = new Uint8Array(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(payload)));
  const sig = btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  return Response.json({ok:true},{headers:{"Set-Cookie":`turath_session=${payload}.${sig}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`}});
}