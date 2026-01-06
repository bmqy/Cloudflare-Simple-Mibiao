/**
 * 动态生成 wrangler.toml 配置文件
 * 从环境变量读取 D1 的配置信息
 * 
 * 环境变量：
 * - D1_DATABASE_ID: D1 数据库 ID（可选，留空则不生成 D1 绑定）
 * - D1_DATABASE_NAME: D1 数据库名称（默认：mibiao_db）
 */

import { writeFileSync } from 'fs';

// 读取环境变量
const D1_DATABASE_ID = process.env.D1_DATABASE_ID || '';
const D1_DATABASE_NAME = process.env.D1_DATABASE_NAME || 'mibiao_db';

// 基础配置
const baseConfig = `name = "cloudflare-simple-mibiao"
main = "./dist/_worker.js/index.js"
compatibility_date = "2024-12-24"
compatibility_flags = ["nodejs_compat"]

keep_vars = true

[assets]
binding = "ASSETS"
directory = "./dist"

[observability]
enabled = true
`;

// D1 数据库配置
let d1Config = '';
if (D1_DATABASE_ID) {
  d1Config = `
# D1 数据库绑定（通过环境变量自动生成）
[[d1_databases]]
binding = "DB"
database_name = "${D1_DATABASE_NAME}"
database_id = "${D1_DATABASE_ID}"
`;
  console.log(`✅ 已配置 D1 数据库: ${D1_DATABASE_NAME} (${D1_DATABASE_ID})`);
} else {
  console.log('⚠️  未设置 D1_DATABASE_ID 环境变量，跳过 D1 绑定');
  console.log('   在 Cloudflare Dashboard 中手动绑定 D1 数据库');
}

// KV 命名空间配置
let kvConfig = '';

// 生成完整配置
const fullConfig = baseConfig + d1Config + kvConfig;

// 写入文件
try {
  writeFileSync('wrangler.toml', fullConfig, 'utf-8');
  console.log('\n✅ wrangler.toml 配置文件已生成');
  
  if (!D1_DATABASE_ID && !KV_NAMESPACE_ID) {
    console.log('\n💡 提示：未配置环境变量，将依赖 Cloudflare Dashboard 中的手动绑定');
    console.log('   这是正常的，绑定会在 Dashboard 中持久化保存');
  }
} catch (error) {
  console.error('❌ 生成配置文件失败:', error.message);
  process.exit(1);
}
