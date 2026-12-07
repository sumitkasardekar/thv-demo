// Vercel Function: POST /api/quote. Same logic as the Cloudflare version in functions/api/quote.js,
// reading settings from Vercel's environment variables (Project > Settings > Environment Variables).
import { onRequestPost } from '../functions/api/quote.js';

export function POST(request) {
  return onRequestPost({ request, env: process.env });
}
export function GET() {
  return new Response(JSON.stringify({ ok: false }), { status: 405, headers: { 'Content-Type': 'application/json' } });
}
