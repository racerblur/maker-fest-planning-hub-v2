import { Hono } from 'hono';
import type { Env } from './security';
import { applicationFields } from './application-fields';

const origin = 'https://racerblur.github.io';
const maxBytes = 65536;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const recruitment = new Hono<Env>();
export const statuses = ['New','In review','Needs follow-up','Approved in principle','Declined'];
export function validateApplication(type: unknown, input: unknown) {
  if (typeof type !== 'string' || !Object.hasOwn(applicationFields,type) || !input || typeof input !== 'object' || Array.isArray(input)) return null;
  const raw = input as Record<string,unknown>;
  const fields = applicationFields[type];
  const result: Record<string,string|string[]|boolean> = {};
  if (raw.consent !== true || Object.keys(raw).some(k => k !== 'consent' && !fields.some(f => f.id === k))) return null;
  for (const f of fields) {
    const v = raw[f.id] ?? (f.type === 'checks' ? [] : '');
    if (f.type === 'checks') {
      if (!Array.isArray(v) || (f.required && !v.length) || v.length > (f.options?.length ?? 0) || new Set(v).size !== v.length || v.some(x => typeof x !== 'string' || !f.options?.includes(x))) return null;
      result[f.id] = v;
      continue;
    }
    if (typeof v !== 'string') return null;
    const value = v.trim();
    if (!value && f.required) return null;
    if (value.length > (f.type === 'textarea' ? 4000 : 250)) return null;
    if (value) {
      if (f.type === 'select' && !f.options?.includes(value)) return null;
      if (f.type === 'number' && (!/^\d+$/.test(value) || Number(value) < (f.min ?? 0) || Number(value)>100000)) return null;
      if (f.type === 'email' && !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value)) return null;
      if (f.type === 'url') { try { if (!['https:','http:'].includes(new URL(value).protocol)) return null; } catch { return null; } }
    }
    result[f.id] = value;
  }
  result.consent = true;
  return result;
}
recruitment.use('*', async (c,next) => {
  c.header('Cache-Control','no-store');
  c.header('Vary','Origin');
  if (c.req.header('origin') !== origin) return c.json({error:'Origin not allowed'},403);
  c.header('Access-Control-Allow-Origin',origin);
  c.header('Access-Control-Allow-Methods','GET, POST, OPTIONS');
  c.header('Access-Control-Allow-Headers','Content-Type');
  await next();
});
recruitment.options('/',c=>c.body(null,204));
recruitment.get('/',async c=>{
  if (!c.env.TURNSTILE_SECRET || !c.env.TURNSTILE_SITE_KEY) return c.json({error:'Applications are not yet open.'},503);
  try {
    await c.env.DB.prepare('SELECT 1 FROM recruitment_applications LIMIT 1').first();
    return c.json({siteKey:c.env.TURNSTILE_SITE_KEY});
  } catch { return c.json({error:'Applications are not yet open.'},503); }
});
recruitment.post('/', async c => {
  if (!c.env.TURNSTILE_SECRET || !c.env.TURNSTILE_SITE_KEY) return c.json({error:'Applications are not yet open.'},503);
  if (c.req.header('content-type')?.split(';')[0] !== 'application/json') return c.json({error:'Unsupported format'},415);
  const reader = c.req.raw.body?.getReader();
  if (!reader) return c.json({error:'Missing request'},400);
  let size=0; const decoder=new TextDecoder('utf-8',{fatal:true}); let body='';
  try {
    while(true) {
      const {done,value}=await reader.read(); if(done) break;
      size+=value.byteLength;
      if(size>maxBytes) { await reader.cancel(); return c.json({error:'Application is too large'},413); }
      body+=decoder.decode(value,{stream:true});
    }
    body+=decoder.decode();
  } catch { return c.json({error:'Malformed request'},400); }
  let payload: {type?:unknown;data?:unknown;id?:unknown;token?:unknown};
  try { payload=JSON.parse(body); if(!payload||typeof payload!=='object'||Array.isArray(payload)) throw new Error(); } catch { return c.json({error:'Malformed request'},400); }
  const data=validateApplication(payload.type,payload.data);
  if(!data || typeof payload.id !== 'string' || !uuid.test(payload.id) || typeof payload.token !== 'string' || !payload.token || payload.token.length>2048) return c.json({error:'Please review your application and verification.'},400);
  try {
    const verification=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:c.env.TURNSTILE_SECRET,response:payload.token}),signal:AbortSignal.timeout(10000)});
    const outcome=await verification.json<{success:boolean;hostname?:string;action?:string}>();
    if(!verification.ok || !outcome.success || outcome.hostname!=='racerblur.github.io' || outcome.action!=='recruitment') return c.json({error:'Verification expired or failed. Please try again.'},403);
    const json=JSON.stringify(data);
    await c.env.DB.prepare('INSERT INTO recruitment_applications (id,type,data) VALUES (?,?,?) ON CONFLICT(id) DO NOTHING').bind(payload.id,payload.type,json).run();
    const saved=await c.env.DB.prepare('SELECT type,data FROM recruitment_applications WHERE id=?').bind(payload.id).first<{type:string;data:string}>();
    if(!saved || saved.type!==payload.type || saved.data!==json) return c.json({error:'Unable to confirm this submission.'},409);
    return c.json({id:payload.id},201);
  } catch { return c.json({error:'Submission unavailable. Your answers have not been cleared; please retry.'},503); }
});
