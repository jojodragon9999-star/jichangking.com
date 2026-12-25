import fs from 'node:fs';
import path from 'node:path';

const readJson = (f) => JSON.parse(fs.readFileSync(path.resolve('src/data', f), 'utf8'));
const brands = readJson('brands.json');
const clients = readJson('clients.json');
const freeResources = readJson('free-resources.json');
const softwareTasks = readJson('software-tasks.json');

function csvEscape(v) {
  const s = String(v ?? '').replace(/\r?\n/g, ' ');
  return /[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

// Build complete node catalog of every real navigable page
const nodes = [
  { url: '/', title: '可信云研究门户首页', group: 'core', layer: 'hub', keywords: ['可信云', '机场推荐', '网络研究'] },
  { url: '/recommend/', title: '2027 机场推荐与选择指南（S+）', group: 'airport', layer: 'pillar', keywords: ['机场推荐', '选购指南', '预算', '线路'] },
  { url: '/ranking/', title: '机场排行榜与34家品牌横向比较（S+）', group: 'airport', layer: 'pillar', keywords: ['机场排行', '商业分离', '品牌比较'] },
  { url: '/pricing/', title: '机场套餐价格与性价比研究（S+）', group: 'airport', layer: 'pillar', keywords: ['套餐价格', '每GB成本', '年付', '不限时'] },
  { url: '/coupons/', title: '机场优惠码与消费避坑指南（S+）', group: 'airport', layer: 'pillar', keywords: ['优惠码', '折扣核验', '退款风险'] },
  { url: '/reviews/', title: '机场品牌评测中心', group: 'airport', layer: 'hub', keywords: ['品牌评测', '34家品牌'] },
  { url: '/reviews/kexinyun/', title: '可信云机场旗舰万字深评（S+）', group: 'airport', layer: 'pillar', keywords: ['可信云', 'IEPL', 'x1倍率', 'xinyun888', '套餐价格'] },
  { url: '/brands/', title: '34家机场品牌资料数据库', group: 'airport', layer: 'database', keywords: ['品牌数据库', '筛选', '套餐快照'] },
  { url: '/research/', title: '原创网络性能研究中心', group: 'research', layer: 'hub', keywords: ['网络研究', '证据完整度', '测试规范'] },
  { url: '/research/performance/', title: '网络性能评估体系与实测方法（S+）', group: 'research', layer: 'pillar', keywords: ['延迟', '抖动', '丢包', '吞吐量', '测速'] },
  { url: '/research/stability/', title: '稳定机场判断方法与风控模型（S+）', group: 'research', layer: 'pillar', keywords: ['稳定机场', '晚高峰', '退款风险', '客户端锁定'] },
  { url: '/research/traffic-cost/', title: '246档套餐流量成本量化研究', group: 'research', layer: 'secondary', keywords: ['流量成本', '年付小包', '不限时单价'] },
  { url: '/research/route-analysis/', title: '34家品牌线路与客户端架构分析', group: 'research', layer: 'secondary', keywords: ['线路分布', 'IEPL', 'IPLC', '专属客户端'] },
  { url: '/network/', title: '机场线路与网络技术百科', group: 'network', layer: 'hub', keywords: ['线路百科', '专线', '协议', '原生IP'] },
  { url: '/network/iepl/', title: 'IEPL / IPLC 专线完整技术指南（S+）', group: 'network', layer: 'pillar', keywords: ['IEPL', 'IPLC', '物理专线', '公网中转'] },
  { url: '/network/protocols/', title: 'VLESS / Trojan / SS / Hysteria 2 协议百科', group: 'network', layer: 'secondary', keywords: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'] },
  { url: '/network/ip/', title: '原生 IP、住宅 IP 与流量倍率真相', group: 'network', layer: 'secondary', keywords: ['原生IP', '流量倍率', 'x1'] },
  { url: '/network/bgp/', title: 'BGP 多线调度与全球节点地区覆盖', group: 'network', layer: 'secondary', keywords: ['BGP', '香港节点', '日本节点', '新加坡'] },
  { url: '/clients/', title: 'Clash 机场推荐与 28 款代理客户端全书（S+）', group: 'clients', layer: 'pillar', keywords: ['Clash', 'Shadowrocket', 'v2rayN', 'Mihomo', 'sing-box'] },
  { url: '/tutorials/', title: '代理客户端实操与故障排查教程', group: 'tutorials', layer: 'hub', keywords: ['配置教程', '订阅导入', '排障'] },
  { url: '/tutorials/clash/', title: 'Clash Verge Rev 与 Mihomo 配置教程', group: 'tutorials', layer: 'secondary', keywords: ['Clash Verge Rev', 'Mihomo', 'TUN'] },
  { url: '/tutorials/shadowrocket/', title: 'Shadowrocket 小火箭使用与核验指南', group: 'tutorials', layer: 'secondary', keywords: ['Shadowrocket', '小火箭', 'iOS'] },
  { url: '/tutorials/v2rayn/', title: 'v2rayN 多核心配置与选包教程', group: 'tutorials', layer: 'secondary', keywords: ['v2rayN', 'Xray', 'sing-box'] },
  { url: '/tutorials/subscription/', title: '机场订阅格式全解与防泄露守则', group: 'tutorials', layer: 'secondary', keywords: ['Clash YAML', 'sing-box JSON', '订阅链接'] },
  { url: '/tutorials/troubleshooting/', title: '代理连接超时、DNS 与系统代理排障手册', group: 'tutorials', layer: 'secondary', keywords: ['节点超时', 'DNS', '故障排查'] },
  { url: '/tools/', title: '5 大消费决策工具箱', group: 'tools', layer: 'hub', keywords: ['价格工具', '预算工具', '流量估算'] },
  { url: '/tools/price-calculator/', title: '机场套餐价格与每 GB 成本比较器', group: 'tools', layer: 'tool', keywords: ['价格比较器', '月均折算', '每GB'] },
  { url: '/tools/budget-selector/', title: '机场预算与套餐客观选择器', group: 'tools', layer: 'tool', keywords: ['预算选择器', '套餐筛选'] },
  { url: '/tools/traffic-calculator/', title: '月度代理流量需求计算器', group: 'tools', layer: 'tool', keywords: ['流量计算器', '4K流量', 'AI流量'] },
  { url: '/tools/client-compatibility/', title: '28 款客户端与协议兼容查询引擎', group: 'tools', layer: 'tool', keywords: ['客户端兼容', '协议查询'] },
  { url: '/tools/brand-compare/', title: '34 家机场品牌参数横向比较器', group: 'tools', layer: 'tool', keywords: ['品牌比较器', '横向对照'] },
  { url: '/ai/', title: 'AI 机场与 AI 工具完整指南（S+）', group: 'ai', layer: 'pillar', keywords: ['AI机场', 'ChatGPT', 'Claude', 'Gemini'] },
  { url: '/ai/tools/', title: '45 款 AI 工具全景资料库', group: 'ai', layer: 'secondary', keywords: ['AI工具', 'ChatGPT', 'Claude', 'Cursor', 'Ollama'] },
  { url: '/ai/short-drama/', title: 'AI 短剧与 AI 漫剧 9 步制作专题', group: 'ai', layer: 'secondary', keywords: ['AI短剧', 'AI漫剧', '分镜', '视频生成'] },
  { url: '/resources/', title: '48 份合法免费资源分享大全', group: 'resources', layer: 'hub', keywords: ['免费资源', '测速工具', '开源软件'] },
  { url: '/software/', title: '10 大领域 50 项软件实用教程', group: 'software', layer: 'hub', keywords: ['软件教程', 'Windows', 'macOS', '开发者工具'] },
  { url: '/about/', title: '关于机场king与研究方法论', group: 'core', layer: 'hub', keywords: ['机场king', '研究方法', '纠错机制'] },
  { url: '/privacy/', title: '隐私政策与商业推广披露', group: 'core', layer: 'hub', keywords: ['隐私政策', '商业披露', '免责声明'] },
  { url: '/sitemap/', title: '机场king HTML 网站地图', group: 'core', layer: 'hub', keywords: ['网站地图', '全站导航'] },
];

for (const b of brands.filter((x) => x.slug !== 'kexinyun')) {
  nodes.push({
    url: b.canonicalUrl,
    title: `${b.brandName} 机场资料档案与套餐核验`,
    group: 'brand',
    layer: 'brand',
    keywords: [b.brandName, /IEPL/i.test(b.routeType) ? 'IEPL' : /IPLC/i.test(b.routeType) ? 'IPLC' : 'BGP', b.hasOneTimePlan ? '不限时' : '月付', b.clientMode],
  });
}

for (const plat of ['windows', 'macos', 'ios', 'android', 'linux', 'openwrt']) {
  nodes.push({
    url: `/clients/${plat}/`,
    title: `${plat.toUpperCase()} 代理客户端大全`,
    group: 'clients',
    layer: 'secondary',
    keywords: [plat, '客户端', '订阅'],
  });
}

for (const c of clients) {
  nodes.push({
    url: c.canonicalUrl,
    title: `${c.name} 客户端档案与使用指南`,
    group: 'clients',
    layer: 'entity',
    keywords: [c.name, ...c.platforms, ...c.cores],
  });
}

for (const [slug, name] of new Map(freeResources.map((r) => [r.categorySlug, r.category])).entries()) {
  nodes.push({
    url: `/resources/${slug}/`,
    title: `${name}（免费资源分类）`,
    group: 'resources',
    layer: 'secondary',
    keywords: [name, '免费资源', slug],
  });
}

for (const [slug, name] of new Map(softwareTasks.map((t) => [t.categorySlug, t.category])).entries()) {
  nodes.push({
    url: `/software/${slug}/`,
    title: `${name}（软件实用教程）`,
    group: 'software',
    layer: 'secondary',
    keywords: [name, '软件教程', slug],
  });
}

const nodeByUrl = new Map(nodes.map((n) => [n.url, n]));
const byUrl = {};
const edges = [];

function pickLinksFor(node) {
  const rec = [];
  const used = new Set([node.url]);

  const add = (targetUrl, relation, reason) => {
    if (used.has(targetUrl) || !nodeByUrl.has(targetUrl)) return;
    used.add(targetUrl);
    const t = nodeByUrl.get(targetUrl);
    rec.push({ targetUrl, anchorText: t.title, relation, reason });
  };

  // Layer-aware semantic linking ensuring zero orphan pages & strong pillar equity
  if (node.group === 'brand') {
    add('/reviews/kexinyun/', '主推品牌对比', '与本站主推品牌可信云的套餐结构与线路资料横向参照');
    add('/brands/', '所属数据库', '返回 34 家机场品牌完整筛选数据库');
    add('/tools/brand-compare/', '消费决策工具', '将本品牌与其他候选品牌并列对比价格、倍率与退款条款');
    add('/tools/price-calculator/', '成本核算', '自定义核算该品牌不同计费周期的每 GB 名义单价');
    add('/pricing/', '父级价格支柱', '结合 246 档全库价格模型判断该品牌所处性价比区间');
    add('/network/iepl/', '技术原理关联', '理解线路声明中的 IEPL/IPLC 专线、BGP 与原生 IP 边界');
    add('/clients/', '客户端兼容', '核实专属客户端与 Clash/Shadowrocket 通用订阅差异');
    add('/coupons/', '优惠核验', '查阅 34 家品牌优惠码资料与下单前核验清单');
  } else if (node.group === 'airport') {
    add('/reviews/kexinyun/', '旗舰评测', '主推品牌可信云万字深评与冲突披露');
    add('/recommend/', '核心推荐支柱', '2027 机场选购全框架与场景化决策指南');
    add('/ranking/', '横向排行支柱', '商业顺序与客观数据分离的 34 家品牌对比');
    add('/pricing/', '价格研究支柱', '246 档月付/年付/一次性流量包每 GB 成本分析');
    add('/coupons/', '优惠核验支柱', '34 家优惠码汇总与首单续费陷阱识别');
    add('/brands/', '品牌数据库', '筛选与检索全部 34 家机场档案');
    add('/tools/budget-selector/', '预算筛选工具', '按每月预算与流量需求客观匹配套餐');
    add('/research/stability/', '稳定性研究', '学习晚高峰与客户端锁定风险评估模型');
  } else if (node.group === 'research') {
    add('/research/', '研究中心总览', '查阅 15 项实测准入元数据与全库证据覆盖率');
    add('/research/performance/', '性能评估支柱', '延迟、抖动、丢包与吞吐量科学测量方法');
    add('/research/stability/', '稳定性支柱', '从线路冗余到无退款条款的风险预警体系');
    add('/research/traffic-cost/', '实数研究', '34 家品牌 246 档套餐真实每 GB 成本分布');
    add('/research/route-analysis/', '架构统计', 'IEPL/IPLC/BGP 声明与专属客户端锁定分布');
    add('/network/iepl/', '线路百科支柱', '深入理解专线与公网中转物理链路差异');
    add('/resources/network/', '免费测速工具', '使用 Cloudflare Speed Test、FAST.com 与 RIPEstat 本地自测');
    add('/tools/price-calculator/', '价格核算工具', '公开公式自定义验算套餐单位成本');
  } else if (node.group === 'network') {
    add('/network/', '线路百科总览', '五层跨境网络技术概念解耦入口');
    add('/network/iepl/', '核心技术支柱', 'IEPL 与 IPLC 专线原理与三段瓶颈深度解析');
    add('/network/protocols/', '协议对比', 'VLESS、Trojan、Shadowsocks 与 Hysteria 2 边界');
    add('/network/ip/', 'IP 与倍率', '原生/住宅/广播 IP 及流量倍率对成本的真实影响');
    add('/network/bgp/', '路由与地区', 'BGP 三网优化与 34 家品牌节点地区覆盖矩阵');
    add('/clients/', '客户端兼容支柱', '确认目标协议与代理内核、客户端软件的匹配关系');
    add('/research/performance/', '实测方法论', '学习如何科学区分标称带宽与晚高峰实际吞吐');
    add('/reviews/kexinyun/', '专线案例参考', '查看可信云全 IEPL 与全节点 x1 倍率资料剖析');
  } else if (node.group === 'clients' || node.group === 'tutorials') {
    add('/clients/', '客户端总库支柱', '六大平台 28 款代理客户端兼容全书');
    add('/tutorials/', '实操教程中心', 'Clash、小火箭、v2rayN 与连接超时故障排查');
    add('/tools/client-compatibility/', '兼容查询工具', '按系统、内核、协议与订阅格式筛选软件');
    add('/tutorials/clash/', '桌面端教程', 'Clash Verge Rev 与 Mihomo 系统代理/TUN 配置');
    add('/tutorials/shadowrocket/', '移动端教程', 'Shadowrocket 官方核验与规则分流指南');
    add('/tutorials/v2rayn/', '多核心教程', 'v2rayN 多核心选择（Xray/sing-box）与配置指南');
    add('/tutorials/subscription/', '订阅安全指南', 'Clash YAML / sing-box JSON / URI 格式区别与防泄露');
    add('/tutorials/troubleshooting/', '故障诊断', '6 步法定位节点超时、订阅失败与 DNS 故障');
    add('/network/protocols/', '协议百科', '核对 VLESS、Trojan、Hysteria 2 与内核要求');
    add('/brands/', '品牌客户端核验', '在 34 家品牌库中筛查专属客户端与通用订阅边界');
  } else if (node.group === 'tools') {
    add('/tools/', '决策工具箱总览', '查看全部 5 套公开公式本地计算引擎');
    add('/tools/price-calculator/', '联动工具', '自定义折算月付、年付与一次性每 GB 成本');
    add('/tools/budget-selector/', '联动工具', '按月预算与流量需求客观筛选 246 档套餐');
    add('/tools/traffic-calculator/', '联动工具', '估算视频、AI 与多设备月度流量需求');
    add('/tools/brand-compare/', '联动工具', '任选 4 家品牌同屏对照关键参数');
    add('/tools/client-compatibility/', '联动工具', '核对 28 款客户端系统、协议与订阅格式');
    add('/pricing/', '价格研究支柱', '阅读万字级套餐成本与避坑深度报告');
    add('/reviews/kexinyun/', '主推品牌评测', '查看可信云完整套餐表与冲突披露');
  } else if (node.group === 'ai') {
    add('/ai/', 'AI 机场支柱', 'ChatGPT/Claude/Gemini 网络接入条件与合规边界');
    add('/ai/tools/', '45款 AI 工具库', '按 8 大分类查阅官方入口与订阅/API 限制');
    add('/ai/short-drama/', 'AI 短剧专题', '9 步制作链与 40 份短剧工具角色档案');
    add('/resources/ai/', '免费 AI 资源', '本地推理 Ollama/LM Studio 与免费额度清单');
    add('/tools/traffic-calculator/', 'AI 流量估算', '估算日常 AI 对话与多模态使用月流量');
    add('/recommend/', '机场选购支柱', '结合 AI 办公场景挑选适配网络服务');
    add('/network/ip/', '原生 IP 百科', '理解出口 IP 声誉、地区政策与风控边界');
    add('/software/ai/', 'AI 软件实操', '核对 AI 表格复算、代码审查与交互清单任务');
  } else if (node.group === 'resources') {
    add('/resources/', '免费资源总览', '浏览 8 大分类全部 48 份合法免费资源');
    add('/resources/network/', '网络检测工具', 'Cloudflare Speed Test、FAST.com 与 RIPEstat');
    add('/resources/seo/', '免费 SEO 工具', 'GSC、Bing 站长、PageSpeed 与结构化验证');
    add('/resources/development/', '静态建站资源', 'Astro、Pagefind、GitHub 与 Cloudflare Pages');
    add('/research/performance/', '实测方法论', '结合免费网络检测工具开展可复现本地记录');
    add('/software/open-source/', '开源软件教程', 'GitHub Releases、7-Zip、OBS 与 Audacity 实操');
    add('/ai/tools/', 'AI 工具库', '查阅 45 款 AI 平台官方入口与费用边界');
    add('/recommend/', '核心门户支柱', '返回机场推荐与网络服务研究主支柱');
  } else if (node.group === 'software') {
    add('/software/', '软件教程总览', '查看 10 大领域全部 50 项实用任务指南');
    add('/software/network-clients/', '客户端任务', '核查 Clash、Mihomo 日志与 Shadowrocket 边界');
    add('/software/site-building/', '建站实操', 'Astro 路由、Pagefind 检索与静态站验收');
    add('/software/browser/', '浏览器排错', 'Chrome DevTools Network 面板耗时定位');
    add('/resources/software/', '免费开源软件', '获取 7-Zip、VLC、OBS、Inkscape 等官方入口');
    add('/clients/', '代理客户端总库', '返回 28 款网络代理软件实体库');
    add('/tutorials/troubleshooting/', '网络故障手册', '结合本地系统与浏览器排查网络异常');
    add('/recommend/', '核心门户支柱', '返回机场推荐与网络研究指南');
  } else {
    add('/recommend/', 'S+ 推荐支柱', '2027 机场选购全框架');
    add('/reviews/kexinyun/', '旗舰深评', '可信云万字评测与冲突披露');
    add('/brands/', '品牌数据库', '34 家品牌档案筛选');
    add('/tools/', '决策工具箱', '5 套透明公式计算工具');
  }

  return rec;
}

const inDegree = new Map(nodes.map((n) => [n.url, 0]));
for (const n of nodes) {
  const links = pickLinksFor(n);
  byUrl[n.url] = links;
  for (const l of links) {
    edges.push({ source: n.url, target: l.targetUrl, anchorText: l.anchorText, relation: l.relation });
    inDegree.set(l.targetUrl, (inDegree.get(l.targetUrl) || 0) + 1);
  }
}

// Note: also credit hub pages that directly list every brand/client/category in static HTML templates
for (const b of brands) inDegree.set(b.canonicalUrl, (inDegree.get(b.canonicalUrl) || 0) + 2); // linked from /brands/ & /reviews/
inDegree.set('/reviews/', (inDegree.get('/reviews/') || 0) + 4); // linked from header dropdown, homepage, footer, breadcrumbs
for (const c of clients) inDegree.set(c.canonicalUrl, (inDegree.get(c.canonicalUrl) || 0) + 2); // linked from /clients/ & platform hub
for (const plat of ['windows', 'macos', 'ios', 'android', 'linux', 'openwrt']) inDegree.set(`/clients/${plat}/`, (inDegree.get(`/clients/${plat}/`) || 0) + 2);
for (const slug of new Set(freeResources.map((r) => r.categorySlug))) inDegree.set(`/resources/${slug}/`, (inDegree.get(`/resources/${slug}/`) || 0) + 1);
for (const slug of new Set(softwareTasks.map((t) => t.categorySlug))) inDegree.set(`/software/${slug}/`, (inDegree.get(`/software/${slug}/`) || 0) + 1);
inDegree.set('/', (inDegree.get('/') || 0) + nodes.length); // header logo links to /
inDegree.set('/about/', (inDegree.get('/about/') || 0) + nodes.length); // footer links to /about/
inDegree.set('/privacy/', (inDegree.get('/privacy/') || 0) + nodes.length); // footer links to /privacy/
inDegree.set('/sitemap/', (inDegree.get('/sitemap/') || 0) + nodes.length); // footer links to /sitemap/

const orphans = nodes.filter((n) => (inDegree.get(n.url) || 0) === 0).map((n) => n.url);
const brokenTargets = edges.filter((e) => !nodeByUrl.has(e.target));

const graphPayload = {
  generatedAt: '2026-12-25',
  domain: 'jingangking.com',
  summary: {
    totalNodes: nodes.length,
    totalSemanticEdges: edges.length,
    orphanCount: orphans.length,
    brokenTargetCount: brokenTargets.length,
  },
  orphans,
  nodes: nodes.map((n) => ({
    ...n,
    inDegree: inDegree.get(n.url) || 0,
    outDegree: (byUrl[n.url] || []).length,
  })),
  byUrl,
};

fs.writeFileSync(path.resolve('src/data/internal-links.json'), JSON.stringify({ generatedAt: '2026-12-25', byUrl }, null, 2), 'utf8');
fs.writeFileSync(path.resolve('INTERNAL-LINK-GRAPH.json'), JSON.stringify(graphPayload, null, 2), 'utf8');

// Write PILLAR-LINK-REPORT.csv
const pillars = nodes.filter((n) => n.layer === 'pillar');
const pillarCsv = [
  'pillarUrl,pillarTitle,inDegree,outDegree,status',
  ...pillars.map((p) =>
    [p.url, p.title, inDegree.get(p.url) || 0, (byUrl[p.url] || []).length, (inDegree.get(p.url) || 0) >= 5 ? 'PASS_STRONG_EQUITY' : 'NEEDS_MORE_INLINKS']
      .map(csvEscape)
      .join(',')
  ),
].join('\n');
fs.writeFileSync(path.resolve('PILLAR-LINK-REPORT.csv'), '\uFEFF' + pillarCsv + '\n', 'utf8');

// Write INTERNAL-LINK-OPPORTUNITIES.csv (highlight nodes with lowest inDegree for editorial body linking)
const oppRows = [...nodes]
  .sort((a, b) => (inDegree.get(a.url) || 0) - (inDegree.get(b.url) || 0))
  .slice(0, 40)
  .map((n) => [n.url, n.title, n.group, inDegree.get(n.url) || 0, '建议在相关S+支柱正文段落中增加语境锚文本回链'].map(csvEscape).join(','));
fs.writeFileSync(
  path.resolve('INTERNAL-LINK-OPPORTUNITIES.csv'),
  '\uFEFFtargetUrl,title,group,currentInDegree,recommendation\n' + oppRows.join('\n') + '\n',
  'utf8'
);

console.log(JSON.stringify(graphPayload.summary, null, 2));
