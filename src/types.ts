// D1 数据库类型定义
export interface Env {
  DB: D1Database;
  ADMIN_USERNAME: string;
  ADMIN_PASSWORD: string;
}

export interface User {
  id: number;
  username: string;
  password_hash: string;
  created_at: string;
}

export interface Domain {
  id: number;
  domain_name: string;
  price: number;
  category: string; // 现表示"平台"
  platform_url: string | null; // 平台售卖链接
  status: 'available' | 'sold' | 'reserved';
  description: string | null;
  visit_count: number;
  created_at: string;
  updated_at: string;
}

export interface Setting {
  id: number;
  key: string;
  value: string;
  updated_at: string;
}

export interface Contact {
  id: number;
  type: 'email' | 'phone' | 'wechat' | 'qq' | 'telegram';
  value: string;
  label: string | null;
  icon: string | null;
  is_visible: number;
  sort_order: number;
  created_at: string;
}

export interface Session {
  userId: number;
  username: string;
  expiresAt: number;
}
