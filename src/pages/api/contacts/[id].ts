import type { APIRoute } from 'astro';
import { getSession } from '../../../lib/auth';
import { deleteContact, updateContact } from '../../../lib/db';
import type { Contact, Env } from '../../../types';

// GET /api/contacts/[id] - 获取单个联系方式
export const GET: APIRoute = async ({ params, locals }) => {
  const { DB } = locals.runtime.env as Env;
  const id = parseInt(params.id!);
  
  const contact = await DB.prepare('SELECT * FROM contacts WHERE id = ?')
    .bind(id)
    .first() as Contact | null;

  if (!contact) {
    return new Response('Not found', { status: 404 });
  }

  return new Response(JSON.stringify(contact), {
    headers: { 'Content-Type': 'application/json' },
  });
};

// PUT /api/contacts/[id] - 更新联系方式
export const PUT: APIRoute = async ({ params, request, cookies, locals }) => {
  const session = getSession(cookies);
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { DB } = locals.runtime.env as Env;
  const id = parseInt(params.id!);
  const data = await request.json();

  try {
    await updateContact(DB, id, data);
    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to update contact' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

// DELETE /api/contacts/[id] - 删除联系方式
export const DELETE: APIRoute = async ({ params, cookies, locals }) => {
  const session = getSession(cookies);
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { DB } = locals.runtime.env as Env;
  const id = parseInt(params.id!);

  try {
    await deleteContact(DB, id);
    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to delete contact' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
