<div align="center">

<img src="public/images/og-jichangking.jpg" alt="机场king — Glacier Network Observatory" width="100%" />

# 👑 机场king｜jingangking.com

**独立中文机场推荐、34 家品牌资料数据库、网络线路百科与消费决策研究门户**

*Site DNA: **Glacier Network Observatory（冰川网络观测站）***

[![Astro](https://img.shields.io/badge/Astro-5.18-0F172A?style=flat-square&logo=astro&logoColor=38BDF8)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-0F172A?style=flat-square&logo=typescript&logoColor=38BDF8)](https://www.typescriptlang.org/)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind%20ZH-0F172A?style=flat-square&logo=searchengin&logoColor=7DD3FC)](https://pagefind.app/)
[![Apache Static](https://img.shields.io/badge/Deploy-Apache%20Static%20HTML-0F172A?style=flat-square&logo=apache&logoColor=34D399)](public/.htaccess)
[![Indexing](https://img.shields.io/badge/SEO%2FGEO%2FAEO-Production%20Indexable-0284C7?style=flat-square)](https://jingangking.com/sitemap-index.xml)

[访问正式站](https://jingangking.com) · [2027 机场推荐指南](https://jingangking.com/recommend/) · [可信云旗舰评测](https://jingangking.com/reviews/kexinyun/) · [34 家品牌库](https://jingangking.com/brands/) · [5 大消费工具](https://jingangking.com/tools/)

</div>

---

## ✨ 项目简介

**机场king（[`jingangking.com`](https://jingangking.com)）** 不是简单的机场链接导航页，而是一个基于 **Astro 5 静态架构** 与 **单一事实源数据底座** 打造的中文跨境网络基础设施研究门户。

我们在用户购买网络服务之前，通过结构化的品牌与套餐数据、可复算的价格公式、五层解耦的线路与客户端技术百科、以及零后端上传的浏览器本地决策工具，建立清晰、透明、可核验的选择依据。

### 核心资产一览

| 维度 | 规模与特性 | 核心路径 |
|---|---|---|
| **静态页面矩阵** | **125 页** 静态 HTML（全站零断链、零孤立页、全量 `https://jingangking.com` 规范化） | `/` · `/sitemap-index.xml` |
| **万字级 S+ SEO 支柱** | **10 篇** 深度研究支柱（单篇 10,498–13,483 有效汉字，累计逾 **11.7 万字**） | `/recommend/` · `/reviews/kexinyun/` · `/ranking/` · `/pricing/` 等 |
| **品牌与套餐数据库** | **34 家** 机场品牌档案 / **246 档** 套餐快照（首推全 IEPL 专线 **可信云**） | `/brands/` · `/brands/[slug]/` |
| **透明消费决策工具** | **5 套** 纯本地实算引擎：价格比较、预算筛选、流量估算、客户端兼容、4 品牌横向对比 | `/tools/` |
| **原创网络研究中心** | **15 项** 实测准入元数据规范 + 5 类真实数据 SVG 冰川研究图表 | `/research/` |
| **代理客户端与教程** | **6 大平台**（Win/Mac/iOS/Android/Linux/OpenWrt）**28 款** 客户端实体 + 5 篇排障教程 | `/clients/` · `/tutorials/` |
| **扩展知识生态** | **45 款** AI 工具 · **40 份** AI 短剧角色档案 · **48 份** 免费资源 · **50 项** 软件实用教程 | `/ai/` · `/resources/` · `/software/` |
| **站内中文全文检索** | **Pagefind Extended (zh)** 静态中文分词索引（索引 123 页 / 43,384 中文词） | `/search/` |

---

## 🧊 视觉与工程特性（Glacier Network Observatory）

- **原创冰川观测站设计系统**：深海军蓝底色（`#071120`）、冰川青渐变（`#38BDF8` → `#7DD3FC`）、柔和磨砂玻璃卡片、自定义冰川皇冠网络节点 Logo 与零重型前端框架依赖（纯原生 CSS + 轻量按需脚本）。
- **商业披露与客观计算分离**：所有推广链接均原样保留并配置 `target="_blank" rel="nofollow sponsored noopener noreferrer"` 与透明披露；全部 5 套计算工具与价格图表严格读取统一结构化 JSON，推广权重零介入。
- **全链路 SEO / GEO / AEO 工程**：
  - 静态直出完整 `<title>`、`description`、单一 `<h1>`、绝对 HTTPS `canonical`、`og:image` / `twitter:image` 与 `WebSite` / `BreadcrumbList` / `Article` / `FAQPage` 结构化 JSON-LD。
  - 构建前自动生成全站语义内链图谱（123 节点 / 1,014 语义边 / 0 孤立页）并注入每个页面底部推荐组件。
  - 构建后自动执行死链、标题层级、字数、隐私路径泄露与必需产物校验。

---

## 🗂️ 目录结构

```text
jingangking.com/
├── astro.config.mjs              # Astro 5 静态站配置、公网索引开关与 Sitemap 过滤/lastmod
├── public/
│   ├── .htaccess                 # Apache HTTPS/non-www 301、目录尾斜杠、404、Gzip 与缓存头
│   ├── favicon.svg               # 机场king 冰川皇冠网络节点图标
│   └── images/og-jichangking.jpg # 16:9 Open Graph 社交分享预览图
├── src/
│   ├── components/               # 冰川拓扑 Hero、SVG 数据图表、品牌徽标、推广按钮、语义内链
│   ├── content/pillars/          # 10 篇万字级 S+ 核心 SEO 支柱 Markdown 正文
│   ├── data/                     # 单一事实源结构化 JSON（brands / plans / clients / ai / resources 等）
│   ├── layouts/                  # BaseLayout（全局 SEO/Schema/导航/页脚）与 ArticleLayout
│   ├── lib/                      # 数据读取、客观排行与周期折算工具库
│   ├── pages/                    # 125 页全站路由（首页、品牌库、工具箱、研究中心、百科、关于/隐私）
│   └── styles/glacier.css        # Glacier Network Observatory 独立响应式 CSS 设计系统
└── scripts/
    ├── prebuild-engines.mjs      # 构建前自动运行关键词矩阵与语义内链引擎
    ├── build-prod.mjs            # 跨平台生产公网可索引一键构建脚本（PUBLIC_INDEXABLE=true）
    ├── postbuild-verify.mjs      # 构建后自动审计 HTML 死链、SEO 标签、字数与隐私边界
    └── search-growth-engine.mjs  # 主动搜索增长引擎（支持导入 GSC / Bing CSV 周报分析）
```

---

## 🚀 本地开发与生产部署

### 环境要求

- **Node.js** `>= 20`（当前实测 `v22.14.0` + `npm 10.9.2`）

### 常用命令

```bash
# 安装依赖
npm install

# 启动本地热重载开发服务器
npm run dev

# 生产正式构建（默认已开启公网索引：index, follow + Allow: / + Sitemap + Pagefind 中文索引）
npm run build:prod

# 本地预览最终 dist/ 静态产物（含 Pagefind 中文搜索）
npm run preview
```

> 若需临时生成仅限内部预览的防收录包，可设置环境变量 `PUBLIC_INDEXABLE=false npm run build`。

### Apache 静态站正式上线步骤

1. 执行 `npm run build:prod`，确认自动验证输出 `0` 死链、`0` 隐私泄露、`10/10` 支柱达标。
2. 仅将 **`dist/` 目录内全部文件**（务必包含隐藏文件 `dist/.htaccess`）上传至 Apache 站点根目录。
3. 确认 Apache 虚拟主机已启用 `mod_rewrite`、`mod_headers`、`mod_deflate`、`mod_mime` 且开启 `AllowOverride All`。
4. 上线后在 Google Search Console 与 Bing Webmaster Tools 提交站点地图：`https://jingangking.com/sitemap-index.xml`。

---

## 📜 声明与许可

- **独立第三方定位**：`机场king（jingangking.com）` 为独立网络服务研究门户，不冒充任何机场服务商官方网站、官方认证或官方客服。
- **变更记录**：详见 [CHANGELOG.md](./CHANGELOG.md)。
