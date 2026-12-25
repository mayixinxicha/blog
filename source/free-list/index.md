---
title: 资源清单
date: 2026-11-12 19:40:00
updated: 2026-12-17 23:05:00
type:
---

<style>
/* 资源清单卡片网格（fl- 前缀只作用于本页） */
/* 页头信任区：定位语 + 锚点导航 */
.fl-lead{font-size:14px;line-height:1.7;color:var(--anzhiyu-secondtext,#6b7280);margin:4px 0 16px}
.fl-nav{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 10px}
.fl-navi{display:inline-flex;align-items:center;gap:8px;font-size:13px;padding:7px 14px;border-radius:20px;background:var(--anzhiyu-secondbg,#f7f8fa);border:1px solid var(--anzhiyu-card-border,#eef1f6);color:var(--anzhiyu-fontcolor,#363636);transition:border-color .2s,color .2s}
#article-container .fl-navi{border:1px solid var(--anzhiyu-card-border,#eef1f6);text-decoration:none}
#article-container .fl-navi:hover{border-color:var(--anzhiyu-theme,#425aef);color:var(--anzhiyu-theme,#425aef)}
.fl-dot{width:8px;height:8px;border-radius:50%;flex:none}
.fl-upd{font-size:12px;opacity:.55;margin-left:auto;white-space:nowrap}
/* 分组标题：色点 + 标题 + 右侧细线 */
.fl-sec{display:flex;align-items:center;gap:14px;margin:36px 0 16px;scroll-margin-top:80px}
#article-container .fl-sec h2{margin:0;border:none;padding:0;font-size:16px;font-weight:700;display:flex;align-items:center;gap:8px;line-height:1.2}
.fl-sec-line{flex:1;height:1px;background:var(--anzhiyu-card-border,#e3e8f0)}
/* 卡片：三层明度阶梯 + 整卡可点 + 统一行高 */
.fl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));grid-auto-rows:auto;gap:16px;margin:0 0 8px}
.fl-card{position:relative;display:flex;flex-direction:column;gap:12px;min-height:190px;background:var(--anzhiyu-card-bg,#fff);border:1px solid var(--anzhiyu-card-border,#eef1f6);border-radius:12px;padding:18px 20px;box-shadow:0 1px 5px rgba(60,80,130,.05);transition:box-shadow .3s ease,transform .3s ease}
.fl-card:hover{box-shadow:0 8px 22px rgba(50,70,120,.13);transform:translateY(-2px)}
/* 名称行：首字母圆 + 名称 + 结论徽章 */
.fl-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.fl-ico{width:34px;height:34px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;font-style:normal;flex:none}
#article-container .fl-card h4{margin:0;font-size:18px;font-weight:700;flex:1;min-width:0}
#article-container .fl-card h4 a{color:var(--anzhiyu-fontcolor,#363636);border:none !important;text-decoration:none !important}
/* 整卡可点：名称链接铺满卡片 */
#article-container .fl-card h4 a::after{content:'';position:absolute;inset:0;z-index:1}
.fl-card:hover h4 a{color:var(--anzhiyu-theme,#425aef) !important}
.fl-arrow{font-size:12px;font-weight:400;opacity:.4;margin-left:4px}
/* 实测结论徽章：二态 */
.fl-badge{font-size:11.5px;line-height:1;padding:6px 10px;border-radius:20px;white-space:nowrap;font-weight:500}
.b-ok{background:rgba(16,185,129,.12);color:#0d9668}
.b-cond{background:rgba(217,119,6,.14);color:#a8650a}
.fl-desc{font-size:13px;line-height:1.7;color:var(--anzhiyu-secondtext,#6b7280);margin:0}
#article-container .fl-desc strong{color:var(--anzhiyu-fontcolor,#363636);font-weight:600}
#article-container .fl-desc strong.rd{color:#c04851}
/* 证据胶囊行（浮在整卡链接上层） */
.fl-foot{position:relative;z-index:2;margin-top:auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.fl-tag{font-size:12px;line-height:1;padding:8px 13px;border-radius:20px;font-weight:400;background:rgba(127,127,127,.09);color:var(--anzhiyu-secondtext,#6b7280)}
#article-container .fl-chip{font-size:12px;line-height:1;padding:8px 14px !important;border-radius:20px;font-weight:500;display:inline-flex;align-items:center}
#article-container .fl-chip,#article-container .fl-chip:hover{border:none !important;text-decoration:none !important}
#article-container .fl-chip:hover{opacity:.8}
.g-blue .fl-chip{background:rgba(64,158,255,.08);color:#2f7fd0;box-shadow:inset 0 0 0 1px rgba(64,158,255,.45)}
.g-purple .fl-chip{background:rgba(168,85,247,.08);color:#8b3fd6;box-shadow:inset 0 0 0 1px rgba(168,85,247,.45)}
.g-green .fl-chip{background:rgba(16,185,129,.08);color:#0d9668;box-shadow:inset 0 0 0 1px rgba(16,185,129,.45)}
.g-amber .fl-chip{background:rgba(217,119,6,.08);color:#b06f0a;box-shadow:inset 0 0 0 1px rgba(217,119,6,.45)}
.g-cyan .fl-chip{background:rgba(8,145,178,.08);color:#0e7f9e;box-shadow:inset 0 0 0 1px rgba(8,145,178,.45)}
.g-pink .fl-chip{background:rgba(219,39,119,.08);color:#c0357f;box-shadow:inset 0 0 0 1px rgba(219,39,119,.45)}
.g-indigo .fl-chip{background:rgba(99,102,241,.08);color:#4f52d4;box-shadow:inset 0 0 0 1px rgba(99,102,241,.45)}
.g-teal .fl-chip{background:rgba(20,184,166,.08);color:#0f9488;box-shadow:inset 0 0 0 1px rgba(20,184,166,.45)}
.g-orange .fl-chip{background:rgba(249,115,22,.08);color:#c2570a;box-shadow:inset 0 0 0 1px rgba(249,115,22,.45)}
.g-lime .fl-chip{background:rgba(101,163,13,.08);color:#4d7c0f;box-shadow:inset 0 0 0 1px rgba(101,163,13,.45)}
.g-meta .fl-chip{background:rgba(8,102,255,.08);color:#0a66d0;box-shadow:inset 0 0 0 1px rgba(8,102,255,.45)}
.fl-meta{text-align:center;font-size:13px;line-height:2;opacity:.6;margin-top:26px}
#article-container .fl-meta a{color:var(--anzhiyu-theme,#425aef);text-decoration:none;border:none}
@media (max-width:768px){.fl-grid{grid-template-columns:1fr;gap:12px;grid-auto-rows:auto}.fl-sec{margin:30px 0 14px}.fl-upd{width:100%;margin-left:0}}
</style>

<p class="fl-lead">只收实测合格项——每条都跑过完整实测流程，附实测文章可查过程；测不过的不挂，过期即撤。</p>
<div class="fl-nav">
  <a class="fl-navi" href="#fl-ucard"><span class="fl-dot" style="background:#db2777"></span>虚拟卡 6</a>
  <a class="fl-navi" href="#fl-number"><span class="fl-dot" style="background:#6366f1"></span>海外号码 8</a>
  <a class="fl-navi" href="#fl-rtb"><span class="fl-dot" style="background:#f97316"></span>实测项目 1</a>
  <a class="fl-navi" href="#fl-abroad"><span class="fl-dot" style="background:#65a30d"></span>海外账户 2</a>
  <a class="fl-navi" href="#fl-ai"><span class="fl-dot" style="background:#0866ff"></span>AI 订阅 1</a>
  <a class="fl-navi" href="#fl-ipbuy"><span class="fl-dot" style="background:#0891b2"></span>代理采购 1</a>
  <a class="fl-navi" href="#fl-line"><span class="fl-dot" style="background:#d97706"></span>线路订阅 3</a>
  <a class="fl-navi" href="#fl-utex"><span class="fl-dot" style="background:#14b8a6"></span>USDT 教程 2</a>
  <a class="fl-navi" href="#fl-proxy"><span class="fl-dot" style="background:#10b981"></span>代理工具 2</a>
  <a class="fl-navi" href="#fl-net"><span class="fl-dot" style="background:#409eff"></span>网络检测 5</a>
  <a class="fl-navi" href="#fl-leak"><span class="fl-dot" style="background:#a855f7"></span>泄漏排查 2</a>
  <span class="fl-upd">最近更新 2026-12-23</span>
</div>

<div class="fl-sec g-pink" id="fl-ucard"><h2><span class="fl-dot" style="background:#db2777"></span>虚拟卡</h2><span class="fl-sec-line"></span></div>
<div class="fl-grid g-pink">
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(219,39,119,.1);color:#c0357f">M</i><h4><a href="https://paymaya.onelink.me/xYdL/4yogfgro" target="_blank" rel="noopener nofollow">Maya<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">菲律宾持牌数字银行，0 开卡费 0 月费，绑微信消费实测闭环，可出银行英文地址证明；<strong>前置菲律宾手机号（DITO 方案）+ 大陆护照</strong>。</p>
    <div class="fl-foot"><span class="fl-tag">需菲律宾号</span><a class="fl-chip" href="/p/dito/">菲律宾手机号 →</a><a class="fl-chip" href="/p/maya/">Maya 开卡 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(219,39,119,.1);color:#c0357f">R</i><h4><a href="https://wap.roogoo.shop/register?inviteCode=45kpba" target="_blank" rel="noopener nofollow">Roogoo 乐享卡<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">旧乐享卡已下架，新卡<strong>乐享Ⅱ（BIN 454924）</strong>：2.6% 手续费、10 USD 保证金、0.5/月管理费，不支持终身 0 费率；首张填邀请码 0 开卡。</p>
    <div class="fl-foot"><span class="fl-tag">需实名</span><a class="fl-chip" href="/p/roogoo/">Roogoo 开卡 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(219,39,119,.1);color:#c0357f">B</i><h4><a href="https://biyapay.com/re/22160358" target="_blank" rel="noopener nofollow">BiyaPay<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">速捷卡 <strong>Visa 段 0 开卡费</strong>，链上充值 1 分钟到账；全球消费卡可绑 Google Pay / Apple Pay，直订 ChatGPT / Claude，AI 段 1 USD 备选。</p>
    <div class="fl-foot"><span class="fl-tag">需实名</span><a class="fl-chip" href="/p/biyapay/">BiyaPay 开卡 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(219,39,119,.1);color:#c0357f">B</i><h4><a href="https://www.bybitglobal.com/invite?ref=6GJL7E6" target="_blank" rel="noopener nofollow">Bybit<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">0 开卡费 0 验证费，大陆身份证可开；<strong>微信绑卡直付</strong>，首刷 ¥20.6 明细逐项拆解。</p>
    <div class="fl-foot"><span class="fl-tag">需实名</span><a class="fl-chip" href="/p/bybit/">Bybit 开卡 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(219,39,119,.1);color:#c0357f">G</i><h4><a href="https://app.bxjddjt.com/card/redirect?key=invite&invite_code=LUWUAHNYEH" target="_blank" rel="noopener nofollow">Gate AI Card<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-cond">⚠ 有条件</span></div>
    <p class="fl-desc">限时 0 开卡费，可绑微信 / 支付宝；<strong>60 USDT 门槛（首充 10 + 保证金 50）</strong>先看懂再开。</p>
    <div class="fl-foot"><span class="fl-tag">需实名</span><a class="fl-chip" href="/p/gate/">Gate 开卡 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(219,39,119,.1);color:#c0357f">M</i><h4><a href="https://mp.net/i/mp_fkrgj2" target="_blank" rel="noopener nofollow">MPChat 云影卡<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">开卡返 5 U 实付净 5 USD，一级认证即用；<strong>微信 / 支付宝 / AI 订阅</strong>都支持。</p>
    <div class="fl-foot"><span class="fl-tag">需实名</span><a class="fl-chip" href="/p/mpchat/">MPChat 开卡 →</a></div>
  </div>
</div>

<div class="fl-sec g-indigo" id="fl-number"><h2><span class="fl-dot" style="background:#6366f1"></span>海外号码</h2><span class="fl-sec-line"></span></div>
<div class="fl-grid g-indigo">
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(99,102,241,.1);color:#4f52d4">h</i><h4><a href="https://hero-sms.com/?ref=1896437" target="_blank" rel="noopener nofollow">hero-sms<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-cond">⚠ 有条件</span></div>
    <p class="fl-desc">接码平台收 TG 验证码，20 分钟退款闭环实测；<strong>号源是循环号</strong>，长期保号请走 eSIM。</p>
    <div class="fl-foot"><span class="fl-tag">按条付费</span><a class="fl-chip" href="/p/telegram/">TG 注册排查 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(99,102,241,.1);color:#4f52d4">X</i><h4><a href="https://xesim.cc/?DIST=Q05FHV8" target="_blank" rel="noopener nofollow">Xesim X7<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">蓝牙卡托写卡收码，免拔卡切换三端通用；官网入口含返佣，<strong>粉丝码 xiexiaoer 再省 10%</strong>。</p>
    <div class="fl-foot"><span class="fl-tag">需卡托</span><a class="fl-chip" href="/p/xesim/">卡托实测 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(99,102,241,.1);color:#4f52d4">账</i><h4><a href="https://acc15905938.acceboy.com/" target="_blank" rel="noopener nofollow">账号星球<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-cond">⚠ 有条件</span></div>
    <p class="fl-desc">出海账号交易平台，苹果 ID、TG、谷歌 ID、AI 订阅全品类，<strong>促销码 xiexiaoer 立减 5 元</strong>；第三方商家市场，<strong>质保与发货时效各店不同</strong>，下单看清标注。</p>
    <div class="fl-foot"><span class="fl-tag">支付宝</span><a class="fl-chip" href="/p/appleid/">Apple ID 注册 →</a><a class="fl-chip" href="/p/google/">谷歌账号注册 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(99,102,241,.1);color:#4f52d4">游</i><h4><a href="/p/uhb/">游惠宝<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">香港 +852 原生号 36 港币/年免插卡；小程序收码，<strong>推荐码 xiexiaoer 立减 3 港币</strong>。教程卡，点卡片看全程实测。</p>
    <div class="fl-foot"><span class="fl-tag">需护照</span><a class="fl-chip" href="/p/uhb/">号卡实测 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(99,102,241,.1);color:#4f52d4">乌</i><h4><a href="/p/estonia/">乌龟卡<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">爱沙尼亚 +372 无需实名 €5.79 买断；WhatsApp 收码秒到，<strong>塔林 IP 100/100</strong>。教程卡，点卡片看全程实测。</p>
    <div class="fl-foot"><span class="fl-tag">免实名</span><a class="fl-chip" href="/p/estonia/">号卡实测 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(99,102,241,.1);color:#4f52d4">S</i><h4><a href="/p/saily/">Saily<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">美区 +1 包年 $6.99；TG 收码当场到，<strong>国行手机配卡托能用</strong>。教程卡，点卡片看全程实测。</p>
    <div class="fl-foot"><span class="fl-tag">需实名</span><a class="fl-chip" href="/p/saily/">号卡实测 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(99,102,241,.1);color:#4f52d4">D</i><h4><a href="/p/dito/">DITO<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">菲律宾实名号约 10 元，一年 5 元保号；<strong>无返佣体系</strong>，中间没人赚差价。教程卡，点卡片看全程实测。</p>
    <div class="fl-foot"><span class="fl-tag">需护照</span><a class="fl-chip" href="/p/dito/">号卡实测 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(99,102,241,.1);color:#4f52d4">E</i><h4><a href="/p/eskimo/">Eskimo<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">纯流量线无号码，<strong>0 元领 2GB 双双无过期</strong>；新加坡 Singtel 原生 IP 纯净度 100/100。教程卡，点卡片看全程实测。</p>
    <div class="fl-foot"><span class="fl-tag">免实名</span><a class="fl-chip" href="/p/eskimo/">流量卡实测 →</a></div>
  </div>
</div>

<div class="fl-sec g-orange" id="fl-rtb"><h2><span class="fl-dot" style="background:#f97316"></span>实测项目</h2><span class="fl-sec-line"></span></div>
<div class="fl-grid g-orange">
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(249,115,22,.12);color:#c2570a">任</i><h4><a href="https://tg.bd.cn/#/pages/login/register?invite_code=6447389&qd=self_team_ios" target="_blank" rel="noopener nofollow">任推邦<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">0 入驻费的 APP 拉新聚合，夸克/百度/迅雷网盘任务都能接；<strong>大厅标价≠实得</strong>——单价按推广等级分档，提现 10 元门槛（报错实拍）。老账号两年累计 268.20 全部到账。</p>
    <div class="fl-foot"><span class="fl-tag">免费入驻</span><a class="fl-chip" href="/p/rtb/">注册到提现实测 →</a></div>
  </div>
</div>

<div class="fl-sec g-lime" id="fl-abroad"><h2><span class="fl-dot" style="background:#65a30d"></span>海外账户</h2><span class="fl-sec-line"></span></div>
<div class="fl-grid g-lime">
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(101,163,13,.12);color:#4d7c0f">W</i><h4><a href="https://wise.com/invite/ilpc/fanhongx1" target="_blank" rel="noopener nofollow">Wise<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">0 月费多币种账户，大陆身份证 19 分钟过 KYC；<strong>U 卡直充 4 分钟到账</strong>，借记卡大陆开不了。</p>
    <div class="fl-foot"><span class="fl-tag">需实名</span><a class="fl-chip" href="/p/wise/">开户实测 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(101,163,13,.12);color:#4d7c0f">Q</i><h4><a href="/p/quppy/">Quppy<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">欧洲 IBAN 账户，0 余额免费导出英文 PDF 账户证明；邮箱注册免手机号，护照 KYC 约 1 分钟。<strong>地址填完改不了，证明过审率以各平台风控为准</strong>。</p>
    <div class="fl-foot"><span class="fl-tag">需港区 ID</span><a class="fl-chip" href="/p/quppy/">开户实测 →</a></div>
  </div>
</div>

<div class="fl-sec g-meta" id="fl-ai"><h2><span class="fl-dot" style="background:#0866ff"></span>AI 订阅</h2><span class="fl-sec-line"></span></div>
<div class="fl-grid g-meta">
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(8,102,255,.1);color:#0866ff">M</i><h4><a href="/p/muse/">Muse<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">Meta 官方个人 AI 智能体，一个邮箱免手机号直注；<strong>邀请码双方各得 10 亿词元、标注从不过期</strong>；实测视频生成 / 30 天排期 / XLSX 导出，绑卡验证虚拟卡可过。</p>
    <div class="fl-foot"><span class="fl-tag">免手机号</span><a class="fl-chip" href="/p/muse/">注册实测 →</a></div>
  </div>
</div>

<div class="fl-sec g-cyan" id="fl-ipbuy"><h2><span class="fl-dot" style="background:#0891b2"></span>代理采购</h2><span class="fl-sec-line"></span></div>
<div class="fl-grid g-cyan">
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(8,145,178,.12);color:#0e7f9e">I</i><h4><a href="https://www.ipequal.com/?ref=87546ecbfd" target="_blank" rel="noopener nofollow">IPEqual<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">独享静态 ISP，订阅导入今天买今天用；<strong>商品页「风险 0」是营销口径</strong>，三家检测站三种说法。五家里唯一花钱实测在用的一条，其余四家未测不上卡。</p>
    <div class="fl-foot"><span class="fl-tag">需付费</span><a class="fl-chip" href="/p/ip-type/">独享IP≠住宅 →</a></div>
  </div>
</div>

<div class="fl-sec g-amber" id="fl-line"><h2><span class="fl-dot" style="background:#d97706"></span>线路订阅</h2><span class="fl-sec-line"></span></div>
<div class="fl-grid g-amber">
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(217,119,6,.12);color:#b06f0a">C</i><h4><a href="https://www.cocoduck.site/auth/register?code=b818c7d192" target="_blank" rel="noopener nofollow">Cocoduck<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">试水档 ¥17/月，白天档 4K 零丢帧；<strong>注册有验证门</strong>，返佣链接邀请码自动填。</p>
    <div class="fl-foot"><span class="fl-tag">需付费</span><a class="fl-chip" href="/p/budget/">三档预算 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(217,119,6,.12);color:#b06f0a">红</i><h4><a href="https://hxlove25s.cc/web/#/login?code=gsLi8Y1t" target="_blank" rel="noopener nofollow">红杏云<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">流量档 ¥28.80/月 200G，分组 16+ 超预期；<strong>节点失活是常态</strong>，测延迟换节点是基本功。</p>
    <div class="fl-foot"><span class="fl-tag">需付费</span><a class="fl-chip" href="/p/budget/">三档预算 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(217,119,6,.12);color:#b06f0a">白</i><h4><a href="https://www.sibker.com/register?invite_code=zKeNqUeY" target="_blank" rel="noopener nofollow">白月光<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">进阶档 月均 ¥33，约 70 个地区冷门大洲都有；<strong>按用量对号入座</strong>，别为用不到的量付钱。</p>
    <div class="fl-foot"><span class="fl-tag">需付费</span><a class="fl-chip" href="/p/budget/">三档预算 →</a></div>
  </div>
</div>

<div class="fl-sec g-teal" id="fl-utex"><h2><span class="fl-dot" style="background:#14b8a6"></span>USDT 教程</h2><span class="fl-sec-line"></span></div>
<div class="fl-grid g-teal">
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(20,184,166,.1);color:#0f9488">币</i><h4><a href="https://www.bsmkweb.net/referral/earn-together/refer2earn-usdc/claim?hl=zh-CN&ref=GRO_28502_O81PI" target="_blank" rel="noopener nofollow">币安 Binance<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">大陆身份证 6 分钟过 KYC，支付宝买入 4 分钟成交；<strong>BEP20 提币费 0.01 USDT</strong>，32 秒到账 Roogoo。</p>
    <div class="fl-foot"><span class="fl-tag">需实名</span><a class="fl-chip" href="/p/binance/">币安 买USDT →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(20,184,166,.1);color:#0f9488">欧</i><h4><a href="https://www.mitkzrhvxpw.net/join/B3U3HC2O" target="_blank" rel="noopener nofollow">欧易 OKX<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">微信买入 5 分钟放币；<strong>TRC20 提币费 2 USDT</strong>，10 USDT 门槛报错实录。</p>
    <div class="fl-foot"><span class="fl-tag">需实名</span><a class="fl-chip" href="/p/okx/">欧易 买USDT →</a></div>
  </div>
</div>

<div class="fl-sec g-green" id="fl-proxy"><h2><span class="fl-dot" style="background:#10b981"></span>代理工具</h2><span class="fl-sec-line"></span></div>
<div class="fl-grid g-green">
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(16,185,129,.14);color:#0d9668">C</i><h4><a href="https://github.com/clash-verge-rev/clash-verge-rev" target="_blank" rel="noopener nofollow">Clash Verge Rev<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">Win/Mac 桌面端节点客户端，系统代理+TUN 模式<strong>环境搭建全程实测</strong>。</p>
    <div class="fl-foot"><span class="fl-tag">开源免费</span><a class="fl-chip" href="/p/net-setup/">四端配置 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(16,185,129,.14);color:#0d9668">S</i><h4><a href="https://apps.apple.com/app/shadowrocket/id932747118" target="_blank" rel="noopener nofollow">Shadowrocket 小火箭<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">iOS 端节点客户端，<strong>美区 Apple ID 绑卡直下正版</strong>。</p>
    <div class="fl-foot"><span class="fl-tag">需付费</span><a class="fl-chip" href="/p/net-setup/">四端配置 →</a><a class="fl-chip" href="/p/appleid/">Apple ID 注册 →</a></div>
  </div>
</div>

<div class="fl-sec g-blue" id="fl-net"><h2><span class="fl-dot" style="background:#409eff"></span>网络检测</h2><span class="fl-sec-line"></span></div>
<div class="fl-grid g-blue">
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(64,158,255,.12);color:#2f7fd0">i</i><h4><a href="https://ip.sb" target="_blank" rel="noopener nofollow">ip.sb<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">出口 IP 纯净度打分，<strong>100/100=干净</strong>；免费免注册，多篇实测口径一致。</p>
    <div class="fl-foot"><span class="fl-tag">免注册</span><a class="fl-chip" href="/p/ip-check/">IP 四步自查 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(64,158,255,.12);color:#2f7fd0">i</i><h4><a href="https://ipinfo.io" target="_blank" rel="noopener nofollow">ipinfo.io<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">ASN/归属/ISP 类型三硬指标+地理定位，免注册；「~10 devices」这类共享信号<strong>只能定性、不能数人头</strong>。</p>
    <div class="fl-foot"><span class="fl-tag">免注册</span><a class="fl-chip" href="/p/ip-check/">IP 四步自查 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(64,158,255,.12);color:#2f7fd0">S</i><h4><a href="https://scamalytics.com" target="_blank" rel="noopener nofollow">Scamalytics<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-cond">⚠ 有条件</span></div>
    <p class="fl-desc">欺诈分+代理判定区；<strong>分数低≠住宅</strong>，往下滑看原因清单。</p>
    <div class="fl-foot"><span class="fl-tag">免注册</span><a class="fl-chip" href="/p/ip-check/">IP 四步自查 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(64,158,255,.12);color:#2f7fd0">p</i><h4><a href="https://ping0.cc" target="_blank" rel="noopener nofollow">ping0.cc<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-cond">⚠ 有条件</span></div>
    <p class="fl-desc">中文一页全：IP 类型/风控值/原生判定/共享人数/ASN 历史；<strong>类型标签和别家打架是常态，别投票</strong>。</p>
    <div class="fl-foot"><span class="fl-tag">免注册</span><a class="fl-chip" href="/p/ip-check/">IP 四步自查 →</a><a class="fl-chip" href="/p/ip-type/">独享IP≠住宅 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(64,158,255,.12);color:#2f7fd0">A</i><h4><a href="https://www.abuseipdb.com" target="_blank" rel="noopener nofollow">AbuseIPDB<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">黑名单前科查询，0%=没惹过事；Usage Type 与类型判定是两回事。</p>
    <div class="fl-foot"><span class="fl-tag">免注册</span><a class="fl-chip" href="/p/ip-check/">IP 四步自查 →</a></div>
  </div>
</div>

<div class="fl-sec g-purple" id="fl-leak"><h2><span class="fl-dot" style="background:#a855f7"></span>泄漏排查</h2><span class="fl-sec-line"></span></div>
<div class="fl-grid g-purple">
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(168,85,247,.12);color:#8b3fd6">B</i><h4><a href="https://browserleaks.com/webrtc" target="_blank" rel="noopener nofollow">BrowserLeaks WebRTC<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">检测 WebRTC 绕过代理拿到真实 IP；<strong class="rd">页面出现本地运营商 IP 即不合格</strong>。</p>
    <div class="fl-foot"><span class="fl-tag">免注册</span><a class="fl-chip" href="/p/net-setup/">四端配置 →</a></div>
  </div>
  <div class="fl-card">
    <div class="fl-top"><i class="fl-ico" style="background:rgba(168,85,247,.12);color:#8b3fd6">B</i><h4><a href="https://browserleaks.com/dns" target="_blank" rel="noopener nofollow">BrowserLeaks DNS<span class="fl-arrow">↗</span></a></h4><span class="fl-badge b-ok">✓ 实测通过</span></div>
    <p class="fl-desc">检测域名解析是否仍走本地（备选 dnsleaktest.com）；<strong class="rd">结果里出现国内 DNS 即不合格</strong>。</p>
    <div class="fl-foot"><span class="fl-tag">免注册</span><a class="fl-chip" href="/p/net-setup/">四端配置 →</a></div>
  </div>
</div>

<div class="fl-meta">收录规则见页头 · 部分链接含邀请返佣，不影响实测结论 · 随实测进度滚动更新<br>不想自己折腾的出口：<a href="https://shop.xiaomimiai.com" target="_blank" rel="noopener nofollow">谢小二AI小店</a></div>
