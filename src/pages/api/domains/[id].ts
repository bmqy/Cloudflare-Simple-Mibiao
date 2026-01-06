import type { APIRoute } from 'astro';
import { getSession } from '../../../lib/auth';
import { deleteDomain, getDomainById, updateDomain } from '../../../lib/db';
import type { Env } from '../../../types';

// GET /api/domains/[id] - 获取单个域名
export const GET: APIRoute = async ({ params, locals }) => {
  const { DB } = locals.runtime.env as Env;
  const id = parseInt(params.id!);
  const domain = await getDomainById(DB, id);

  if (!domain) {
    return new Response('Not found', { status: 404 });
  }

  return new Response(JSON.stringify(domain), {
    headers: { 'Content-Type': 'application/json' },
  });
};

// PUT /api/domains/[id] - 更新域名
export const PUT: APIRoute = async ({ params, request, cookies, locals }) => {
  const session = getSession(cookies);
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { DB } = locals.runtime.env as Env;
  const id = parseInt(params.id!);
  const data = await request.json();

  try {
    await updateDomain(DB, id, data);
    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Failed to update domain:', error);
    return new Response(JSON.stringify({ error: 'Failed to update domain', details: error instanceof Error ? error.message : String(error) }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

// DELETE /api/domains/[id] - 删除域名
export const DELETE: APIRoute = async ({ params, cookies, locals }) => {
  const session = getSession(cookies);
  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { DB } = locals.runtime.env as Env;
  const id = parseInt(params.id!);

  try {
    await deleteDomain(DB, id);
    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to delete domain' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
