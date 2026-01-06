import type { APIRoute } from 'astro';
import { getSession } from '../../../lib/auth';
import { createContact, getContacts } from '../../../lib/db';
import type { Env } from '../../../types';

// GET /api/contacts - 获取所有联系方式
export const GET: APIRoute = async ({ locals }) => {
  const { DB } = locals.runtime.env as Env;
  const contacts = await getContacts(DB);
  return new Response(JSON.stringify(contacts), {
    headers: { 'Content-Type': 'application/json' },
  });
};

// POST /api/contacts - 创建新联系方式
export const POST: APIRoute = async ({ request, cookies, locals }) => {
  const session = getSession(cookies);
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { DB } = locals.runtime.env as Env;
  const data = await request.json();

  try {
    await createContact(DB, data);
    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to create contact' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
