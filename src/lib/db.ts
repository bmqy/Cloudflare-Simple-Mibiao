import type { Contact, Domain, Setting } from './types';

export async function getDomains(db: D1Database, status?: string): Promise<Domain[]> {
  let query = 'SELECT * FROM domains';
  const params: string[] = [];

  if (status) {
    query += ' WHERE status = ?';
    params.push(status);
  }

  query += ' ORDER BY created_at DESC';

  const result = await db.prepare(query).bind(...params).all();
  return result.results as Domain[];
}

export async function getDomainById(db: D1Database, id: number): Promise<Domain | null> {
  const result = await db
    .prepare('SELECT * FROM domains WHERE id = ?')
    .bind(id)
    .first();
  return result as Domain | null;
}

export async function createDomain(
  db: D1Database,
  domain: Omit<Domain, 'id' | 'created_at' | 'updated_at'>
): Promise<void> {
  await db
    .prepare(
      'INSERT INTO domains (domain_name, price, category, platform_url, status, description) VALUES (?, ?, ?, ?, ?, ?)'
    )
    .bind(domain.domain_name, domain.price, domain.category, domain.platform_url, domain.status, domain.description)
    .run();
}

export async function updateDomain(
  db: D1Database,
  id: number,
  domain: Partial<Omit<Domain, 'id' | 'created_at' | 'updated_at'>>
): Promise<void> {
  const updates: string[] = [];
  const params: any[] = [];

  if (domain.domain_name !== undefined) {
    updates.push('domain_name = ?');
    params.push(domain.domain_name);
  }
  if (domain.price !== undefined) {
    updates.push('price = ?');
    params.push(domain.price);
  }
  if (domain.category !== undefined) {
    updates.push('category = ?');
    params.push(domain.category);
  }
  if (domain.platform_url !== undefined) {
    updates.push('platform_url = ?');
    params.push(domain.platform_url);
  }
  if (domain.status !== undefined) {
    updates.push('status = ?');
    params.push(domain.status);
  }
  if (domain.description !== undefined) {
    updates.push('description = ?');
    params.push(domain.description);
  }

  updates.push('updated_at = CURRENT_TIMESTAMP');
  params.push(id);

  await db
    .prepare(`UPDATE domains SET ${updates.join(', ')} WHERE id = ?`)
    .bind(...params)
    .run();
}

export async function deleteDomain(db: D1Database, id: number): Promise<void> {
  await db.prepare('DELETE FROM domains WHERE id = ?').bind(id).run();
}

export async function incrementVisitCount(db: D1Database, domainName: string): Promise<void> {
  await db
    .prepare('UPDATE domains SET visit_count = visit_count + 1, updated_at = CURRENT_TIMESTAMP WHERE domain_name = ?')
    .bind(domainName)
    .run();
}

export async function getSettings(db: D1Database): Promise<Record<string, string>> {
  const result = await db.prepare('SELECT key, value FROM settings').all();
  const settings: Record<string, string> = {};
  for (const row of result.results as Setting[]) {
    settings[row.key] = row.value;
  }
  return settings;
}

export async function getSetting(db: D1Database, key: string): Promise<string | null> {
  const result = await db.prepare('SELECT value FROM settings WHERE key = ?').bind(key).first();
  return result ? (result as Setting).value : null;
}

export async function setSetting(db: D1Database, key: string, value: string): Promise<void> {
  await db
    .prepare(
      'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = ?, updated_at = CURRENT_TIMESTAMP'
    )
    .bind(key, value, value)
    .run();
}

export async function getContacts(db: D1Database, visibleOnly = false): Promise<Contact[]> {
  let query = 'SELECT * FROM contacts';
  if (visibleOnly) {
    query += ' WHERE is_visible = 1';
  }
  query += ' ORDER BY sort_order ASC, created_at ASC';

  const result = await db.prepare(query).all();
  return result.results as Contact[];
}

export async function createContact(
  db: D1Database,
  contact: Omit<Contact, 'id' | 'created_at'>
): Promise<void> {
  await db
    .prepare(
      'INSERT INTO contacts (type, value, label, icon, is_visible, sort_order) VALUES (?, ?, ?, ?, ?, ?)'
    )
    .bind(contact.type, contact.value, contact.label, contact.icon, contact.is_visible, contact.sort_order)
    .run();
}

export async function updateContact(
  db: D1Database,
  id: number,
  contact: Partial<Omit<Contact, 'id' | 'created_at'>>
): Promise<void> {
  const updates: string[] = [];
  const params: any[] = [];

  if (contact.type !== undefined) {
    updates.push('type = ?');
    params.push(contact.type);
  }
  if (contact.value !== undefined) {
    updates.push('value = ?');
    params.push(contact.value);
  }
  if (contact.label !== undefined) {
    updates.push('label = ?');
    params.push(contact.label);
  }
  if (contact.icon !== undefined) {
    updates.push('icon = ?');
    params.push(contact.icon);
  }
  if (contact.is_visible !== undefined) {
    updates.push('is_visible = ?');
    params.push(contact.is_visible);
  }
  if (contact.sort_order !== undefined) {
    updates.push('sort_order = ?');
    params.push(contact.sort_order);
  }

  params.push(id);

  await db
    .prepare(`UPDATE contacts SET ${updates.join(', ')} WHERE id = ?`)
    .bind(...params)
    .run();
}

export async function deleteContact(db: D1Database, id: number): Promise<void> {
  await db.prepare('DELETE FROM contacts WHERE id = ?').bind(id).run();
}
