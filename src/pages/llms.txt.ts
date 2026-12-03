import { getCollection } from 'astro:content';
import { buildLlmsText } from '../lib/llms-content.mjs';
export async function GET() {
  const writing = (await getCollection('writing')).map(entry => entry.data);
  return new Response(buildLlmsText(writing), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
