// Vercel Function: POST /api/quote. Same logic as the Cloudflare version in functions/api/quote.js,
// reading settings from Vercel's environment variables (Project > Settings > Environment Variables).
// The quote form lives on www.theharsmitventures.com/websites/pricing, so the browser sends it here cross-origin:
// only the THV website's own origins get the CORS permission.
import { onRequestPost } from '../functions/api/quote.js';

const ALLOW = /^https:\/\/(www\.)?theharsmitventures\.com$/;
const cors = origin => ALLOW.test(origin || '')
  ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' }
  : { 'Vary': 'Origin' };

export async function POST(request) {
  const r = await onRequestPost({ request, env: process.env });
  const h = new Headers(r.headers);
  for (const [k, v] of Object.entries(cors(request.headers.get('Origin')))) h.set(k, v);
  return new Response(r.body, { status: r.status, headers: h });
}
export function OPTIONS(request) {
  return new Response(null, { status: 204, headers: cors(request.headers.get('Origin')) });
}
export function GET() {
  return new Response(JSON.stringify({ ok: false }), { status: 405, headers: { 'Content-Type': 'application/json' } });
}
