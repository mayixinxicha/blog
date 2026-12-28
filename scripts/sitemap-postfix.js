#!/usr/bin/env node
/**
 * sitemap-postfix —— generate 后对 public/sitemap.xml 做后处理（2026-12-28）
 * 修三瑕疵：①剥聚合页 /index.html 后缀→规范地址 ②剔 categories/tags 清单页 ③去重
 * 已挂进 package.json "build"（hexo generate && node scripts/sitemap-postfix.js），
 * 本地与 Cloudflare Workers Builds CI 构建统一走这条路径。
 */
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'public', 'sitemap.xml');
if (!fs.existsSync(file)) {
  console.error('sitemap-postfix: public/sitemap.xml 不存在，先跑 hexo generate');
  process.exit(1);
}

const raw = fs.readFileSync(file, 'utf8');
const blocks = raw.match(/<url>[\s\S]*?<\/url>/g) || [];

const kept = [];
const removed = [];
const stripped = [];
const seen = new Set();

for (let b of blocks) {
  const m = b.match(/<loc>(.*?)<\/loc>/);
  if (!m) continue;
  const loc = m[1].trim();

  // ② 剔除导航清单页
  if (/^https?:\/\/[^/]+\/(categories|tags)\//.test(loc)) {
    removed.push(loc);
    continue;
  }

  let newLoc = loc;
  if (/\/index\.html$/.test(new URL(loc).pathname)) {
    newLoc = loc.replace(/\/index\.html$/, '/');
    stripped.push(`${loc} -> ${newLoc}`);
    b = b.replace(`<loc>${loc}</loc>`, `<loc>${newLoc}</loc>`);
  }

  // ③ 去重
  if (seen.has(newLoc)) {
    removed.push(`${loc} (duplicate)`);
    continue;
  }
  seen.add(newLoc);
  kept.push(b);
}

const header = raw.slice(0, raw.indexOf('<url>'));
const out = header + '\n  ' + kept.join('\n  ') + '\n\n</urlset>\n';
fs.writeFileSync(file, out, 'utf8');

console.log(`sitemap-postfix: kept=${kept.length} removed=${removed.length} stripped=${stripped.length}`);
stripped.forEach(s => console.log('  strip:', s));
removed.forEach(r => console.log('  remove:', r));
