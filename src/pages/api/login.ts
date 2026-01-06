import type { APIRoute } from 'astro';
import { createSession, setSessionCookie, verifyAdminCredentials } from '../../lib/auth';
import type { Env } from '../../types';

export const POST: APIRoute = async ({ request, cookies, locals }) => {
  const { DB, ADMIN_USERNAME, ADMIN_PASSWORD } = locals.runtime.env as Env;
  const formData = await request.formData();
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (!username || !password) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/login?error=invalid' },
    });
  }

  if (!(await verifyAdminCredentials(username, password, ADMIN_USERNAME, ADMIN_PASSWORD))) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/login?error=invalid' },
    });
  }

  const session = createSession(1, username);
  setSessionCookie(cookies, session);

  return new Response(null, {
    status: 302,
    headers: { Location: '/admin' },
  });
};
