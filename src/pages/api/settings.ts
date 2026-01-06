import type { APIRoute } from 'astro';
import { getSession } from '../../lib/auth';
import { setSetting } from '../../lib/db';
import type { Env } from '../../types';

// POST /api/settings - 更新设置
export const POST: APIRoute = async ({ request, cookies, locals }) => {
  const session = getSession(cookies);
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { DB } = locals.runtime.env as Env;
  const data = await request.json();

  try {
    for (const [key, value] of Object.entries(data)) {
      await setSetting(DB, key, value as string);
    }
    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to update settings' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
