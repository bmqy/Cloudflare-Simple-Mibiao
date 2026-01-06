import type { APIRoute } from 'astro';
import { getSession } from '../../../lib/auth';
import { createDomain, getDomains } from '../../../lib/db';
import type { Env } from '../../../types';

// GET /api/domains - 获取所有域名
export const GET: APIRoute = async ({ locals }) => {
  const { DB } = locals.runtime.env as Env;
  const domains = await getDomains(DB);
  return new Response(JSON.stringify(domains), {
    headers: { 'Content-Type': 'application/json' },
  });
};

// POST /api/domains - 创建新域名
export const POST: APIRoute = async ({ request, cookies, locals }) => {
  const session = getSession(cookies);
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { DB } = locals.runtime.env as Env;
  const data = await request.json();

  try {
    await createDomain(DB, data);
    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Failed to create domain:', error);
    return new Response(JSON.stringify({ error: 'Failed to create domain', details: error instanceof Error ? error.message : String(error) }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
