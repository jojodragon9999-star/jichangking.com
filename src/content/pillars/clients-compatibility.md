---
title: "Clash 机场推荐与代理客户端兼容全书：六大平台28款软件、内核与订阅边界"
h1: "Clash 与主流代理客户端完整指南：六大系统28款软件、内核、协议与订阅兼容性研究"
description: "基于28款主流代理客户端档案与34家机场品牌资料，系统拆解图形客户端、代理内核、传输协议、订阅格式与套餐权限五层边界，涵盖六大平台选型、专属客户端限制、系统代理与TUN原理、故障排错与防伪核验。"
canonicalPath: "/clients/"
tier: "S+"
categoryLabel: "客户端与兼容性研究"
primaryKeyword: "Clash机场推荐"
secondaryKeywords:
  - "代理客户端选型"
  - "Clash Verge Rev"
  - "Shadowrocket兼容"
  - "OpenWrt软路由客户端"
  - "TUN模式原理"
  - "机场专属客户端与订阅链接"
answerFirst: "选择兼容 Clash 或其他第三方代理客户端的机场时，核心前提不是只看品牌宣传语，而是逐层核验五项独立条件：机场是否面向目标套餐下发标准第三方订阅链接、订阅输出的格式（Clash YAML / sing-box JSON / 节点 URI）与所选客户端是否匹配、节点协议是否被当前内核版本支持、客户端运行模式（系统代理或 TUN）是否满足业务流量需求，以及软件是否来自经过核验的官方分发渠道。在本站当前整理的 34 家机场资料中，多达 15 家明确标注采用专属/自带客户端（主打专属客户端下载登录即用），另有 18 家截图未明确开放第三方订阅，仅 1 家（可信云）文字资料称同时提供自研客户端及第三方订阅支持但基础截图仍待复核；因此，依赖 Clash、Shadowrocket、Surge 或 OpenWrt 软路由的用户必须在付费前完成订阅权限核实。"
evidenceNote: "本文客户端档案依据 2026-12-09 核对的 28 款软件官方项目页与商店入口资料整理；机场客户端策略依据本站 2026-12-25 归档的 34 家品牌资料及 官方下单页 冲突台账统计。本站未对各机场进行独立实测拉取订阅，凡资料未明确或存在口径差异之处均保留待核实状态，具体兼容性以软件当前发行版本与机场后台实际规则为准。"
updatedAt: "2026-12-25"
faqs:
  - q: "支持 Clash 订阅的机场是不是一定能用在所有 Clash 客户端上？"
    a: "不一定。首先，原版 Clash 核心已停止维护，目前主流桌面与路由端普遍采用 Mihomo（原 ClashMeta）内核，若订阅包含 VLESS Reality、Hysteria 2 或特定扩展字段，旧版内核或未同步更新的客户端可能解析失败。其次，机场不同套餐档位可能采用不同的订阅策略，且部分软件（如 Stash、Karing、Potatso）对 Clash YAML 的字段支持和覆写机制存在版本差异，必须按软件当前发行说明和实际配置逐项核对。"
  - q: "为什么本站整理的 34 家机场中，有那么多标注“专属客户端、（主打专属客户端下载登录即用）”？"
    a: "在本站收录的 34 家品牌资料中，15 家明确记载仅提供专属/自带/自研客户端且不开放通用订阅链接，18 家原始截图未明确客户端开放程度。服务商采用专属客户端通常出于降低新手配置门槛、统一节点调度与协议封装、控制账号共享与防爬防滥用等商业与运维考量。但对依赖 Clash Verge Rev、Shadowrocket、Surge、Linux 无头服务器或 OpenWrt 软路由的用户而言，缺少标准订阅链接意味着无法纳入既有分流体系，因此必须在下单前确认。"
  - q: "购买了 Shadowrocket、Stash 或 Surge 之后，还需要单独购买机场服务吗？"
    a: "需要。代理客户端本质上是本地网络配置与连接管理工具，本身不包含任何跨境节点或带宽资源。无论是免费开源的 Clash Verge Rev、v2rayN、v2rayNG，还是在 App Store 或开发者官网付费购买的 Shadowrocket、Stash、Quantumult X、Surge 5、Surge Mac、Potatso，软件授权费与上游网络服务套餐费都属于完全独立的两笔开支。"
  - q: "开启“系统代理”和开启“TUN 虚拟网卡模式”有什么本质区别？"
    a: "系统代理工作在应用层，仅向操作系统注册一个本地 HTTP/SOCKS5 代理地址，是否走代理完全取决于具体应用程序是否遵守系统代理设置；浏览器通常遵守，但许多终端命令行工具、开发构建器、桌面同步程序、游戏进程及 UDP 流量常常会绕过系统代理。TUN 模式则在操作系统网络栈中创建一块虚拟网卡，在三层/四层接管路由流量，覆盖面更广，但需要更高系统权限，且更容易与企业 VPN、局域网访问或本地环回产生路由冲突。"
  - q: "NekoBox for Android、Clash Party、FlClash 等开源软件有哪些容易踩坑的版本变化？"
    a: "代理客户端生态迭代频繁，存在归档、更名和仓库迁移现象。根据 2026-12-09 核对记录：NekoBox for Android 原项目仓库已于 2026-11-21 归档，且原资料记录其同名 Google Play 版本存在被第三方控制的警告，不宜再作为新建配置的首选；原 Mihomo Party 已更名为 Clash Party；FlClash 原仓库 chen08209/FlClash 已跳转至 concord-net/FlClash。下载前务必核对最新官方项目入口，不要盲从旧教程里的网盘链接或第三方镜像。"
  - q: "OpenWrt 软路由安装 OpenClash、PassWall2、Nikki 或 HomeProxy 前必须核查什么？"
    a: "软路由代理并非“装上插件就能跑”，必须在安装前核对四项前置条件：第一是路由器 CPU 架构（如 ARM64、AMD64、MIPS 等）与插件及内核二进制文件是否匹配；第二是固件分支与版本，例如 Nikki 的项目说明明确要求 OpenWrt 不低于 24.10、Linux 内核不低于 5.13 及 firewall4，而 HomeProxy 定位面向 ImmortalWrt 且明确 ARM64/AMD64；第三是上游机场是否提供标准第三方订阅链接；第四是闪存与内存余量以及故障恢复备份方案。"
  - q: "使用网上流传的“免费共享 Apple ID”下载美区 Shadowrocket 或 Stash 安全吗？"
    a: "存在严重安全与财产风险，强烈不建议。将未知来源的共享 Apple ID 登录到设备设置或 iCloud 中，可能导致设备被对方通过“查找我的 iPhone”远程锁定并勒索，同时可能触发通讯录、照片或钥匙串数据异常同步；即便仅在 App Store 登录，共享账号也常因频繁风控停用导致应用无法更新，且无法保障来源合规。如需使用 iOS 付费客户端，应通过本人合法持有的账号在官方应用商店购买。"
  - q: "订阅链接导入失败或者节点全部超时，应该如何快速判断是客户端问题还是机场问题？"
    a: "应采用分层隔离排错法：先检查订阅地址能否在浏览器或终端正常下载文本，判断是拉取链路受阻还是套餐已到期；再检查下载到的配置格式（YAML、JSON 或 Base64 URI）是否与客户端匹配；接着核对本机系统时间偏差（TLS 与部分协议对时间同步敏感）以及客户端内置内核是否支持节点的最新协议参数；最后通过关闭覆写脚本、切换直连对比以及检查 DNS 解析结果，区分是本地规则/DNS 配置冲突还是上游机场节点维护。"
---

在代理网络消费与工程实践中，绝大多数“买完不能用”“节点全红”“软件和教程对不上”的纠纷，根源都不在于某一款软件本身存在缺陷，而在于用户把**代理客户端软件、底层代理内核、网络传输协议、订阅配置格式、机场服务商套餐权限**这五个完全独立的层次混为一谈。许多评测榜单习惯用一句模糊的“支持全平台、兼容 Clash”一笔带过，却忽略了当前市场中大量品牌已经转向封闭式专属客户端、且不同内核与配置格式之间存在严格兼容边界的现实。

本文立足本站已归档的 **28 款跨平台代理客户端官方档案**（核对日期 `2026-12-09`）与 **34 家机场品牌结构化资料**（汇总日期 `2026-12-25`），从底层实体解耦出发，系统拆解专属客户端与第三方订阅的行业现状，逐一剖析 Windows、macOS、iOS/iPadOS、Android、Linux 以及 OpenWrt 软路由六大平台的软件选型逻辑，并深入讲解系统代理与 TUN 虚拟网卡的工作机制、订阅与 DNS 故障的工程排错流程以及软件供应链安全防伪规范。如果您希望直接按自身设备与偏好交叉检索，也可以随时配合本站的 [客户端兼容性查询工具](/tools/client-compatibility/) 与 [机场品牌资料库](/brands/) 同步核验。

---

## 一、核心实体解耦：为什么“支持 Clash”不能等同于全链路兼容

搜索“Clash 机场推荐”的用户，往往在无意识中把五个技术与商业实体压缩成了同一个词。要做出零踩坑的软件与服务决策，第一步就是将这五个层级彻底拆开，明确每一层各自负责什么、谁决定它的可用性。

### 1.1 五层架构模型与责任边界

| 层级编号 | 核心实体 | 代表实例 | 决定方 | 典型误解与真实边界 |
|---|---|---|---|---|
| **第一层** | **图形客户端（GUI / 控制面板）** | Clash Verge Rev、v2rayN、FlClash、Shadowrocket、Surge、OpenClash | 软件开发者或开源社区 | 图形界面只负责配置管理、状态展示、启停内核与调用系统代理/VPN 接口，本身不决定所有协议能力，也不自带任何节点。 |
| **第二层** | **代理内核（Core Engine）** | Mihomo（原 ClashMeta）、Xray-core、sing-box、v2fly-core | 底层开源核心项目 | 真正执行数据包加密、协议握手、路由规则匹配与 DNS 解析的引擎；同一 GUI 切换不同内核，或同一内核跨越不同大版本，兼容能力都可能变化。 |
| **第三层** | **传输协议与加密层（Protocol）** | Shadowsocks、VMess、Trojan、VLESS（含 Reality）、Hysteria 2、TUIC | 机场服务端部署架构 | 机场在落地机与入口机部署的通信规范。客户端和内核必须同时支持该协议及其具体传输参数（如 TLS、WebSocket、gRPC、Reality、QUIC 拥塞控制）。 |
| **第四层** | **订阅与配置格式（Profile / Schema）** | Clash YAML、sing-box JSON、Surge Conf、标准节点 URI / Base64 | 机场订阅下发系统或转换规则 | 把节点列表、策略组和分流规则组织成文件的数据规范。能“导入订阅”不等于无损支持该格式里的所有高级字段和规则集语法。 |
| **第五层** | **机场服务与具体套餐权限（Service & Entitlement）** | 是否开放第三方订阅、订阅重置策略、节点倍率、设备数与带宽档位 | 机场服务商商业规则 | 决定你付钱后究竟能拿到“标准订阅链接”还是“仅限专属 App 登录的封闭账号”，以及所购低价/年付档位是否享有与高阶档位同等的客户端权限。 |

### 1.2 四个高频认知误区拆解

**误区一：把图形客户端等同于代理内核。**
在桌面端与路由端，这种混淆最为普遍。例如 [Clash Verge Rev](/clients/clash-verge-rev/)、FlClash、Clash Mi、OpenClash 与 Nikki 属于不同开发者维护的图形界面或 LuCI 管理插件，它们之所以都能解析 Clash 风格规则，是因为底层普遍依托 Mihomo（原 ClashMeta）内核；而 [v2rayN](/clients/v2rayn/)、Hiddify 与 PassWall2 则属于多核心架构，可在 Xray 与 sing-box 等核心之间调度。正因如此，当某条节点因为缺少特定 VLESS 传输参数或 Hysteria 2 字段报错时，排查对象首先是**内核版本与节点参数的匹配度**，而不应简单归咎于界面软件“不好用”。

**误区二：把“兼容某类规则”等同于“完整兼容某类配置文件”。**
在跨生态软件中，这一边界极易被夸大。例如 [Karing](/clients/karing/) 底层属于 sing-box 生态，同时在项目说明中支持 Clash 与 sing-box 路由规则；[Stash](/clients/stash/) 与 [Potatso](/clients/potatso/) 在 iOS 端主打 Clash 风格配置或兼容 Mihomo(Clash)。但这并不意味着任意一份为桌面 Mihomo 最新版本编写的复杂 Clash YAML（包含自定义脚本覆写、实验性 DNS 参数或最新规则提供者语法）都能在所有标称“支持 Clash 规则”的软件中原样生效。配置语法、规则集格式、节点协议支持度必须分别核验。

**误区三：把“付费购买客户端”等同于“买断上网服务”。**
在苹果生态中，大量新手看到 Shadowrocket、Stash、Quantumult X 或 Surge 5 需要付费购买，误以为支付软件费后就能直接连接海外网络。事实上，这 28 款软件全部属于**中立的本地网络配置与连接管理工具**，不附送任何节点、流量或账号。软件授权费支付给软件开发者，网络线路费支付给独立的网络服务商，二者在法律主体、售后支持与资金流向上毫无关联。

**误区四：把“同品牌某篇旧评测说支持 Clash”等同于“当前全部套餐仍开放订阅”。**
机场服务端架构和风控策略会随运营周期调整。某些服务商在早期开放标准订阅链接，后期为了防订阅倒卖、防审计探测或控制并发设备数，会逐步收缩第三方订阅入口，改为仅允许通过自家客户端登录；也有服务商对高价月付档开放订阅、对低价年付小包限制客户端类型。这也是本站严禁根据“同行惯例”或“历史口碑”默认推断某机场兼容 Clash 的原因。

---

## 二、34家机场资料实情剖析：专属客户端与第三方订阅的真实边界

在讨论“Clash 机场推荐”时，最容易脱离现实的假设，就是默认“市面上几乎所有机场都提供 Clash 订阅链接”。当我们把本站归档的 **34 家机场品牌资料** 逐条审计并按 `clientMode` 字段归类统计时，呈现出的行业现状与许多过时攻略截然不同。

### 2.1 34 家机场客户端开放模式统计实情

根据本站截至 `2026-12-25` 归档的 34 家品牌结构化数据（详见 [机场品牌总库](/brands/) 与 官方下单页），客户端交付形态呈现明显的三分格局：

| 客户端开放状态（`clientMode`） | 品牌数量 | 占比 | 代表品牌（依据已收录资料） | 对第三方客户端用户的实际意义 |
|---|---:|---:|---|---|
| **明确仅提供专属/自带客户端，（主打专属客户端下载登录即用）（专属客户端（下载登录即用））** | 15 家 | 44.1% | [Firefly](/brands/firefly/)、[微风网络](/brands/weifeng/)、[无忧链接](/brands/wuyoulianjie/)、[闪跃](/brands/shanyue/)、[灵猫网络](/brands/lingmao/)、[飞猫云](/brands/feimaoyun/)、[唯兔云](/brands/weituyun/)、[U1S1](/brands/u1s1/)、[光速云](/brands/lightspeed/)、[Sogo云](/brands/sogoyun/)、[星岛梦](/brands/xingdaomeng/)、[暮光加速](/brands/muguang/)、[全球云](/brands/quanqiuyun/)、[隐形人](/brands/yinxingren/)、[大佬云](/brands/dalaoyun/) | **第三方 Clash / Shadowrocket / OpenWrt 兼容性受限或完全不可用**。下载登录官方 App 即可使用，但无法按常规方式提取标准 YAML/URI 订阅导入自管客户端。 |
| **资料未明确是否开放第三方订阅（`unknown`）** | 18 家 | 52.9% | 跨界云、二猫云（截图介绍为独家定制客户端）、一翻云、快狸、榴莲云、闪电鼠、环球梯、神行、云界线、宇宙云、飞V、梯子云、灵动云、速界、光年梯、浪网、边缘节点、极连云 | **不可默认兼容 Clash**。原始品牌截图未明示是否下发标准订阅链接（二猫云还特别提及独家定制客户端），必须先用最低成本月付或工单核实后再投入主力配置。 |
| **双模式待复核（自研与第三方客户端支持）** | 1 家 | 2.9% | [可信云](/reviews/kexinyun/) | 文字介绍资料记载采用 IEPL 专线与企业级内网专线架构、支持 VLESS 协议，同时提供自研客户端及 Clash、Shadowrocket 等第三方订阅支持；但基础信息截图未明确该项，已登记为口径差异，需下单前在用户后台核验所购套餐是否开放标准订阅。 |

> **关键数据洞察**：在 34 家样本中，**没有任何一家品牌是在“未经进一步后台核验”的情况下就被本站担保为 100% 全套餐开放无限制第三方订阅的**；相反，有 **15 家（44.1%）在原始资料中白纸黑字标注了“专属客户端 / 自带客户端 / （主打专属客户端下载登录即用）”**，另有 1 家（二猫云）在截图介绍中提及独家定制客户端。

### 2.2 为什么越来越多机场拒绝提供通用订阅链接？

从技术与商业治理视角看，机场收紧通用订阅链接并非偶然，而是过去几年行业演进的直接产物：

1. **防账号共享与并发风控**：通用订阅链接本质上是一段附带用户 Token 的 URL，极易被用户发给亲友或挂到合租平台。虽然服务端可以通过统计在线 IP 数量限流，但在移动网络频繁切换基站、双栈 IPv4/IPv6 并行以及多设备办公场景下，单纯靠 IP 计数极易误伤正常用户。采用专属客户端后，服务商可以在应用层绑定设备指纹、会话令牌与在线心跳，更精准地执行风控。
2. **协议私有化与动态调度**：面对复杂的跨境链路环境与晚高峰拥塞，部分服务商希望随时下发热更新路由表、动态切换入口域名或调整自定义传输参数，而不必反复教育用户“请升级你的 Clash 内核到最新版本”或“请手动点击更新订阅”。专属客户端把内核升级与节点调度封装在黑盒之内，大幅降低了 7×24 小时客服的排错成本。
3. **降低小白流失率**：对于仅在手机和常规电脑上查资料、看流媒体的普通用户而言，寻找美区 App Store 账号、分辨 Clash Verge Rev 与旧版 Clash、排查 YAML 语法报错和系统代理冲突是极高的劝退门槛。自带客户端“下载—登录—一键连接”的体验显著提升了首单转化率。
4. **防订阅抓取与节点测绘**：明文或 Base64 订阅一旦泄露，竞争对手或扫描器可以迅速批量探测机场入口 IP 与落地段；隐藏订阅地址能提高节点拓扑信息的获取门槛。

### 2.3 对不同用户群体的决定性影响

面对“半数左右明确封闭客户端、另一半待核实”的市场格局，用户在进入 [机场推荐清单](/recommend/) 或 [排行榜](/ranking/) 选型前，必须先按自身技术栈划定红线：

- **OpenWrt 软路由 / 旁路由用户（硬性受阻）**：家用软路由（OpenClash、PassWall2、Nikki、HomeProxy）几乎完全依赖标准订阅链接或可提取的节点参数。专属客户端通常只提供 Windows、macOS、Android、iOS 桌面/移动安装包，不提供路由器插件，因此选择 专属客户端（下载登录即用） 品牌将直接导致软路由闲置。
- **Linux 无头服务器 / 研发容器环境用户（高度受阻）**：远程开发机、CI/CD 构建环境或树莓派等无图形界面设备需要通过 `v2rayA`、`sing-box` 命令行核心或 Mihomo 服务读取标准配置。缺乏通用订阅链接会令自动化运维无法落地。
- **Surge / Quantumult X / Stash 深度规则玩家（体验断层）**：这类用户往往维护了数年积累的精细分流策略、请求重写、DNS 映射与多机场故障转移（Fallback / URL-Test）策略组。使用专属客户端意味着放弃统一策略编排，且无法把两家不同机场的节点放进同一个策略组做主备切换。
- **纯轻度日常上网用户（利弊权衡）**：如果您仅使用常规 Windows/macOS/Android 设备，不折腾软路由和自定义分流，专属客户端反而省去了维护软件版本与排查配置语法的负担；但仍需重点关注该专属客户端的签名安全性、系统版本适配度（尤其是 iOS 端分发方式）以及后台权限边界。

---

## 三、六大操作系统平台 28 款代理客户端深度选型研究

为了消除“把几十款客户端混成一张模糊列表”的混乱感，本站按**六大操作系统平台**对已归档的 **28 款主流客户端**进行了结构化核对（统一核对日期：`2026-12-09`）。下表先给出全局实体索引，随后分平台深入剖析每类软件的定位、核心差异与版本注意事项。

### 3.1 28 款代理客户端全景技术索引表

| 序号 | 客户端名称 | 覆盖平台（已归档） | 核心引擎（资料记录） | 配置格式 | 官方核对入口特征与关键备注 |
|---:|---|---|---|---|---|
| 1 | [Clash Verge Rev](/clients/clash-verge-rev/) | Windows、macOS、Linux | Mihomo | Clash YAML | `github.com/clash-verge-rev/clash-verge-rev`；桌面图形端，支持规则与 TUN |
| 2 | [v2rayN](/clients/v2rayn/) | Windows、macOS、Linux | Xray、sing-box | sing-box JSON、URI / Base64 | `github.com/2dust/v2rayN`；多核心桌面端，覆盖三大桌面平台 |
| 3 | [FlClash](/clients/flclash/) | Windows、macOS、Android、Linux | ClashMeta | Clash YAML | 原 `chen08209/FlClash` 跳转至 `concord-net/FlClash`；跨平台规则管理 |
| 4 | [Clash Nyanpasu](/clients/clash-nyanpasu/) | Windows、macOS、Linux | 以官方说明为准（多内核） | Clash YAML | `github.com/LibNyanpasu/clash-nyanpasu`；侧重桌面配置增强与内核迁移 |
| 5 | [Hiddify](/clients/hiddify/) | Windows、macOS、iOS、Android、Linux | Xray、sing-box | sing-box JSON | `github.com/hiddify/hiddify-app`；五端跨平台多协议导入 |
| 6 | [Karing](/clients/karing/) | Windows、macOS、iOS、Android、Linux | sing-box | Clash YAML、sing-box JSON | `github.com/KaringX/karing`；sing-box 系多订阅与路由规则工具 |
| 7 | [Clash Mi](/clients/clash-mi/) | Windows、macOS、iOS、Android、Linux | Mihomo | Clash YAML | `github.com/KaringX/clashmi`；与 Karing 同组织但属独立 Mihomo 实体 |
| 8 | [Clash Party](/clients/clash-party/) | Windows（macOS/Linux 按发行版核对） | 以官方说明为准 | Clash YAML | `github.com/mihomo-party-org/clash-party`；原名 Mihomo Party，已更名 |
| 9 | [v2rayNG](/clients/v2rayng/) | Android | Xray（及 v2fly） | 标准节点 URI / Base64 | `github.com/2dust/v2rayNG`；Android 端老牌多协议管理，勿与 v2rayN 混同 |
| 10 | [Clash Meta for Android](/clients/clash-meta-for-android/) | Android | 以官方说明为准 | Clash YAML | `github.com/MetaCubeX/ClashMetaForAndroid`；包名 `com.github.metacubex.clash.meta` |
| 11 | [NekoBox for Android](/clients/nekobox-android/) | Android | 以官方说明为准 | 标准节点 URI / Base64 | `github.com/MatsuriDayo/NekoBoxForAndroid`；**2026-11-21 归档**，存在 Play 同名风险提示 |
| 12 | [sing-box for Android](/clients/sing-box-android/) | Android | sing-box | sing-box JSON | `sing-box.sagernet.org/clients/`；官方图形客户端（SFA）与原生配置 |
| 13 | [Shadowrocket](/clients/shadowrocket/) | iOS/iPadOS | 以官方说明为准 | 标准节点 URI / Base64 | App Store `id932747118`；Apple 生态广泛使用的规则代理工具，付费购买 |
| 14 | [Stash](/clients/stash/) | iOS/iPadOS（其余以商店为准） | 以官方说明为准 | Clash YAML | App Store `id1596063349`；侧重 Clash 风格规则、策略组与覆写 |
| 15 | [Quantumult X](/clients/quantumult-x/) | iOS/iPadOS（其余以商店为准） | 以官方说明为准 | 标准节点 URI / Base64 | App Store `id1443988620`；规则、请求重写、脚本与 DNS 调试 |
| 16 | [Surge 5](/clients/surge-ios/) | iOS/iPadOS | 以官方说明为准 | Surge Conf | App Store `id1442620678`；移动端网络诊断与规则，含应用内购买 |
| 17 | [sing-box for iOS](/clients/sing-box-ios/) | iOS/iPadOS | 以官方说明为准 | sing-box JSON | `sing-box.sagernet.org/clients/apple/`；官方 SFI/SFM/SFT 命名体系 |
| 18 | [Streisand](/clients/streisand/) | iOS/iPadOS | 以官方说明为准 | 标准节点 URI / Base64 | App Store `id6450534064`；多协议节点工具，具体协议版本需按当前版核对 |
| 19 | [Potatso](/clients/potatso/) | iOS/iPadOS | Mihomo | Clash YAML | App Store `id1239860606`；商店说明已称兼容 Mihomo(Clash)，含订阅与买断选项 |
| 20 | [OneClick](/clients/oneclick/) | iOS/iPadOS | 以官方说明为准 | 以官方文档为准 | App Store `id1545555197`；轻量工具，下载时严防同名仿冒应用 |
| 21 | [Surge Mac](/clients/surge-mac/) | macOS | 以官方说明为准 | Surge Conf | `nssurge.com/support/mac/release-notes/`；**非 Mac App Store 分发**，独立授权 |
| 22 | [sing-box for macOS](/clients/sing-box-macos/) | macOS | 以官方说明为准 | sing-box JSON | `sing-box.sagernet.org/clients/apple/`；官方 SFM 独立安装包，区分命令行核心 |
| 23 | [v2rayA](/clients/v2raya/) | Linux（亦列 Windows、macOS） | Xray | 标准节点 URI / Base64 | `github.com/v2rayA/v2rayA`；Web 管理界面，适合无桌面 Linux 与网关 |
| 24 | [sing-box for Desktop](/clients/sing-box-desktop/) | Linux、Windows | 以官方说明为准 | sing-box JSON | `sing-box.sagernet.org/clients/`；官方桌面图形端，与命令行内核分清形态 |
| 25 | [OpenClash](/clients/openclash/) | OpenWrt | Mihomo | Clash YAML | `github.com/vernesong/OpenClash`；OpenWrt 规则与透明代理插件 |
| 26 | [PassWall2](/clients/passwall2/) | OpenWrt | Xray、sing-box | sing-box JSON、URI / Base64 | `github.com/Openwrt-Passwall/openwrt-passwall2`；LuCI 多核心与访问控制 |
| 27 | [Nikki](/clients/nikki/) | OpenWrt | Mihomo | Clash YAML | `github.com/nikkinikki-org/OpenWrt-nikki`；要求 OpenWrt ≥ 24.10、内核 ≥ 5.13、firewall4 |
| 28 | [HomeProxy](/clients/homeproxy/) | OpenWrt / ImmortalWrt | sing-box | sing-box JSON | `github.com/immortalwrt/homeproxy`；定位 ImmortalWrt，明确 ARM64/AMD64 |

---

### 3.2 Windows 平台客户端选型深度分析

Windows 是桌面代理使用率最高、同时也是客户端流派最丰富的平台（更多细分对比可延伸阅读 [Windows 客户端专题指南](/clients/windows/)）。按照内核与配置范式，Windows 端主流 8 款核心软件加上 2 款跨平台工具可分为两大阵营：

#### 阵营 A：Mihomo / Clash YAML 规则流派（适合已获标准 Clash 订阅的绝大多数用户）
1. **Clash Verge Rev**：当前 Windows 桌面端最具代表性的开源图形客户端之一，内置 Mihomo 内核，面向 Clash YAML 订阅、规则分流、覆写配置以及系统代理 / TUN 虚拟网卡双模式切换提供了相对成熟的交互体系。对于需要长期稳定运行、偶尔编写简单分流覆写规则的办公与开发用户，它是首要研究基线。
2. **FlClash**：基于 ClashMeta 的跨平台客户端，最大优势在于同时覆盖 Windows、Android、macOS 与 Linux 四大平台，方便多设备用户保持相似的操作习惯与 Clash YAML 配置逻辑。**重要安全与迁移提示**：在 `2026-12-09` 的核验中，其原 GitHub 仓库 `chen08209/FlClash` 已跳转至 `concord-net/FlClash`，旧教程中的历史链接应以迁移后的官方发布页与文件签名为准，切勿随意下载第三方搬运包。
3. **Clash Party（原 Mihomo Party）**：很多旧文章仍在搜索“Mihomo Party 下载”，但根据本次核验，该项目已更名为 **Clash Party** 并在 `mihomo-party-org/clash-party` 维护发布记录。它同样聚焦 Clash YAML、配置覆写与桌面化管理。从旧名称迁移升级时，建议先完整备份本地配置目录，切勿直接覆盖未备份的自定义规则。
4. **Clash Nyanpasu**：同样面向 Windows、macOS、Linux，研究重点在于桌面配置增强、多内核切换与规则迁移。需要提醒的是，即便同属 Clash 生态，应用偏好设置、覆写脚本与内核参数属于不同层级，从其他 Clash 客户端迁移到 Clash Nyanpasu 时仍应逐项核验配置字段，不能假设一键无损通用。
5. **Clash Mi**：由 `KaringX` 组织发布的跨平台 Mihomo 客户端，覆盖 Windows、Android、iOS/iPadOS、macOS、Linux 五类系统。用户经常将其与同组织旗下的 Karing 混淆，二者实际上是**两个完全不同的软件实体**：Clash Mi 围绕 Mihomo 内核与 Clash YAML 配置展开，而 Karing 围绕 sing-box 生态展开。

#### 阵营 B：Xray / sing-box 多核心与原生节点流派（适合节点 URI、sing-box JSON 或自建/混合节点）
6. **v2rayN**：Windows 端历史最深厚的多核心桌面客户端，目前项目说明已同时支持 Xray、sing-box 等核心并扩展至 macOS 与 Linux。它的优势在于对标准节点 URI / Base64 订阅、自建 VLESS/VMess/Trojan 节点以及按单节点切换底层核心的精细控制。需要特别理解的是：在 v2rayN 中，同一条节点换用 Xray 与 sing-box 核心后，可能因传输参数、TLS 指纹或版本实现差异而出现一端能连、一端报错的情况，应按节点实际参数核对。
7. **Karing**：面向五端跨平台的 sing-box 系客户端，主打多订阅聚合、路由规则编排以及同时支持 Clash 规则与 sing-box JSON 生态。适合既订阅了提供 Clash 格式的机场、又同时管理自建 sing-box/URI 节点的复合型用户。
8. **Hiddify**：同样覆盖五大系统的跨平台客户端，底层涉及 sing-box 与 Xray 多协议支持。它强调开箱即用的跨平台导入体验，但用户在依赖其自动测速选节点功能时，需理解单次探测结果受当下测试目标与链路瞬时抖动影响，并不等同于晚高峰长期稳定性。
9. **补充选项（v2rayA 与 sing-box for Desktop）**：官方目录已明确列出 Windows 版的 `sing-box for Desktop`，而 `v2rayA` 也提供 Windows 支持，但二者在 Windows 上更偏向极客原生配置或 Web 远程管理场景，日常桌面交互仍以前述 8 款为主。

---

### 3.3 macOS 平台客户端选型深度分析

macOS 用户的核心诉求通常集中在**低内存占用、休眠唤醒后不断流、Apple Silicon（M 系列芯片）原生性能、以及与终端/IDE/Docker 开发环境的协同**。

1. **Clash Verge Rev 与 FlClash（开源免费主力）**：二者均原生支持 macOS，能够平滑承接标准 Clash YAML 订阅。在 macOS 上启用 TUN 模式通常需要安装或授权相应的提权辅助组件/系统网络扩展；若仅用于浏览器访问，使用系统代理可减少系统级网络接口变更带来的冲突。
2. **Surge Mac（专业网络调试与商业级规则引擎）**：在 macOS 网络工具领域，Surge Mac 属于定位截然不同的专业软件，核心长板不仅是代理转发，还包括完整的 HTTP/HTTPS 请求抓包分析、精细化策略组、模块覆写、增强模式（虚拟网卡）及网络故障诊断。**两个必查边界**：第一，根据开发者官方购买 FAQ，**Surge Mac 并非通过 Mac App Store 分发**，必须从开发者官网（`nssurge.com`）下载独立安装包并核对发布说明；第二，**Surge Mac 与 iOS 端的 Surge 5 授权体系分离**，不能默认买了手机版就自动获得 Mac 版授权。
3. **sing-box for macOS（SFM）**：官方 Apple 平台文档将其归入 SFM 命名体系，面向希望直接使用 sing-box 原生 JSON 配置的 macOS 用户。安装前必须核对芯片架构（Apple Silicon arm64 与 Intel x86_64）及分发入口，并明确区分 **SFM 图形客户端**与通过 Homebrew 等方式安装的 **sing-box 命令行核心**——二者在权限托管、系统网络扩展与配置加载方式上并不相同。
4. **多核心跨平台候选（v2rayN、Karing、Hiddify、Clash Mi、Clash Nyanpasu、Clash Party）**：若您同时维护 Windows 与 macOS 双主力机，且不打算为商业软件支付额外授权费，可在上述跨平台开源软件中择一统一配置格式（Clash Party 在 macOS 上的安装包需按具体发行版资产核对）。

---

### 3.4 iOS / iPadOS 平台客户端选型深度分析

受限于 Apple 的沙盒机制与 NetworkExtension 框架，iOS/iPadOS 平台不存在类似桌面端随意安装未签名开源程序并自行替换内核二进制的自由度，应用分发高度依赖特定地区 App Store（更多细则见 [iOS 客户端专题指南](/clients/ios/)）。本轮核对的 8 款核心 iOS 软件各有清晰定位：

1. **Shadowrocket（小火箭）**：App Store 产品 ID 为 `id932747118`，凭借长期稳定的规则代理能力、较低的上手门槛和广泛的机场订阅适配，成为 iOS 生态存量最大的付费代理客户端之一。它支持标准节点 URI / Base64 订阅及主流传输协议（具体到 VLESS 等新参数需依当前版本核对）。必须反复强调：**购买 Shadowrocket 仅获得软件本身，不包含任何机场服务**；且若目标机场属于前述 15 家“（主打专属客户端下载登录即用）”的专属客户端品牌，买了小火箭也无法直接导入。
2. **Stash**：App Store 产品 ID 为 `id1596063349`，主打 **Clash 风格 YAML 配置、策略组与覆写能力**，是桌面端 Clash 用户在 iPhone/iPad 上最常寻找的“同生态延伸工具”。但同样不能把“支持 Clash 配置”直接等同于“与桌面最新 Mihomo 100% 字段一致”，使用含实验性语法的复杂配置时仍需按 Stash 版本文档验证。
3. **Quantumult X（圈 X）**：App Store 产品 ID 为 `id1443988620`，定位偏向进阶用户，除基础节点代理外，重点强项在于规则分流、HTTP 请求重写、JavaScript 脚本扩展与精细 DNS 管理。**安全警示**：Quantumult X 的重写与 MITM 功能威力极大，若盲目导入来历不明的第三方脚本或根证书，会直接暴露敏感请求报文，必须坚持“只启用可审计、可信来源规则”的原则。
4. **Surge 5**：App Store 产品 ID 为 `id1442620678`，采用应用内购买模式，是 iOS 端顶级网络调试与规则工具，使用专有的 `Surge Conf` 配置格式。适合对网络抓包、精准分流、企业级稳定性及跨设备 iCloud 配置同步有专业需求的重度用户；购前需按所在区商店核对订阅/买断档位与功能边界。
5. **sing-box for iOS（SFI）**：官方 Apple 平台文档维护 SFI/SFM/SFT 命名体系，原生解析 `sing-box JSON`。由于商店上架名称与分发渠道可能随时间调整，找不到旧名称应用时，应先回到官方 Apple 文档（`sing-box.sagernet.org/clients/apple/`）复核当前合法入口，切勿在商店里凭关键词随意安装高仿同名软件。
6. **Streisand**：App Store 产品 ID 为 `id6450534064`，支持多协议节点管理（资料列举 VLESS、VMess、Trojan 及 Hysteria 等）。需要注意，协议家族名称不等于全版本兼容——例如 Hysteria 1 与 Hysteria 2 在握手和拥塞控制机制上完全不同，必须按 Streisand 当前版本的真实支持列表核对。
7. **Potatso**：App Store 产品 ID 为 `id1239860606`。很多过时攻略还停留在“Potatso 只支持旧版 Shadowsocks”的印象里，但根据 `2026-12-09` 的商店资料核验，其产品说明已更新为**兼容 Mihomo(Clash)**，并且列出了月订阅、年订阅或一次性买断等付费模式。这再次印证了“不能拿三年前的评测指导今天的选型”。
8. **OneClick**：App Store 产品 ID 为 `id1545555197`，属于偏向轻量的工具，商店资料列出 Shadowsocks、Trojan、VMess 等支持。因为“OneClick”属于极易撞名的通用英文词，搜索安装时必须严格核对产品 ID 与开发者身份，避免误装广告壳或钓鱼应用。
9. **跨平台补充（Hiddify、Karing、Clash Mi）**：这三款软件同样列有 iOS/iPadOS 平台覆盖，适合希望全端统一配置体系的用户，但同样需在官方发布渠道核实具体地区商店可用性。

---

### 3.5 Android 平台客户端选型深度分析

Android 系统凭借开放的 `VpnService` 接口与直接安装 APK 的能力，成为开源客户端最活跃的移动阵地，但同时也伴随**归档项目停更、第三方抢注商店包名、以及非官方魔改包泛滥**的治理挑战。

1. **v2rayNG**：由 `2dust` 维护（与桌面端 v2rayN 同作者但属独立软件实体），支持 Xray 及 v2fly 核心，面向标准节点 URI / Base64 订阅。它的核心优势是轻量、省电、协议跟进迅速、在大量中低端安卓机型上兼容性稳健。需要注意它主打节点级管理与基础分流，而非复杂的 Clash 策略组视图。
2. **FlClash 与 Clash Mi**：如果你习惯在电脑端使用 Clash YAML 订阅，希望手机端拥有现代化的策略组切换界面，基于 ClashMeta 的 FlClash 与基于 Mihomo 的 Clash Mi 都是当前跨平台一致性较强的选择。
3. **Clash Meta for Android（CMFA）**：由 MetaCubeX 官方仓库维护的 Android 规则隧道应用，官方包名为 `com.github.metacubex.clash.meta`。很多旧教程提到的“Clash for Android（CFA）”与 CMFA 并非同一发行包，安装前务必核对仓库来源与包名，并从旧教程中剥离已失效的下载链接。
4. **sing-box for Android（SFA）**：sing-box 官方维护的 Android 图形客户端，原生面向 `sing-box JSON` 配置，适合自建或使用原生 sing-box 订阅的用户。需明确：SFA 不能保证直接解析任意机场下发的普通 URI 或 Clash YAML 订阅，往往需要服务端原生支持或经过受信任的格式转换。
5. **NekoBox for Android（重点风险与迁移警示）**：在过去几年中，NekoBox 曾是许多安卓用户的首选，但根据 `2026-12-09` 的官方仓库核对，**原项目 `MatsuriDayo/NekoBoxForAndroid` 已于 `2026-11-21` 正式归档（Archived）**；同时原资料明确记录了**其同名 Google Play 版本被第三方控制的安全警告**。因此，本站明确建议：**不再将原归档版 NekoBox 列为新用户的推荐首选**，现存老用户应有序将配置迁移至仍在活跃维护的 v2rayNG、FlClash、Clash Meta for Android、Karing 或 sing-box for Android，且切勿在 Google Play 直接搜索下载同名风险包。

---

### 3.6 Linux 桌面与无头服务器平台选型分析

Linux 环境横跨 Ubuntu/Arch/Fedora 等桌面发行版以及无图形界面的云服务器、WSL、树莓派与家庭微型主机，选型逻辑必须区分“有桌面环境”与“无头（Headless）环境”：

- **无桌面环境与远程主机首选：v2rayA**。`v2rayA` 采用后台守护进程 + Web 控制面板架构，底层围绕 Xray 系核心工作，允许用户通过局域网浏览器管理订阅与透明代理规则。部署时必须严守两项安全边界：第一，**切勿将 Web 管理端口（如默认端口）无鉴权暴露在公网防火墙之外**；第二，不同 Linux 发行版的 `iptables` / `nftables` / `systemd-resolved` 组合差异较大，启用透明代理前应先备份网络配置，防止远程 SSH 失联。
- **原生配置桌面端：sing-box for Desktop**。官方客户端目录已明确提供 Linux 桌面版入口，适合希望用图形界面管理原生 `sing-box JSON` 的用户；同时要区分图形版安装路径与命令行核心（`sing-box` 二进制 + `systemd` 服务单元），不要混用两套文档的启动命令。
- **常规 Linux 桌面日常使用：Clash Verge Rev / FlClash / v2rayN / Hiddify / Karing / Clash Mi**。这些桌面客户端普遍提供 `.AppImage`、`.deb`、`.rpm` 或 Arch AUR 分发形态。在 Linux 桌面上使用 TUN 模式时，需核对当前用户是否具备相应网络权限（或通过 `setcap` / 后台服务授权），并留意 GNOME/KDE 系统代理环境变量与终端 `http_proxy`/`https_proxy` 变量并不同步的常见现象。

---

### 3.7 OpenWrt / ImmortalWrt 软路由选型分析

在家庭或小型工作室部署旁路由/主路由透明代理，可以实现智能电视、游戏主机（PS5/Switch/Xbox）、IoT 设备以及无需安装客户端的终端统一分流（详见 [OpenWrt 软路由专题](/clients/openwrt/)）。但软路由也是配置门槛最高、一旦配置失误最容易导致“全家断网”的平台。

1. **OpenClash**：历史最悠久、社区文档最丰富的 OpenWrt Clash 客户端（`vernesong/OpenClash`），支持 Mihomo/Clash 规则代理与透明代理，适合习惯直接导入标准 Clash YAML 订阅、需要直观查看策略组与连接日志的用户。缺点是依赖组件较多，在闪存空间紧张（如仅 16MB/32MB Flash）或低内存的旧款硬路由上容易出现空间不足或 OOM 崩溃。
2. **PassWall2**：OpenWrt LuCI 多核心代理插件（`Openwrt-Passwall/openwrt-passwall2`），支持 Xray 与 sing-box 双核心，擅长按局域网设备 MAC/IP 进行精细化的访问控制与节点分流。**必须注意**：PassWall2 与旧版 PassWall 不是同一个安装包，配置结构与路由逻辑存在差异，升级或迁移时切勿混用依赖包。
3. **Nikki（强固件前置条件）**：面向现代 OpenWrt 的 Mihomo 透明代理插件（`nikkinikki-org/OpenWrt-nikki`），架构清爽、深度贴合新版防火墙。但根据 `2026-12-09` 核对的项目 README，**当前版本明确要求 OpenWrt 不低于 `24.10`、Linux 内核不低于 `5.13` 且防火墙为 `firewall4`（nftables）**。如果您的路由器仍在运行 OpenWrt `23.05` 或更老的 `iptables` 固件，切不可直接套用新版 Nikki 教程强行安装。
4. **HomeProxy（强分支与架构边界）**：基于 sing-box 的路由代理插件（`immortalwrt/homeproxy`），项目明确定位面向 **ImmortalWrt** 分支，且明确列出 **ARM64 / AMD64** 架构支持。不要将其笼统理解为“所有 OpenWrt 固件通吃”，在刷机或编译前必须先核对固件分支、CPU 架构与依赖库。

**软路由部署前的黄金前置检查清单**：
- 先确认上游机场是否稳定提供标准第三方订阅链接（排除 15 家仅支持专属客户端的品牌）；
- 先导出当前可正常上网的路由器配置备份，确保配置失误时能在 3 分钟内通过直连网口或复位恢复；
- 检查路由器内存（建议至少 256MB 以上运行 Mihomo/sing-box 规则集，大规则集建议 512MB 以上）与可用存储空间；
- 明确主路由直装还是旁路由（单臂路由）部署：新手强烈建议优先用旁路由模式，只将需要代理的设备网关手动指向旁路由，避免主网关宕机影响全屋正常用网。

---

## 四、系统代理与 TUN 虚拟网卡模式的技术原理解析与选型边界

在桌面客户端（如 Clash Verge Rev、FlClash、v2rayN、Surge Mac）的设置面板中，最容易让用户困惑的两个开关就是 **“系统代理（System Proxy）”** 与 **“TUN 模式（虚拟网卡 / 增强模式）”**。不少人发现开了代理后浏览器能打通，但命令行 `git clone`、`npm install`、`curl`、桌面版 AI IDE 或语音游戏依然连不上，核心原因就在这里。

### 4.1 两种流量接管机制的底层差异

```text
[模式 A：系统代理 System Proxy（应用层显式配合）]
应用程序 ──(读取系统代理设置?)──> 是 ──> 127.0.0.1:7897 (本地代理端口) ──> 内核分流 ──> 机场节点 / 直连
                            └──> 否（终端/部分桌面App/UDP游戏）──> 直接走物理网卡（完全绕过客户端！）

[模式 B：TUN 虚拟网卡模式（网络层/传输层强制接管）]
所有应用程序 IP 数据包 ──> 操作系统路由表 ──> 虚拟 TUN 网卡 (如 Meta/utun) ──> 代理内核拦截解析 ──> 机场节点 / 直连
```

从协议栈层次看：
- **系统代理**只是修改了操作系统的配置项（例如 Windows 注册表中的 Internet Settings、macOS 的 `networksetup` 代理项），告诉各个软件“本机 `127.0.0.1:xxxx` 有一个 HTTP/SOCKS5 代理端口”。它没有任何强制力：现代浏览器（Chrome、Edge、Safari、Firefox）通常默认读取该设置，但大量 CLI 工具、Python/Node 脚本、底层 C++ 桌面软件、Docker 容器和绝大多数基于 UDP 的音视频/游戏连接根本不会读取系统代理设置。
- **TUN 模式**则在操作系统内核态注册了一块虚拟网络适配器，并修改默认路由优先级，将发往公网的 TCP、UDP 乃至 ICMP 流量统一牵引进入代理内核，再由内核的规则引擎决定直连还是转发给代理节点。它不依赖应用程序是否“听话”，因此能够覆盖命令行、IDE、游戏加速器场景及各类不支持代理设置的客户端。

### 4.2 两种模式的核心参数对比与选型矩阵

| 对比维度 | 系统代理模式（System Proxy） | TUN 虚拟网卡模式（Virtual NIC） |
|---|---|---|
| **工作层级** | 应用层（HTTP / SOCKS5 协议） | 网络层 / 传输层（IP 数据包级接管） |
| **系统权限要求** | 普通用户权限即可开启 | 需要管理员权限、后台提权服务（Windows Service）或系统扩展（macOS） |
| **UDP 流量支持** | 绝大多数场景不支持或需应用显式支持 SOCKS5 UDP | 原生接管 UDP（对 QUIC、语音、部分游戏和 DNS 解析至关重要） |
| **对 CLI / IDE / 游戏覆盖度** | 差（终端常需额外配置 `HTTP_PROXY` 环境变量） | 高（无需逐个软件手动填代理端口） |
| **资源消耗与延迟开销** | 极低，直连流量几乎不经过代理客户端 | 略高，所有命中虚拟网卡的流量都需经过用户态/内核态封包解包 |
| **常见副作用** | 部分不规范退出的软件可能残留代理设置导致关闭后无法上网 | 容易与公司内网 VPN（Cisco/OpenVPN/WireGuard）、虚拟机网桥、局域网打印/NAS 访问产生路由冲突 |

### 4.3 工程化使用建议：不要盲目“全程无脑开 TUN”

1. **纯网页浏览与常规办公**：优先使用**系统代理模式**即可，资源开销最小，且不会干扰国内视频会议、局域网共享磁盘与公司 SSL VPN。
2. **编程开发与 AI 客户端刚需**：如果您高频使用终端工具（如 Git、Homebrew、pip、npm、OpenAI Codex、Claude Code、Google Antigravity 等），且不想为每个工具单独配置环境变量，开启 **TUN 模式** 是最省心的做法；同时建议在规则中将局域网私有网段（`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`、`127.0.0.0/8`）及企业内网域名排除出代理路由。
3. **双开避坑原则**：开启 TUN 模式时，通常**无需同时再在终端里硬编码旧端口环境变量**，更不要同时运行两款代理客户端（例如同时开着机场专属客户端和 Clash Verge Rev），否则两块虚拟网卡争夺系统默认路由会直接造成网络环回和全网断流。

---

## 五、订阅导入失败、节点不可用与 DNS 分流故障的工程化诊断流程

代理使用过程中遇到“无法导入订阅”“能连节点但打不开网页”“国内网站也变慢”时，最忌讳病急乱投医地反复卸载重装或四处乱改未知脚本。一套标准化的五层隔离排错流程，可以在几分钟内定位问题究竟出在本地客户端、DNS 分流还是上游服务商。

### 5.1 五步分层隔离排错模型

#### 第一步：排查订阅拉取与套餐有效状态（排除“空配置/假链接”）
- **现象**：点击“导入订阅”或“更新订阅”时提示 `Timeout`、`403 Forbidden`、`404 Not Found` 或返回空节点列表。
- **排错动作**：
  1. 先登录机场官网后台，确认当前套餐是否已过期、当月流量是否已经用尽（部分机场流量归零后会自动停止下发可用节点）。
  2. 确认您复制的究竟是**对应格式的订阅链接**（例如机场后台往往把通用订阅、Clash 订阅、Surge 订阅分列为不同按钮），且目标机场并非仅限专属客户端的品牌。
  3. 排查订阅域名是否本身受本地网络波动影响：可尝试切换手机热点拉取，或在客户端内启用“通过代理更新订阅”（前提是已有旧节点可用）。

#### 第二步：校验配置格式与语法兼容性（排除“驴唇不对马嘴”）
- **现象**：订阅文本下载成功，但客户端报错 `parse yaml error`、`invalid json` 或导入后显示 0 个节点。
- **排错动作**：
  1. 用纯文本编辑器查看下载内容（切勿把含个人 Token 的订阅内容贴到陌生的在线格式化网站）：以 `proxies:`、`proxy-groups:`、`rules:` 开头的属于 **Clash YAML**；以 `{ "outbounds": ... }` 结构的属于 **sing-box JSON**；大段无空格字母数字混合字符串通常是 **Base64 编码的节点 URI**。
  2. 核对客户端格式匹配度：不要把 Clash YAML 直接塞进仅支持 URI 的 v2rayNG，也不要把裸 Base64 直接喂给要求原生 JSON 的 sing-box 官方客户端。
  3. 检查是否启用了有缺陷的本地“覆写脚本（Override / Mixin）”或全局扩展规则：排查时先彻底关闭所有自定义覆写，恢复原版订阅测试。

#### 第三步：核对内核版本、传输协议与系统时间（排除“握手失败”）
- **现象**：订阅导入成功，节点列表完整，但延迟检测全超时（Timeout）或日志中反复出现 TLS/握手失败。
- **排错动作**：
  1. **核对系统时钟**：VMess、VLESS、Trojan 以及 TLS 证书校验对本机时间极其敏感，若电脑或路由器时间偏差超过 60–90 秒，连接会直接被服务端拒绝。务必在操作系统和路由器中开启 NTP 自动校时。
  2. **核对协议与内核代差**：若机场近期将节点升级为 `VLESS-Reality`、`Hysteria 2` 或新版 `Shadowsocks 2022`（例如本站资料中一翻云标注了 Hysteria 2、VLESS-Reality、Shadowsocks），而本地客户端仍停留在多年前的旧版内核，必然无法握手。需前往官方发布页核对客户端及内置内核版本。
  3. **检查本地代理冲突**：确认浏览器没有额外安装旧的代理插件（如 Proxy SwitchyOmega 指向了已经关闭的旧端口），且杀毒软件或系统防火墙没有拦截代理内核进程的网络权限。

#### 第四步：诊断 DNS 解析与 Fake-IP / Redir-Host 机制（排除“能 ping 通但网页打不开”）
- **现象**：节点测速有绿色延迟数值，但在浏览器输入域名持续转圈或提示 `ERR_NAME_NOT_RESOLVED`、`DNS_PROBE_FINISHED_NXDOMAIN`。
- **底层原理解析**：代理分流高度依赖准确的域名解析。Clash/Mihomo 等内核常见两种 DNS 处理模式：
  - **Redir-Host 模式**：内核先真实解析域名获取目标 IP，再匹配规则。优点是与依赖真实 IP 的局域网应用兼容性好；缺点是在发起请求前可能产生额外 DNS 往返耗时，且若本地上游 DNS 被污染会导致误判国内外分流。
  - **Fake-IP 模式**：内核在拦截到域名 DNS 请求时，立即返回一个保留网段（常见 `198.18.0.0/16`）内的虚拟假 IP，等真实 TCP/UDP 连接抵达内核时，再把假 IP 映射回原域名并直接把域名交给远端节点解析。优点是响应快、有效规避本地 DNS 污染；缺点是当客户端异常退出、未清空系统 DNS 缓存，或者某些局域网软件把假 IP 缓存下来后，会出现短暂无法解析或局域网服务失灵。
- **排错动作**：
  1. 切换模式或关闭代理后若出现大面积网页打不开，立即刷新系统 DNS 缓存（Windows 可执行 `ipconfig /flushdns`，macOS 可重启 `mDNSResponder`）并重启浏览器。
  2. 检查是否同时开启了浏览器的“安全 DNS（DoH）”导致请求绕过客户端本地 DNS 拦截——若使用 Fake-IP 或规则分流，通常应避免浏览器自带的独立 DoH 与代理内核的 DNS 劫持互相打架。
  3. 排查 IPv6 泄漏：部分宽带默认分配了 IPv6，但所选机场节点或客户端规则未完整接管 IPv6 流量，导致双栈域名优先走了未代理的 IPv6 链路并触发风控或超时。可在客户端设置中核对 IPv6 开关策略。

#### 第五步：区分本地故障与上游链路波动（排除“冤枉客户端”）
当您已经确认：直连国内网站正常、本地系统时间准确、关闭覆写后使用默认规则、且同一时间切换不同地区节点（如香港、日本、新加坡、美国）中仅有单一地区全部不可用而其余地区正常，那么问题大概率出在**上游机场的局部线路维护、入口波动或晚高峰拥塞**，而非您的客户端坏了。此时应停止折腾本地软件，转而查看机场公告，并结合本站的 [网络性能与测速指标研究](/research/performance/) 与 [IEPL/IPLC 专线科普](/network/iepl/) 评估上游线路质量。

---

## 六、软件官方下载渠道核验、安全防伪与风险治理红线

代理客户端属于**高权限网络基础设施软件**：它不仅能够看到流经本机的大量域名请求（开启 TUN 或 MITM 时权限更高），还集中保存了您的机场订阅 Token、节点密钥甚至自定义分流日志。一旦装入了被篡改的仿冒客户端，后果远比普通软件弹窗广告严重得多。

### 6.1 供应链伪造与下载陷阱的四大高发场景

1. **搜索引擎竞价与山寨官网**：在搜索引擎输入“Clash 下载”“Clash Verge 官网”“v2rayN 中文官网”时，排名靠前的网页中经常混杂第三方搭建的“中文下载站”。这些站点轻则捆绑流氓下载器，重则将开源程序重新打包植入窃密木马、远控后门或剪贴板劫持（篡改加密货币地址）。
2. **项目归档、更名与仓库迁移后的真空期**：每当知名开源项目停更、归档或迁移仓库（例如本次核验确认的 `NekoBox for Android` 于 `2026-11-21` 归档、`Mihomo Party` 更名为 `Clash Party`、`FlClash` 从 `chen08209/FlClash` 迁移至 `concord-net/FlClash`），黑产往往会抢注相似域名或在应用商店上架同名仿冒包。正如 NekoBox 档案所记录的警告，应用商店里的“同名软件”并不自动等于原开源作者维护。
3. **公共共享 Apple ID 与企业签名测试包**：为了省下区区几美元的正版软件费，部分用户会去搜索来历不明的“免费共享美区 ID”或安装来路不明的描述文件/企业证书版 App。这不仅会直接带来设备被远程锁死勒索的风险，也会让未知主体获得推送恶意配置的能力。
4. **“破解版 / 汉化魔改版 / 一键整合包”**：在商业软件（如 Surge、Stash、Shadowrocket）和部分开源软件周边，经常流传号称“永久解锁 Pro 版”的破解安装包。代理工具本身负责流量转发，运行破解版无异于将全部网络出口拱手交给匿名破解者。

### 6.2 四步官方下载防伪核验规范

| 核验步骤 | 具体执行方法 | 拒绝通过的红线信号 |
|---|---|---|
| **1. 核对权威项目身份** | 开源软件一律直达 GitHub 官方组织/作者仓库的 Releases 页面（如 `clash-verge-rev/clash-verge-rev`、`2dust/v2rayN`、`2dust/v2rayNG`、`MetaCubeX/ClashMetaForAndroid`、`vernesong/OpenClash`）；Apple 端付费软件一律核对 App Store 产品 ID 与开发者主体；Surge Mac 仅认准开发者官网 `nssurge.com`。 | 域名拼写擦边、无源码仓库链接、要求先加群领提取码的“官方中文站”。 |
| **2. 核对系统架构与发行资产** | 根据实际设备准确选择架构（如 Windows `x64` vs `arm64`、macOS Apple Silicon `aarch64` vs `x64`、Android `arm64-v8a`、OpenWrt 对应架构）。 | 下载来源不明的“万能绿色整合版”或捆绑 `.exe` 高速下载器。 |
| **3. 核验包名、签名与校验和** | Android 端核对官方包名（如 CMFA 为 `com.github.metacubex.clash.meta`）；桌面端尽量比对 Release 页面公布的 SHA-256 哈希值及数字签名。 | 校验和不一致、杀软报毒且来源非官方 Release。 |
| **4. 审慎对待第三方脚本与证书** | 仅使用自己能读懂或来自知名公开仓库的规则集；非专业抓包调试需求，默认关闭 HTTPS MITM 解密，不安装不明根证书。 | 要求用户一键信任来历不明 CA 根证书的所谓“去广告/解锁神级脚本”。 |

---

## 七、实操决策闭环：如何使用客户端兼容性查询工具完成购前验证

在彻底理清五层实体、34 家机场客户端现状、28 款软件定位与安全红线之后，您可以按以下四步闭环，把“买前猜测”变成“买前确定性验证”：

### 第一步：用 [客户端兼容性查询工具](/tools/client-compatibility/) 锁定您的软件清单
先按自己实际拥有的设备组合（例如“Windows 办公本 + iPhone + 家用 OpenWrt 旁路由”或“macOS + Android”）在查询工具中筛选出 1–2 款主力客户端与 1 款备选客户端，记录它们所需的**配置格式**（Clash YAML、sing-box JSON、Surge Conf 或标准 URI）以及**核心引擎**（Mihomo、Xray 或 sing-box）。

### 第二步：反向筛选目标机场的客户端交付模式
前往本站 [机场品牌资料库](/brands/) 与 [机场推荐指南](/recommend/)，首先查看目标品牌的 `客户端支持` 与 `局限性提示`：
- 如果您必须使用 Clash Verge Rev、Shadowrocket、Surge、Linux 或 OpenWrt 软路由，**直接排除明确标注“专属客户端、（主打专属客户端下载登录即用）”的 15 家品牌**，把注意力集中在资料提及可能支持第三方订阅的品牌（例如 [可信云](/reviews/kexinyun/)，但仍需下单前在后台确认所购套餐开放订阅链接），或在购买任何 `unknown` 状态品牌的年付套餐前，先以最低月付档位实测验证。
- 如果您仅使用常规桌面与手机、希望零配置开箱即用，则可以把专属客户端品牌纳入备选，但需额外核实该品牌专属客户端是否完整覆盖您的全部设备系统（特别是 iOS 与 macOS 的安装方式）。

### 第三步：结合预算与单价模型评估真实成本
客户端兼容性过关只是技术门槛，最终下单前还应使用 [机场套餐价格计算器](/tools/price-calculator/)、[预算选型工具](/tools/budget-selector/) 并查阅 [机场价格体系研究](/pricing/) 与 [优惠码与消费避坑手册](/coupons/)，核算不同档位的有效月均费用、年付小包限制与退款风险。

### 第四步：按规范完成首次配置与最小化验证
首次导入配置时，建议结合 [使用教程中心](/tutorials/) 与 [网络资源导航](/resources/) 完成以下最小验证：
1. 从已核验的官方入口下载并安装客户端；
2. 导入机场下发的原始订阅，先不加载任何第三方复杂覆写脚本；
3. 开启常规规则分流（Rule 模式），分别测试国内常见站点直连速度与国际常规站点连通性；
4. 仅在确认 CLI/IDE/UDP 应用确实绕过系统代理时，再按需启用 TUN 模式并核对局域网与企业 VPN 路由不冲突；
5. 妥善保存订阅链接与账号凭据，切勿将包含个人 Token 的订阅 URL 公开分享到论坛、工单截图或不明在线转换服务中。

通过这套“实体解耦 → 订阅权限前置筛查 → 平台按需选型 → 分层诊断与官方防伪”的完整方法论，无论未来代理内核、协议还是客户端名称如何继续演进，您都能始终掌握主动权，避免为不兼容的客户端生态或错误的配置假设支付冤枉钱。
