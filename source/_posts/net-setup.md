---
title: Clash、小火箭（Shadowrocket）、v2rayNG 配置教程：安卓、iPhone、Win、Mac四端图文（2026 版）
date: 2026-11-26
categories: [网络环境]
tags: [网络环境, Clash, Shadowrocket, 小火箭, v2rayNG, Clash Verge Rev, 代理客户端, 配置教程]
cover: /images/2026-11/net-setup/cover.svg
description: 从下载到连上的四端配置实录：v2rayNG、Shadowrocket、Clash Verge Rev 各一套（安卓 / iPhone / Windows / Mac），每一步都有截图，含 TUN 改名、系统服务、终端代理、全局路由默认值这些全网教程不写的坑，附 WebRTC / DNS 泄漏三项验收与五种连不上排查。
---

先说清楚这篇只做一件事：从下载到连上，四端各一套。四端不是凑数——同一个订阅在安卓和 iPhone 上的坑完全不同，网上教程大多只写一端，剩下一端靠猜；这篇每端都是完整实录，关键几步都有图，TUN 改名、系统服务这些全网教程不写的坑也一并收了。

你现在在哪一步？

- 已经有一份订阅（服务商后台复制的那条链接）——直接往下读；
- 还没有订阅，日常看剧、刷视频、查资料——先看[《看剧、刷视频、查资料：日常访问海外网站，不订 AI，三档预算哪档够用（2026 版）》](/p/budget/)，挑够用的最低档订上再回来，装和配这篇全包；
- 还没有订阅，目标就是订 AI——直接看[《独享 IP 不等于住宅 IP：要订 AI、做账号，一张对照表别买错档》](/p/ip-type/)，AI 对出口档位的要求和看剧不是一个档，别按看剧的预算买错档。

## 先把丑话说在前面

这篇**不教怎么选出口**。线路订阅、独享 IP、自建 VPS 各要花多少钱、不订 AI 的日常用法哪档够用，另有一篇[《看剧、刷视频、查资料：日常访问海外网站，不订 AI，三档预算哪档够用（2026 版）》](/p/budget/)算给你看；要订 AI 怎么选档，看[《独享 IP 不等于住宅 IP：要订 AI、做账号，一张对照表别买错档（2026 版）》](/p/ip-type/)——这里都不重复。

这篇**不解决"换了 IP 账号还是被封"**。工具只管把路修通；路修通了账号照样被封，那是环境干不干净的问题，另见[《换了 IP，账号还是被封：三层排查，改错一层等于白改》](/p/ban-check/)和[《IP 干不干净怎么看：四步自查，全用免费工具，查完知道要不要换（2026 版）》](/p/ip-check/)。

这篇也**不保证你看完就不被封**。所有客户端只能做到"连上"，做不到"干净"。

**写给谁**：想动手把客户端配起来的人——四端里至少有一台还没配好。
**不适合谁**：只想看视频不想读图的，这篇的价值有限。

## 利益声明

- 这一篇没有任何返佣链接，也不涉及推荐任何服务商——装客户端本身不需要向任何平台付钱、不需要注册任何账号，唯一要花钱的是小火箭（下条）和你的订阅。全文下载地址只有两个来源：GitHub 官方仓库、App Store，没有任何"从这里注册我拿提成"的链接；
- 四个客户端里三个开源免费，唯一收费的是 iPhone 的 Shadowrocket（美区标价 2.99 美元，一次买断；各区定价略有差异，以你商店页面标价为准；iOS 没有可用的开源替代，这是它贵的原因）；
- 服务商选哪家，是后面预算篇、选线篇的主题——那几篇会给出我当时在用的服务商，**有返佣会当场明标**。截图里的配置名、订阅链接和域名已打码，节点名保留原样。

## 可信度标记

- ✅ 实测：本人四端实拍，截图就在文里
- ✓ 官方：出自软件官方文档或仓库说明
- ⚠️ 未测：不是本人实测，也没有官方文档，样本少，只作参考

## 四端锚点表

| 设备 | 用什么 | 特殊门槛 | 直接跳 |
|---|---|---|---|
| 安卓 | v2rayNG（免费开源） | 无 | [第 1 节](#第-1-节-·-安卓：v2rayNG-从零到连上（教学样板）) |
| iPhone | Shadowrocket / 小火箭（美区标价 $2.99 买断） | **要先有外区 Apple ID**（App Store 里的港区、台区、美区这些都算；本文这单用的是繁体中文区商店），买 App 需要（还没有的话见[《美区 Apple ID 注册实测》](/p/appleid/)） | [第 2 节](#第-2-节-·-iPhone：Shadowrocket（小火箭），门槛在-App-之外) |
| Windows | Clash Verge Rev（免费开源） | 无 | [第 3 节](#第-3-节-·-Windows：Clash-Verge-Rev，装完记得把两个模式都打开) |
| Mac | Clash Verge Rev（免费开源） | 无 | [第 4 节](#第-4-节-·-Mac：Clash-Verge-Rev，只讲两个差异) |

四个客户端导入订阅的操作几乎一样：都是"粘贴一条链接、点一下导入"。第 1 节按教学样板写全，后面三节只讲不一样的地方，重复的不再啰嗦。

---

## 第 1 节 · 安卓：v2rayNG 从零到连上（教学样板）

> 前置：一部安卓手机 + 一份可用订阅（服务商后台复制的那条链接）
> 耗时：约 10 分钟
> 卡住看哪张图：图2（未备案警告）、图8（授权弹窗）

### 第 1 步：下载——只认官方仓库

v2rayNG 的安装包只在它的 [GitHub releases 页](https://github.com/2dust/v2rayNG/releases)发布（✓官方）。页面上如果挂着 **Pre-release** 标签，那是预览版，往下拉找不带这个标签的最新正式版；哪天顶上那条不挂标签了，说明它已经转正，直接下顶上那条就可以。别从任何网盘、任何"打包分享"下载——安装包被二次打包夹带私货的案例并不少（⚠️未测）。

<figure><img src="/images/2026-11/net-setup/fig01-gh-releases.webp" alt="图1 v2rayNG 官方 releases 页"><div class="fig-cap">图1｜v2rayNG 官方 releases 页：认准地址栏和 Pre-release 标签——挂标签的是预览版，正式版往下拉</div></figure>

注意：这里有一个一定会遇到的分叉——v2rayNG 在 GitHub 和 Google Play 是**两个不同签名的版本**，装了其中一个，另一个无法覆盖安装（✓官方，见 [2dust 仓库 README](https://github.com/2dust/v2rayNG)）。装了哪个渠道，以后升级就一直用哪个渠道，来回换只会反复卸载重装。Play 上搜不到就以 GitHub 为准，功能没有差别。

**下载卡住了怎么办**

✅实测：GitHub releases 页国内直连能打开——这篇所有截图都是直连拍的，就是慢，几十 MB 的包等它下完就行。等不起：切手机流量再试，蜂窝网络直连 GitHub 的成功率比家宽高（✅实测，图1 就是手机直连打开的）；还不行就深夜或清晨错峰（⚠️未测）。网上各种"GitHub 加速镜像"本文不提供具体地址——镜像站无法验证安装包有没有被篡改，而且死得快。真要用第三方镜像，装完第一件事：核对版本号与官方 releases 页显示的一致，对不上就删掉重下。

### 第 2 步：安装——"未备案"警告是常态

国产系统（鸿蒙、各定制 UI）的安装器大概率提示"应用未备案，存在风险"。GitHub 官方仓库的包没有在国内应用商店备案，走这个提示是流程的一部分，不是包有问题。确认来源是第 1 步的官方 releases 页，点弹窗里的"了解风险"进详情页，勾选"已了解此应用存在风险"，底部的"仍然安装"才会变亮。

<div class="fig-row cols-3">
  <figure><img src="/images/2026-11/net-setup/fig02-unregistered.webp" alt="图2 安装器未备案提示"><div class="fig-cap">图2｜系统安装器的"应用未备案"安全提示——官方仓库的包没在国内备案，走这个提示是常态</div></figure>
  <figure><img src="/images/2026-11/net-setup/fig03-risk-detail.webp" alt="图3 风险详情页"><div class="fig-cap">图3｜风险详情页：勾选"已了解此应用存在风险"，底部"仍然安装"按钮才会变亮</div></figure>
  <figure><img src="/images/2026-11/net-setup/fig04-installed.webp" alt="图4 安装完成"><div class="fig-cap">图4｜安装完成</div></figure>
</div>

### 第 3 步：导入订阅

首次打开是空的，正常。点右上角 **➕**，选"**从剪贴板导入**"（订阅链接提前在服务商后台复制好），导入后点一下更新。

成功的标志：节点列表从空变满。如果列表没出来，九成是链接没复制全，回服务商后台重新复制整条。

<div class="fig-row">
  <figure><img src="/images/2026-11/net-setup/fig05-empty-state.webp" alt="图5 首次打开的空状态"><div class="fig-cap">图5｜首次打开的空状态：没有配置是正常的，下一步导入</div></figure>
  <figure><img src="/images/2026-11/net-setup/fig06-imported.webp" alt="图6 导入成功"><div class="fig-cap">图6｜导入成功：配置卡片出现，节点列表从空变满</div></figure>
</div>

订阅链接**永远只从你的服务商后台复制**——别人发你的"现成链接"不要用。二手链接被大量转发后，节点被墙、账号被停的案例都见过（⚠️未测）。

### 第 4 步：选节点、连接

节点列表先看地区再看名字——先随便选一个近地区的，延迟是测速出来的，连上之后再拿它比才准。单击选中节点，点底部连接按钮。

<figure><img src="/images/2026-11/net-setup/fig07-node-list.webp" alt="图7 节点列表"><div class="fig-cap">图7｜节点列表：还没连，先看地区；右边数字是测速结果，连上之后再拿它比</div></figure>

第一次连接会弹系统级"**VPN 连接请求**"，点确定。这个弹窗只出现一次，误点了"取消"要去系统设置里找回（设置页顶部搜索框搜"VPN"就能找到）——弹窗里那句"在 VPN 处于活动状态时，您的屏幕顶部会显示钥匙图标"，其实已经把验收标准写在上面了。

连接成功的标志有两个，缺一不可：App 内状态翻转（底部按钮从 ▶ 变成 ■、文字变成"已连接"）+ 状态栏出现 VPN 小钥匙图标。

<div class="fig-row">
  <figure><img src="/images/2026-11/net-setup/fig08-vpn-request.webp" alt="图8 VPN 连接请求弹窗"><div class="fig-cap">图8｜系统级 VPN 连接请求弹窗：只出现一次，误点了要去设置里找回</div></figure>
  <figure><img src="/images/2026-11/net-setup/fig09-connected.webp" alt="图9 连接成功"><div class="fig-cap">图9｜连接成功：App 内状态翻转 + 通知栏的 VPN 小钥匙，两个标志齐了才算数</div></figure>
</div>

### 第 5 步：验收

手机浏览器打开 [ip.sb](https://ip.sb)，显示的应该是节点所在地区，不再是你的本地运营商。

<figure><img src="/images/2026-11/net-setup/fig10-verify-ip.webp" alt="图10 验收"><div class="fig-cap">图10｜验收：浏览器里看到的已经是节点地区的 IP，不再是本地运营商</div></figure>

到这里能上网了。但能上网不等于环境干净——干不干净怎么查，第 5 节验收完再说。

> **卡住了怎么办**：跳到[第 6 节《五种连不上》](#第-6-节-·-五种连不上（按出现频率排，各给一句指向）)，对照症状找。不指向任何群、任何客服。

节末备选：**[ClashMetaForAndroid（CMFA）官方仓库](https://github.com/MetaCubeX/ClashMetaForAndroid)**——另一款主流开源安卓客户端（mihomo 内核，与 v2rayNG 的 Xray 内核不同源），订阅大多通用，仍在维护但发版节奏慢（✓官方），v2rayNG 用不顺再换它。

---

## 第 2 节 · iPhone：Shadowrocket（小火箭），门槛在 App 之外

> 前置：**外区 Apple ID**（什么叫外区，锚点表里有定义）+ 一份可用订阅 + 约 3 美元（美区标价 2.99，一次买断；各区略有差异，以商店页面为准）
> 耗时：约 10 分钟（不含注册 ID 的时间）
> 卡住看哪张图：图14 / 图16（两道授权）
> 最常卡的一步：全局路由默认停在"配置"，要改成"代理"（第 4 步）

### 第 1 步：把 App 买下来——这道门槛绕不过

Shadowrocket 是付费 App（美区标价 2.99 美元，一次买断；各区定价略有差异，本文这单是繁体中文区账号，以你商店页面标价为准），而且**你的 App Store 里搜不到它**——买它需要一个外区的 Apple ID。还没有的话，先去把 ID 办了，注册流程见[《美区 Apple ID 注册实测》](/p/appleid/)。美区商店页面：[Shadowrocket](https://apps.apple.com/us/app/shadowrocket/id932747118)——直链开的是美区页，你登录哪个区的 ID 就显示哪个区的标价。

已经买过的账号最省事：App Store 里显示云朵图标，点一下免费重装，一个账号全家设备通用。

<figure><img src="/images/2026-11/net-setup/fig11-appstore.webp" alt="图11 App Store 搜 shadowrocket"><div class="fig-cap">图11｜App Store 搜 shadowrocket：这单是繁体中文区商店，顶部三张是第三方买的搜索词广告，不是官方推荐</div></figure>

注意：搜索页顶部那三张（截图里是 relyvpn.com 的"保護隱私""福利模式 無限流量""優質專線一鍵即達"）是第三方买的搜索词广告，不是 Apple 推荐，也不是 Shadowrocket 官方——它们投的就是"shadowrocket"这个词，点进去是另一家的产品。往下滑，认开发者那一行写着 Shadow Launch Technology 的才是。

<figure><img src="/images/2026-11/net-setup/fig12-cloud-icon.webp" alt="图12 详情页右上角是云朵图标"><div class="fig-cap">图12｜详情页右上角是云朵图标：已购账号点它直接重装，不再收费</div></figure>

**先说不选谁**：

- **Quantumult X**：功能强，但规则要自己写，学习成本对新手不友好；
- **Stash**：界面漂亮，中文教程少，出了问题很难搜到答案；
- **sing-box 官方 iOS 版**：商店版本更新偏慢；
- **Hiddify**：对不同订阅的适配参差。

四个都各有长处，但对"照着做能通就行"的读者，小火箭是最省事的那个（⚠️未测：以上是使用感受，不是横向评测结论）。

### 第 2 步：导入订阅

打开 Shadowrocket → 右上角 **➕** → 类型选 **Subscribe** → 粘贴链接 → 右上角保存。配置出现在首页列表即成功，和安卓的逻辑一模一样。

<figure><img src="/images/2026-11/net-setup/fig13-add-subscribe.webp" alt="图13 添加节点表单"><div class="fig-cap">图13｜添加节点表单：类型选 Subscribe，粘贴从服务商后台复制的链接（订阅链接已打码）</div></figure>

列表里如果混着"打不开网站请从官网跳转""无法订阅请重新复制导入"这种名字的条目（图18 左图底部就有两条）——那不是线路，是服务商塞进订阅的引导项，协议标注看着和真节点一样是 VLESS，选它只会把你导回某个网页。真节点长"香港 1""香港 2"这样。

### 第 3 步：两道授权，都只出现一次

iPhone 的授权比安卓多一道，共两道：

1. 首次启动弹"**允许 Shadowrocket 使用无线数据**"——允许；
2. 第一次点连接，先弹 App 内的"**安装 VPN 配置文件**"，紧接着弹系统级的 **"Shadowrocket"想添加 VPN 配置**——都点允许。

两道授权误点了任何一个，都要去 **设置 → 通用 → VPN 与设备管理** 手动找回，别习惯性点"不允许"。

<div class="fig-row cols-3">
  <figure><img src="/images/2026-11/net-setup/fig14-wireless-data.webp" alt="图14 允许使用无线数据"><div class="fig-cap">图14｜第一道：允许使用无线数据（首次启动弹出）</div></figure>
  <figure><img src="/images/2026-11/net-setup/fig15-profile-app.webp" alt="图15 App 内安装 VPN 配置文件"><div class="fig-cap">图15｜第二道之一：App 内的"安装 VPN 配置文件"提示</div></figure>
  <figure><img src="/images/2026-11/net-setup/fig16-profile-system.webp" alt="图16 系统级想添加 VPN 配置"><div class="fig-cap">图16｜第二道之二：系统级"想添加 VPN 配置"——两道都只出现一次</div></figure>
</div>

误点后的找回入口长这样：

<figure><img src="/images/2026-11/net-setup/fig17-vpn-settings.webp" alt="图17 误点授权后的找回入口"><div class="fig-cap">图17｜误点授权后的找回入口：设置 → VPN 与设备管理，VPN 状态就显示在这页</div></figure>

### 第 4 步：连上

首页**全局路由**默认是"配置"——✅ 实测：要手动改成"**代理**"才能正常用，保持默认连不上（右边那张顶部显示的"代理"就是改完后的状态）。改完点顶部连接开关。开关变蓝 + 状态栏出现 VPN 徽标 = 连上了。首页顶部"全局路由"下面那行"**连通性测试**"，点一下等数字出全——数字只是参考，能通就行。

<div class="fig-row">
  <figure><img src="/images/2026-11/net-setup/fig18-before-config.webp" alt="改前：全局路由默认停在配置"><div class="fig-cap">左：改前｜全局路由默认停在"配置"，保持默认连不上——这就是要动手改的那一栏，列表里还能看到两条引导条目（第 2 步讲过）</div></figure>
  <figure><img src="/images/2026-11/net-setup/fig18-after-proxy.webp" alt="改后：全局路由已改到代理"><div class="fig-cap">右：改后｜全局路由已改到"代理"，开关变蓝、状态栏有 VPN 徽标；列表里延迟明显离谱的（如图中 2062ms）直接换掉</div></figure>
</div>

### 第 5 步：验收

同安卓：浏览器开 [ip.sb](https://ip.sb)，看到的应该是节点地区。

<figure><img src="/images/2026-11/net-setup/fig19-verify-iphone.webp" alt="图19 验收"><div class="fig-cap">图19｜验收：iPhone 上的出口已经变成节点地区</div></figure>

到这里能上网了。但能上网不等于环境干净——干不干净怎么查，第 5 节见。

> **卡住了怎么办**：跳[第 6 节《五种连不上》](#第-6-节-·-五种连不上（按出现频率排，各给一句指向）)。

节末备选：iPhone 暂时不折腾也行——先在电脑上配好，同一份订阅随时能给手机导，手机端等有空再补。

---

## 第 3 节 · Windows：Clash Verge Rev，装完记得把两个模式都打开

> 前置：一台 Windows 电脑 + 一份可用订阅
> 耗时：约 10 分钟
> 卡住看哪张图：图24（两个模式）

### 第 1 步：下载安装

官方 [releases 页](https://github.com/clash-verge-rev/clash-verge-rev/releases)（✓官方）。认挂 **Latest** 标记的那条下，别按数字大小挑——版本号和日期都会变，标记的含义不会。只从这页下载，别从任何网盘拿安装包。安装时 SmartScreen 可能拦一下"Windows 已保护你的电脑"——开源软件没有数字签名，点"更多信息 → 仍要运行"即可，没弹的直接跳过。GitHub 打不开或下载慢？第 1 节的应对方法通用。

<figure><img src="/images/2026-11/net-setup/fig20-gh-releases.webp" alt="图20 Clash Verge Rev 官方 releases 页"><div class="fig-cap">图20｜Clash Verge Rev 官方 releases 页：认准地址栏和 Latest 标记</div></figure>

下载完安装，装完首次打开，主界面长这样：

<figure><img src="/images/2026-11/net-setup/fig21-first-launch.webp" alt="图21 安装完成首次启动"><div class="fig-cap">图21｜安装完成首次启动：订阅为空是正常初始状态</div></figure>

### 第 2 步：导入订阅

左侧"订阅"页 → 顶部输入框粘贴链接 → 点"导入"。配置卡片出现即成功，再点一下卡片把它设为当前生效的配置（卡片高亮即为活动）——不设这步，后面代理页是空的。

<figure><img src="/images/2026-11/net-setup/fig22-imported.webp" alt="图22 导入成功"><div class="fig-cap">图22｜导入成功：配置卡片出现（名称已打码），点一下卡片设为活动配置</div></figure>

### 第 3 步：测速选节点

左侧"代理"页 → 点分组标题行右侧的闪电图标测速 → 等延迟数字出全再选。显示 **Timeout 的直接排除**，名字起得再好听不通也是零。

<figure><img src="/images/2026-11/net-setup/fig23-latency-test.webp" alt="图23 代理页测速"><div class="fig-cap">图23｜代理页测速：数字出来再选节点，Timeout 的直接排除</div></figure>

### 第 4 步：两个模式，都要开（全文最容易被坑的一步）

首页"网络设置"卡片里是**系统代理**和**虚拟网卡模式**两个模式按钮，每个按钮下面是它自己的开关，**两个都要开**：先点按钮切过去，再把下面的开关打开。装完默认是关的，图21 那句"系统代理已关闭"就是初始状态。

注意：很多老教程教你去开"TUN 模式"——新版界面里它已经改名叫**虚拟网卡模式**，按"TUN"三个字母找是找不到的，这不是缺了功能，是改了名。

两者的分工：系统代理只对读系统代理设置的程序生效（主要是浏览器），虚拟网卡模式接管全部流量。**只开系统代理，终端和一部分不认代理设置的软件照样直连。**

<div class="fig-row">
  <figure><img src="/images/2026-11/net-setup/fig24a-sysproxy-on.webp" alt="图24之一 系统代理开关打开"><div class="fig-cap">图24之一｜系统代理开关打开——此时"虚拟网卡模式"那个按钮还是灰的，说明还没开</div></figure>
  <figure><img src="/images/2026-11/net-setup/fig24b-tun-on.webp" alt="图24之二 虚拟网卡模式开关打开"><div class="fig-cap">图24之二｜虚拟网卡模式开关打开——新版界面里 TUN 已改叫这个名，按老名字找是找不到的</div></figure>
</div>

### 第 5 步：终端验证（Windows 特有的坑）

浏览器已经能上外网了，但如果你要在终端里跑命令（git、npm 之类），会发现命令还是走的本地网络——**cmd 不吃系统代理**，要手动设。两行，第一行设变量，第二行验证：

```
set HTTPS_PROXY=http://127.0.0.1:7897
curl -s https://api.ip.sb/geoip
```

`7897` 是默认混合端口，以你「设置 → 端口设置」里显示的数字为准。图25之一那张用的是 `curl ip.sb` 简写，和上面第二行等价。**这个变量只对当前窗口有效，新开一个 cmd 窗口要重新设。**

<div class="fig-row">
  <figure><img src="/images/2026-11/net-setup/fig25a-curl-direct.webp" alt="图25之一 不设代理的终端"><div class="fig-cap">图25之一｜不设代理的终端：curl 显示的还是本地运营商 IP——别把这张误判成"漏了"</div></figure>
  <figure><img src="/images/2026-11/net-setup/fig25b-curl-proxy.webp" alt="图25之二 设了 HTTPS_PROXY 之后"><div class="fig-cap">图25之二｜设了 HTTPS_PROXY 之后：出口变成节点地区</div></figure>
</div>

到这里能上网了。但能上网不等于环境干净——干不干净怎么查，第 5 节见。

> **卡住了怎么办**：跳[第 6 节《五种连不上》](#第-6-节-·-五种连不上（按出现频率排，各给一句指向）)。

节末备选：**[v2rayN 官方仓库](https://github.com/2dust/v2rayN)**（✓官方，和 v2rayNG 同一位作者 2dust，2026-11 仍在活跃更新），界面风格不同、内核同源。

---

## 第 4 节 · Mac：Clash Verge Rev，只讲两个差异

> 前置：一台 Mac + 一份可用订阅
> 耗时：约 10 分钟
> 卡住看哪张图：图31（系统服务弹窗）

### 差异 1：装法二选一

从第 3 节第 1 步那条 [releases 页](https://github.com/clash-verge-rev/clash-verge-rev/releases)下 .dmg（GitHub 打不开见第 1 节的应对），拖进 Applications 就算装完；或者终端一行搞定：`brew install --cask clash-verge-rev`，用 brew 装的以后升级省心。

<div class="fig-row">
  <figure><img src="/images/2026-11/net-setup/fig26-dmg-download.webp" alt="图26 releases 页下载 dmg"><div class="fig-cap">图26｜releases 页下载 .dmg</div></figure>
  <figure><img src="/images/2026-11/net-setup/fig27-drag-install.webp" alt="图27 拖进 Applications"><div class="fig-cap">图27｜经典安装画面：拖进 Applications</div></figure>
</div>

### 装完之后：三步和 Windows 完全一样

流程和第 3 节一模一样，不重复讲，每步对个口径——

**首次启动**：主界面和 Windows 的初始状态一致：

<figure><img src="/images/2026-11/net-setup/fig28-mac-empty.webp" alt="图28 Mac 首次启动的空主界面"><div class="fig-cap">图28｜Mac 首次启动的空主界面</div></figure>

**订阅导入**：粘贴链接、点卡片设为活动配置：

<figure><img src="/images/2026-11/net-setup/fig29-mac-imported.webp" alt="图29 导入订阅成功"><div class="fig-cap">图29｜导入订阅成功</div></figure>

**代理测速**：数字出来再选节点，Timeout 的直接排除：

<figure><img src="/images/2026-11/net-setup/fig30-mac-latency.webp" alt="图30 代理页测速，和 Windows 同款操作"><div class="fig-cap">图30｜代理页测速，和 Windows 同款操作</div></figure>

### 差异 2：开虚拟网卡模式之前，先装系统服务（Mac 最容易卡住的一步）

Mac 上打开虚拟网卡模式，会先弹一个"**TUN 模式需要系统服务**"的对话框——点"**安装服务**"，输入开机密码，装完它自动帮你开。这一步不做，开关看着是开了，实际什么都没接管（✅实测：弹窗、安装服务、输密码这条流程本人走通，图31 就是那道弹窗；⚠️未测："TUN 开了没效果的九成是漏了装服务"是从社区反馈归纳的推断）。

记住一条：**系统大版本更新后，这条授权常被重置**。Mac 升级完系统发现 Clash 突然连不上，先回来检查这里，别急着重装。

<figure><img src="/images/2026-11/net-setup/fig31-service-prompt.webp" alt="图31 &quot;TUN 模式需要系统服务&quot;弹窗——点安装服务，输入开机密码，这就是入口"><div class="fig-cap">图31｜"TUN 模式需要系统服务"弹窗——点安装服务，输入开机密码，这就是入口</div></figure>

两个模式都开完，开关区的最终状态对照：

<div class="fig-row">
  <figure><img src="/images/2026-11/net-setup/fig32a-sysproxy-on.webp" alt="图32之一 系统代理开关打开"><div class="fig-cap">图32之一｜系统代理开关打开（两个模式里只开了它）</div></figure>
  <figure><img src="/images/2026-11/net-setup/fig32b-tun-enabled.webp" alt="图32之二 虚拟网卡模式打开"><div class="fig-cap">图32之二｜虚拟网卡模式打开：TUN 模式已启用，应用将通过虚拟网卡访问网络（两个模式全开）</div></figure>
</div>

### 终端验证：Mac 同款坑

macOS 终端同样不吃系统代理，命令换一下词（`set` 换成 `export`，小写），验证那行不变：

```
export https_proxy=http://127.0.0.1:7897
curl -s https://api.ip.sb/geoip
```

**这个变量同样只对当前窗口有效，新开终端要重设。**

<div class="fig-row">
  <figure><img src="/images/2026-11/net-setup/fig33a-curl-direct.webp" alt="图33之一 不设代理的终端"><div class="fig-cap">图33之一｜不设代理的终端：显示的是本地宽带 IP</div></figure>
  <figure><img src="/images/2026-11/net-setup/fig33b-curl-proxy.webp" alt="图33之二 export 之后"><div class="fig-cap">图33之二｜export 之后：出口变成节点地区</div></figure>
</div>

到这里能上网了。但能上网不等于环境干净——干不干净怎么查，第 5 节见。

> **卡住了怎么办**：跳[第 6 节《五种连不上》](#第-6-节-·-五种连不上（按出现频率排，各给一句指向）)。

节末备选：**[Mihomo Party 官方仓库](https://github.com/mihomo-party-org/mihomo-party)**——界面更简洁，同为 mihomo 内核（发布前会核对该仓库仍在活跃更新，变了就换备选）。

---

## 第 5 节 · 三项验收（四端通用，配完必做）

> 前置：任一端已连接
> 耗时：3 分钟
> 卡住看哪张图：本节不带图，三项都在浏览器里现场测

### 验收 1：真出去了

浏览器打开 [ip.sb](https://ip.sb) 或 [ipinfo.io](https://ipinfo.io)。

- **合格**：显示节点所在地区；
- **不合格长这样**：显示你的本地运营商（比如中国电信/联通/移动）——说明根本没走代理，回客户端确认连接状态。

### 验收 2：IP 没漏

浏览器开 [browserleaks.com/webrtc](https://browserleaks.com/webrtc)。部分网站能通过 WebRTC 绕过代理，直接拿到你的真实 IP——**不合格长这样**：页面里出现你的本地运营商 IP。

漏了怎么处理：处置在**浏览器侧**——Firefox 可以在设置里直接关 WebRTC；Chrome/Edge 没有原生开关，装一个 WebRTC 防泄漏扩展，或换 Firefox 再测一次。客户端和系统设置里没有这个开关，别去客户端里找。

### 验收 3：DNS 没漏

浏览器开 [browserleaks.com/dns](https://browserleaks.com/dns) 或 [dnsleaktest.com](https://dnsleaktest.com)。**不合格长这样**：检测结果里出现国内的 DNS 服务器——说明域名解析还在走本地，访问记录可能被运营商看到。

注意一个会误判的坑：**系统代理对终端无效**。macOS/Linux 的 `curl` 和 Windows 的 `cmd` 都不吃系统代理，在终端里验 IP 前要手动设代理变量（Windows 用 `set`，Mac/Linux 用小写 `export`），否则永远显示本地运营商 IP——很多人在这步误判成"漏了"，其实只是没设变量。第 3 节第 5 步、第 4 节"终端验证"小节各有一组对照图。

三项都合格，工具篇的任务就完成了。但**能上网不等于环境干净**——IP 本身干不干净、换了 IP 账号为什么还是被封，已经超出这篇的范围，往下一节看。

{% folding 配完想回查？全文的五个坑都在这 %}

- **安装时弹"应用未备案"** → 不是包有问题，是流程的一部分——确认来源是官方 releases 页后照弹窗走（第 1 节第 2 步，图2/图3）；
- **iPhone 连不上** → 全局路由默认停在"配置"，要手动改成"代理"（第 2 节第 4 步，图18）；
- **Windows 找不到 TUN 模式** → 新版改名叫"虚拟网卡模式"，而且系统代理和它**两个都要开**（第 3 节第 4 步，图24）；
- **终端里 git/npm 还走本地网络** → cmd 和 macOS 终端都不吃系统代理，要手动设代理变量，且只对当前窗口有效（第 3 节第 5 步图25、第 4 节"终端验证"图33）；
- **Mac 开了虚拟网卡没生效** → 先弹"需要系统服务"那个框，点安装服务、输开机密码；系统大版本更新后这条授权常被重置（第 4 节差异 2，图31）。

这五个是"配置期的坑"，照做就过；连上了但用不了的，是另一类问题，往下看第 6 节。

{% endfolding %}

---

## 第 6 节 · 五种连不上（按出现频率排，各给一句指向）

1. **订阅导入失败** → 九成是链接没复制全：回服务商后台重新复制整条（有的链接很长，别漏尾部）。对照图6 的成功状态看差在哪。
2. **连上了打不开** → 先换节点再怀疑别的：回代理页测速，Timeout 的直接排除（对照图23）。iPhone 先查全局路由是不是还停在默认的"配置"——要改成"代理"（见第 2 节第 4 步）。换了三四个都不行，可能是线路本身的问题，这篇不展开。
3. **慢** → 节点地区离你越近通常越快，先测速再挑；持续慢换线路，客户端解决不了线路质量问题。
4. **频繁断** → Mac 先查授权是否被系统更新重置（对照图31）；Windows 查图24 的两个模式是不是都还开着。
5. **虚拟网卡模式开了没生效** → Windows：确认开关真的 ON、没被自动回弹；Mac：确认装过系统服务（图31）；都不行就重启客户端再开一次。

**连上了但账号还是被封、IP 干不干净、DNS 和浏览器指纹各怪谁**——这些超出工具篇的范围，按你卡的地方接着读：[《换了 IP，账号还是被封：三层排查，改错一层等于白改》](/p/ban-check/)、[《IP 干不干净怎么看：四步自查，全用免费工具，查完知道要不要换（2026 版）》](/p/ip-check/)、[《代理连上了还是用不了：排查表分清 DNS、时区、指纹、风控（2026 版）》](/p/net-faq/)。

---

## FAQ

{% folding Q：你是不是卖线路的？ %}

不是。判断标准很简单：全文下载地址只有 GitHub 官方仓库和 App Store，没有任何"从这里注册我拿提成"的链接，截图里配置名和域名已打码。这篇不涉及推荐服务商；后面讲选线的篇目如果带返佣，会当场明标——这个标准系列会一直按着写。

{% endfolding %}

{% folding Q：导入订阅一直失败怎么办？ %}

九成是链接没复制全，回服务商后台重新复制。如果服务商后台本身都打不开，那不是客户端的问题——你还没有可用的出口，先解决"怎么选、怎么买"：日常用看[《看剧、刷视频、查资料：日常访问海外网站，不订 AI，三档预算哪档够用（2026 版）》](/p/budget/)，订 AI 看[《独享 IP 不等于住宅 IP：要订 AI、做账号，一张对照表别买错档》](/p/ip-type/)。

{% endfolding %}

{% folding Q：这一套要花多少钱？ %}

客户端本身免费——唯一例外是小火箭（美区标价 2.99 美元，各区略有差异）一次买断。花钱的大头是线路订阅，这份账按三档预算另有一篇[《看剧、刷视频、查资料：日常访问海外网站，不订 AI，三档预算哪档够用（2026 版）》](/p/budget/)算给你；订 AI 的档位账是另一笔，看[《独享 IP 不等于住宅 IP：要订 AI、做账号，一张对照表别买错档》](/p/ip-type/)。这里不重复。

{% endfolding %}

{% folding Q：换设备要重新买吗？ %}

不用。订阅链接是通用的，四端导入同一份就行；小火箭一次买断，同账号全家设备免费重装。换客户端也不产生新费用——它们读的是同一条订阅。

{% endfolding %}

{% folding Q：为什么四端装的客户端名字不一样，能装同一个吗？ %}

iOS 上能用的客户端不止一个，但照着图能一次配通的是小火箭；Windows/Mac 用 Clash Verge Rev，是"导入即用"程度最高的；安卓选 v2rayNG 是新手最容易上手的。它们读的是同一条订阅，协议上互相兼容——换客户端不换订阅，费用见 Q4。

{% endfolding %}

---

## 结尾

四端都连上，只是把路修通了。但能上网不等于环境干净——账号被封、卡绑不上，多半不是工具的问题。

下一步看什么，取决于你卡在哪：怀疑 IP 不干净 → [《IP 干不干净怎么看：四步自查，全用免费工具，查完知道要不要换（2026 版）》](/p/ip-check/)；换了 IP 还是被封 → [《换了 IP，账号还是被封：三层排查，改错一层等于白改》](/p/ban-check/)；订阅 AI 绑卡被拒 → 付款方式那篇在写，写好后会在系列里补上。

---

> 本文所有截图为本人四端实测，配置名与域名已打码，节点名保留原样。截图拍摄于 2026-11，当时 v2rayNG 页面顶上为 2.4.1 Pre-release、Clash Verge 最新为 2.5.10；此后版本更新属正常，按第 1 节、第 3 节的两条规则挑即可，不必与这两个数字一致。文中指向的系列篇有的还在写——点进去是筹备预告页，正式内容发布后原地更新、链接不变。

照着做卡住了，或想让我帮你看看哪一步对不上，加好友备注「**配置教程**」，我看到会优先通过：

<div class="xe-qr-duo">
  <div class="xe-qr-item"><img src="/img/qq-qr.jpg" alt="QQ 二维码"><div class="xe-qr-label">QQ 扫一扫<span>QQ 内扫码直接加好友</span></div></div>
  <div class="xe-qr-item"><img src="/images/2026-11/net-setup/wechat-qr.jpg" alt="微信二维码"><div class="xe-qr-label">微信扫一扫<span>手机长按识别加好友</span></div></div>
</div>
