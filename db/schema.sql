-- 域名表
CREATE TABLE IF NOT EXISTS domains (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    domain_name TEXT UNIQUE NOT NULL,
    price REAL NOT NULL,
    category TEXT DEFAULT '其他',
    platform_url TEXT,
    status TEXT DEFAULT 'available', -- available, sold, reserved
    description TEXT,
    visit_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 网站设置表
CREATE TABLE IF NOT EXISTS settings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key TEXT UNIQUE NOT NULL,
    value TEXT NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 插入默认网站设置
INSERT INTO settings (key, value) VALUES
('site_title', '域名米表'),
('site_description', '优质域名出售'),
('site_keywords', '域名,米表,域名交易'),
('site_logo', '/logo.png'),
('analytics_code', '');

-- 联系方式表
CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL, -- email, phone, wechat, qq, telegram
    value TEXT NOT NULL,
    label TEXT,
    icon TEXT, -- SVG图标内容
    is_visible INTEGER DEFAULT 1,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 插入默认联系方式
INSERT INTO contacts (type, value, label, is_visible, sort_order) VALUES
('email', 'contact@example.com', '邮箱', 1, 1),
('wechat', 'your_wechat', '微信', 1, 2);

-- 创建索引
CREATE INDEX idx_domains_status ON domains(status);
CREATE INDEX idx_domains_category ON domains(category);
CREATE INDEX idx_contacts_visible ON contacts(is_visible, sort_order);
