# Cloudflare Simple Mibiao

一个基于 Astro、TailwindCSS 和 Cloudflare D1 构建的现代化米表系统，部署在 Cloudflare Workers 上。

## 功能特性

- ✅ 前台域名展示
- ✅ 域名访问量统计
- ✅ 域名管理
- ✅ 网站基本信息设置
- ✅ 联系方式管理

## 技术栈

- **前端框架**: Astro 5.x
- **样式**: TailwindCSS
- **数据库**: Cloudflare D1
- **部署**: Cloudflare Workers
- **语言**: TypeScript

## 项目结构

```
├── src/
│   ├── layouts/          # 布局组件
│   │   ├── Layout.astro          # 前台布局
│   │   └── AdminLayout.astro     # 后台布局
│   ├── pages/            # 页面
│   │   ├── index.astro           # 首页
│   │   ├── domains.astro         # 域名列表
│   │   ├── login.astro           # 登录页
│   │   ├── admin/                # 管理后台
│   │   │   ├── index.astro       # 仪表板
│   │   │   ├── domains.astro     # 域名管理
│   │   │   ├── settings.astro    # 网站设置
│   │   │   └── contacts.astro    # 联系方式管理
│   │   └── api/                  # API 路由
│   │       ├── login.ts
│   │       ├── logout.ts
│   │       ├── settings.ts
│   │       ├── domains/
│   │       └── contacts/
│   ├── lib/              # 工具库
│   │   ├── auth.ts               # 认证相关
│   │   └── db.ts                 # 数据库操作
│   └── types.ts          # TypeScript 类型定义
├── db/                   # 数据库相关文件
│   └── schema.sql            # 数据库表结构
├── wrangler.toml         # Cloudflare Workers 配置
├── astro.config.mjs      # Astro 配置
└── package.json
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 创建 Cloudflare D1 数据库

```bash
# 登录 Cloudflare
npx wrangler login

# 创建数据库
npx wrangler d1 create mibiao_db
```

执行后会获得数据库 ID，将其复制并更新到 `wrangler.toml` 文件中的 `database_id` 字段。

### 3. 初始化数据库

```bash
# 执行 schema.sql 创建表结构
npx wrangler d1 execute mibiao_db --file=./db/schema.sql
```

### 4. 本地开发

```bash
npm run dev
```

访问 http://localhost:4321

### 5. 部署到 Cloudflare

```bash
npm run build
npx wrangler pages deploy ./dist
```

## 管理员账号配置

管理员账号通过 Cloudflare Workers 环境变量配置。

### 设置步骤

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 进入 Workers & Pages → 选择你的 Worker
3. 在 Settings → Variables 中设置以下环境变量：
   - `ADMIN_USERNAME`: 管理员用户名（如 `admin`）
   - `ADMIN_PASSWORD`: 管理员密码（明文密码）

⚠️ **重要**: 请使用强密码，避免使用简单密码如 `admin123`

## D1 数据库构建时变量配置

D1 数据库的 ID 和名称需要在 Cloudflare Workers 控制面板中配置为构建时变量。这些变量会被 `generate-wrangler-config.js` 脚本读取，动态生成 `wrangler.toml` 配置。

### 配置步骤

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 进入 **Workers & Pages** → 选择你的项目
3. 点击 **Settings** → **Build & deploy** 
4. 在 **Build environment variables** 中添加以下变量（变量名称必须完全匹配）：
   - **变量名**: `D1_DATABASE_ID` → **值**: 数据库 ID（从下方获取）
   - **变量名**: `D1_DATABASE_NAME` → **值**: 数据库名称（如 `mibiao_db`）

### 获取数据库信息

在本地运行以下命令查看 D1 数据库列表：

```bash
npx wrangler d1 list
```

输出示例：
```
┌─────────────────┬──────────────────────────────────┬─────────┬─────────────────┐
│ Name            │ ID                               │ Created │ Last Modified   │
├─────────────────┼──────────────────────────────────┼─────────┼─────────────────┤
│ mibiao_db       │ xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxx │ ...     │ ...             │
└─────────────────┴──────────────────────────────────┴─────────┴─────────────────┘
```

- **Name** 的值（如 `mibiao_db`）→ 对应 `D1_DATABASE_NAME`
- **ID** 的值 → 对应 `D1_DATABASE_ID`


## 数据库表结构

⚠️ **注**: 管理员账号信息通过环境变量存储，不在数据库中创建。

### domains (域名表)
- `id`: 主键
- `domain_name`: 域名
- `price`: 价格
- `category`: 分类/平台
- `platform_url`: 平台售卖链接
- `status`: 状态 (available/sold/reserved)
- `description`: 描述
- `visit_count`: 访问次数
- `created_at`: 创建时间
- `updated_at`: 更新时间

### settings (网站设置表)
- `id`: 主键
- `key`: 设置键
- `value`: 设置值
- `analytics_code`: 统计代码（HTML/JavaScript）
- `updated_at`: 更新时间

### contacts (联系方式表)
- `id`: 主键
- `type`: 类型 (email/phone/wechat/qq/telegram)
- `value`: 值
- `label`: 标签
- `is_visible`: 是否显示
- `sort_order`: 排序
- `created_at`: 创建时间

## 开发命令

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run preview` - 预览构建结果
- `npm run deploy` - 部署到 Cloudflare

## 管理后台功能

### 域名管理
- 添加新域名
- 编辑域名信息（名称、价格、分类、状态、描述）
- 删除域名
- 查看域名列表

### 网站设置
- 网站标题
- 网站描述
- 网站关键词
- Logo 地址
- 页脚链接（文本、地址、标题）
- 统计代码（Google Analytics、百度统计等）

### 联系方式管理
- 添加联系方式
- 编辑联系方式
- 删除联系方式
- 控制显示/隐藏
- 排序管理

## 前台功能

- 首页展示精选域名
- 域名列表页面
- 域名搜索功能
- 联系方式展示

## 注意事项

1. 确保已安装 Node.js 18+ 和 npm
2. 需要 Cloudflare 账号并配置好 Wrangler CLI
3. 数据库 ID 需要在 `wrangler.toml` 中正确配置
4. 生产环境部署前请修改默认管理员密码
5. 建议定期备份 D1 数据库

## License

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！
