import type { APIRoute } from 'astro';
import { incrementVisitCount } from '../../lib/db';
import type { Env } from '../../types';

// POST /api/visit - 记录访问量
export const POST: APIRoute = async ({ request, locals }) => {
  const { DB } = locals.runtime.env as Env;
  
  try {
    const data = await request.json();
    const { referrer } = data;

    if (!referrer) {
      return new Response(JSON.stringify({ error: 'Missing referrer parameter' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    await incrementVisitCount(DB, referrer);
    
    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Failed to update visit count:', error);
    return new Response(JSON.stringify({ error: 'Failed to update visit count', details: error instanceof Error ? error.message : String(error) }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
