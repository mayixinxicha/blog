# -*- coding: utf-8 -*-
"""
sitemap-postfix.py —— generate 后对 public/sitemap.xml 做后处理（2026-12-28）
修三瑕疵：
  1) 剥掉聚合页 /index.html 后缀 → 规范地址（/free-list/ 而非 /free-list/index.html）
  2) 剔除 categories/tags 清单页（12-06 瘦身漏网，导航页不该进 sitemap）
  3) 去重兜底
用法：hexo generate 之后跑  python _diag/sitemap-postfix.py
发布流程记得带这一步（见 sop/发文SOP.md「机械检查清单」）。
"""
import re
import sys
from urllib.parse import urlparse

PATH = "public/sitemap.xml"

with open(PATH, encoding="utf-8") as f:
    raw = f.read()

# 抽出所有 <url>...</url> 块
blocks = re.findall(r"<url>.*?</url>", raw, flags=re.S)

kept, removed, stripped = [], [], []
seen = set()
for b in blocks:
    m = re.search(r"<loc>(.*?)</loc>", b)
    if not m:
        continue
    loc = m.group(1).strip()
    path = urlparse(loc).path

    # 2) 剔除导航清单页
    if re.match(r"^/(categories|tags)/", path):
        removed.append(loc)
        continue

    # 1) 剥 /index.html 后缀 → 目录规范地址
    new_loc = loc
    if path.endswith("/index.html"):
        new_loc = loc[: loc.rfind("/index.html")] + "/"
        stripped.append(f"{loc} -> {new_loc}")
        b = b.replace(f"<loc>{loc}</loc>", f"<loc>{new_loc}</loc>")
        path = urlparse(new_loc).path

    # 3) 去重
    if path in seen:
        removed.append(f"{loc} (duplicate)")
        continue
    seen.add(path)
    kept.append(b)

header = raw.split("<url>")[0]  # <?xml ...><urlset ...> 前缀
out = header + "\n  " + "\n  ".join(kept) + "\n\n</urlset>\n"

with open(PATH, "w", encoding="utf-8", newline="\n") as f:
    f.write(out)

print(f"kept={len(kept)}  removed={len(removed)}  stripped={len(stripped)}")
for s in stripped:
    print("  strip:", s)
for r in removed:
    print("  remove:", r)
