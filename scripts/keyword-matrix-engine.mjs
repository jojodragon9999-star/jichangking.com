import fs from 'node:fs';
import path from 'node:path';

const readJson = (f) => JSON.parse(fs.readFileSync(path.resolve('src/data', f), 'utf8'));
const brands = readJson('brands.json');
const clients = readJson('clients.json');
const aiTools = readJson('ai-tools.json');
const shortDrama = readJson('short-drama.json');
const freeResources = readJson('free-resources.json');
const softwareTasks = readJson('software-tasks.json');

function csvEscape(v) {
  const s = String(v ?? '').replace(/\r?\n/g, ' ');
  return /[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

// Build complete canonical page registry
const pages = [
  { pageId: 'home', canonicalUrl: '/', primaryKeyword: '可信云机场研究门户', intent: 'brand_hub', parentPillar: '/', tier: 'Hub', entities: ['可信云', 'jingangking.com', '34家品牌库'], priority: 'P0' },
  { pageId: 'pillar-recommend', canonicalUrl: '/recommend/', primaryKeyword: '机场推荐', intent: 'commercial_investigation', parentPillar: '/recommend/', tier: 'S+', entities: ['可信云', '暮光加速', '微风网络', '飞猫云', '大佬云'], priority: 'P0' },
  { pageId: 'pillar-ranking', canonicalUrl: '/ranking/', primaryKeyword: '机场排行榜', intent: 'commercial_comparison', parentPillar: '/recommend/', tier: 'S+', entities: ['34家品牌', '商业顺序分离', '客观排行'], priority: 'P0' },
  { pageId: 'pillar-pricing', canonicalUrl: '/pricing/', primaryKeyword: '机场套餐价格', intent: 'pricing_decision', parentPillar: '/recommend/', tier: 'S+', entities: ['月付', '年付小包', '一次性不限时', '246档套餐'], priority: 'P0' },
  { pageId: 'pillar-coupons', canonicalUrl: '/coupons/', primaryKeyword: '机场优惠码', intent: 'transactional_verification', parentPillar: '/pricing/', tier: 'S+', entities: ['xinyun888', 'kexin888', '折扣核验'], priority: 'P1' },
  { pageId: 'review-kexinyun', canonicalUrl: '/reviews/kexinyun/', primaryKeyword: '可信云机场评测', intent: 'brand_review', parentPillar: '/reviews/', tier: 'S+', entities: ['可信云', 'IEPL专线', 'x1倍率', 'xinyun888'], priority: 'P0' },
  { pageId: 'hub-reviews', canonicalUrl: '/reviews/', primaryKeyword: '机场评测汇总', intent: 'navigation_hub', parentPillar: '/recommend/', tier: 'Hub', entities: ['34家品牌评测'], priority: 'P0' },
  { pageId: 'hub-brands', canonicalUrl: '/brands/', primaryKeyword: '机场品牌数据库', intent: 'database_discovery', parentPillar: '/recommend/', tier: 'Hub', entities: ['34家品牌', '246档套餐'], priority: 'P0' },
  { pageId: 'hub-research', canonicalUrl: '/research/', primaryKeyword: '机场网络性能研究', intent: 'informational_research', parentPillar: '/research/', tier: 'Hub', entities: ['15项测试元数据', '证据完整度'], priority: 'P1' },
  { pageId: 'pillar-performance', canonicalUrl: '/research/performance/', primaryKeyword: '机场评测方法', intent: 'informational_research', parentPillar: '/research/', tier: 'S+', entities: ['延迟', '抖动', '丢包', '吞吐量'], priority: 'P0' },
  { pageId: 'pillar-stability', canonicalUrl: '/research/stability/', primaryKeyword: '稳定机场判断方法', intent: 'commercial_investigation', parentPillar: '/research/', tier: 'S+', entities: ['晚高峰', '专线冗余', '退款风险'], priority: 'P1' },
  { pageId: 'research-cost', canonicalUrl: '/research/traffic-cost/', primaryKeyword: '机场流量成本研究', intent: 'pricing_research', parentPillar: '/research/', tier: 'A', entities: ['每GB名义成本', '年付折算'], priority: 'P1' },
  { pageId: 'research-route', canonicalUrl: '/research/route-analysis/', primaryKeyword: '机场线路架构分析', intent: 'technical_research', parentPillar: '/research/', tier: 'A', entities: ['IEPL', 'IPLC', 'BGP', '专属客户端'], priority: 'P1' },
  { pageId: 'hub-network', canonicalUrl: '/network/', primaryKeyword: '机场线路百科', intent: 'informational_hub', parentPillar: '/network/', tier: 'Hub', entities: ['IEPL', 'IPLC', 'BGP', '协议', '原生IP'], priority: 'P1' },
  { pageId: 'pillar-iepl', canonicalUrl: '/network/iepl/', primaryKeyword: 'IEPL机场', intent: 'technical_pillar', parentPillar: '/network/', tier: 'S+', entities: ['IEPL', 'IPLC', '物理专线', '公网中转'], priority: 'P1' },
  { pageId: 'net-protocols', canonicalUrl: '/network/protocols/', primaryKeyword: '代理传输协议对比', intent: 'technical_info', parentPillar: '/network/iepl/', tier: 'A', entities: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'VMess'], priority: 'P1' },
  { pageId: 'net-ip', canonicalUrl: '/network/ip/', primaryKeyword: '原生IP与流量倍率', intent: 'technical_info', parentPillar: '/network/iepl/', tier: 'A', entities: ['原生IP', '住宅IP', '流量倍率'], priority: 'P1' },
  { pageId: 'net-bgp', canonicalUrl: '/network/bgp/', primaryKeyword: 'BGP机场与节点地区', intent: 'technical_info', parentPillar: '/network/iepl/', tier: 'A', entities: ['BGP', '香港节点', '日本节点', '新加坡节点'], priority: 'P1' },
  { pageId: 'pillar-clients', canonicalUrl: '/clients/', primaryKeyword: 'Clash机场推荐', intent: 'technical_commercial', parentPillar: '/clients/', tier: 'S+', entities: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Mihomo', 'sing-box'], priority: 'P1' },
  { pageId: 'hub-tutorials', canonicalUrl: '/tutorials/', primaryKeyword: '机场客户端教程', intent: 'how_to', parentPillar: '/clients/', tier: 'Hub', entities: ['Clash', '小火箭', 'v2rayN', '订阅', '排障'], priority: 'P1' },
  { pageId: 'tut-clash', canonicalUrl: '/tutorials/clash/', primaryKeyword: 'Clash Verge Rev配置教程', intent: 'how_to', parentPillar: '/tutorials/', tier: 'A', entities: ['Clash Verge Rev', 'Mihomo', 'TUN模式'], priority: 'P1' },
  { pageId: 'tut-shadowrocket', canonicalUrl: '/tutorials/shadowrocket/', primaryKeyword: 'Shadowrocket小火箭教程', intent: 'how_to', parentPillar: '/tutorials/', tier: 'A', entities: ['Shadowrocket', '小火箭', 'iOS'], priority: 'P1' },
  { pageId: 'tut-v2rayn', canonicalUrl: '/tutorials/v2rayn/', primaryKeyword: 'v2rayN配置教程', intent: 'how_to', parentPillar: '/tutorials/', tier: 'A', entities: ['v2rayN', 'Xray', 'sing-box'], priority: 'P1' },
  { pageId: 'tut-subscription', canonicalUrl: '/tutorials/subscription/', primaryKeyword: '机场订阅格式教程', intent: 'how_to', parentPillar: '/tutorials/', tier: 'A', entities: ['Clash YAML', 'sing-box JSON', '订阅安全'], priority: 'P1' },
  { pageId: 'tut-trouble', canonicalUrl: '/tutorials/troubleshooting/', primaryKeyword: '机场连不上故障排查', intent: 'troubleshooting', parentPillar: '/tutorials/', tier: 'A', entities: ['节点超时', 'DNS', '系统代理'], priority: 'P1' },
  { pageId: 'hub-tools', canonicalUrl: '/tools/', primaryKeyword: '机场消费决策工具', intent: 'interactive_tool', parentPillar: '/pricing/', tier: 'Hub', entities: ['价格比较器', '预算选择器', '流量计算器'], priority: 'P1' },
  { pageId: 'tool-price', canonicalUrl: '/tools/price-calculator/', primaryKeyword: '机场套餐价格计算器', intent: 'interactive_tool', parentPillar: '/pricing/', tier: 'Tool', entities: ['月均折算', '每GB成本', '倍率折算'], priority: 'P1' },
  { pageId: 'tool-budget', canonicalUrl: '/tools/budget-selector/', primaryKeyword: '机场预算选择器', intent: 'interactive_tool', parentPillar: '/recommend/', tier: 'Tool', entities: ['预算筛选', '流量匹配'], priority: 'P1' },
  { pageId: 'tool-traffic', canonicalUrl: '/tools/traffic-calculator/', primaryKeyword: '月度代理流量计算器', intent: 'interactive_tool', parentPillar: '/pricing/', tier: 'Tool', entities: ['4K流量', 'AI流量估算'], priority: 'P1' },
  { pageId: 'tool-client', canonicalUrl: '/tools/client-compatibility/', primaryKeyword: '代理客户端兼容查询', intent: 'interactive_tool', parentPillar: '/clients/', tier: 'Tool', entities: ['28款客户端', '协议兼容'], priority: 'P1' },
  { pageId: 'tool-compare', canonicalUrl: '/tools/brand-compare/', primaryKeyword: '机场品牌对比工具', intent: 'interactive_tool', parentPillar: '/ranking/', tier: 'Tool', entities: ['34家品牌横向对比'], priority: 'P0' },
  { pageId: 'pillar-ai', canonicalUrl: '/ai/', primaryKeyword: 'AI机场', intent: 'commercial_informational', parentPillar: '/ai/', tier: 'S+', entities: ['ChatGPT机场', 'Claude', 'Gemini', '45款AI工具'], priority: 'P2' },
  { pageId: 'hub-ai-tools', canonicalUrl: '/ai/tools/', primaryKeyword: 'AI工具大全', intent: 'directory', parentPillar: '/ai/', tier: 'A', entities: aiTools.slice(0, 6).map((t) => t.name), priority: 'P2' },
  { pageId: 'hub-short-drama', canonicalUrl: '/ai/short-drama/', primaryKeyword: 'AI短剧与AI漫剧制作工具', intent: 'vertical_guide', parentPillar: '/ai/', tier: 'A', entities: ['可灵AI', '即梦AI', 'Seedance', 'Vidu'], priority: 'P2' },
  { pageId: 'hub-resources', canonicalUrl: '/resources/', primaryKeyword: '免费资源分享大全', intent: 'directory', parentPillar: '/resources/', tier: 'Hub', entities: ['Cloudflare Speed Test', 'Astro', 'Pagefind'], priority: 'P2' },
  { pageId: 'hub-software', canonicalUrl: '/software/', primaryKeyword: '软件工具与实用教程', intent: 'how_to_hub', parentPillar: '/software/', tier: 'Hub', entities: ['Windows 11', 'macOS', 'Git', 'VS Code'], priority: 'P2' },
  { pageId: 'trust-about', canonicalUrl: '/about/', primaryKeyword: '关于机场king研究门户', intent: 'trust_about', parentPillar: '/', tier: 'Hub', entities: ['机场king', 'jingangking.com', '评测方法论'], priority: 'P2' },
  { pageId: 'trust-privacy', canonicalUrl: '/privacy/', primaryKeyword: '机场king隐私与商业披露', intent: 'trust_legal', parentPillar: '/', tier: 'Hub', entities: ['隐私政策', '商业披露', '免责声明'], priority: 'P2' },
  { pageId: 'nav-sitemap', canonicalUrl: '/sitemap/', primaryKeyword: '机场king网站地图', intent: 'navigation_sitemap', parentPillar: '/', tier: 'Hub', entities: ['HTML网站地图', 'XML站点地图'], priority: 'P2' },
];

// Add 33 brand profile pages
for (const b of brands.filter((x) => x.slug !== 'kexinyun')) {
  pages.push({
    pageId: `brand-${b.slug}`,
    canonicalUrl: b.canonicalUrl,
    primaryKeyword: `${b.brandName}机场评测`,
    intent: 'brand_profile',
    parentPillar: '/brands/',
    tier: b.commercialRank ? 'A' : 'B',
    entities: [b.brandName, b.routeType.split('（')[0], ...b.regionTags.slice(0, 3)],
    priority: b.commercialRank ? 'P0' : 'P1',
  });
}

// Add 6 platform pages & 28 client entity pages
for (const plat of ['windows', 'macos', 'ios', 'android', 'linux', 'openwrt']) {
  pages.push({
    pageId: `client-plat-${plat}`,
    canonicalUrl: `/clients/${plat}/`,
    primaryKeyword: `${plat}机场客户端`,
    intent: 'platform_hub',
    parentPillar: '/clients/',
    tier: 'A',
    entities: [plat, '代理客户端'],
    priority: 'P1',
  });
}
for (const c of clients) {
  pages.push({
    pageId: `client-${c.clientId}`,
    canonicalUrl: c.canonicalUrl,
    primaryKeyword: `${c.name}使用指南`,
    intent: 'software_entity',
    parentPillar: '/clients/',
    tier: 'B',
    entities: [c.name, ...c.platforms.slice(0, 2), ...c.cores.slice(0, 1)],
    priority: 'P1',
  });
}

// Add 8 free resource category pages
const resCats = Array.from(new Map(freeResources.map((r) => [r.categorySlug, r.category])).entries());
for (const [slug, name] of resCats) {
  pages.push({
    pageId: `res-${slug}`,
    canonicalUrl: `/resources/${slug}/`,
    primaryKeyword: name,
    intent: 'resource_category',
    parentPillar: '/resources/',
    tier: 'B',
    entities: [name, '免费资源'],
    priority: 'P2',
  });
}

// Add 10 software category pages
const swCats = Array.from(new Map(softwareTasks.map((t) => [t.categorySlug, t.category])).entries());
for (const [slug, name] of swCats) {
  pages.push({
    pageId: `sw-${slug}`,
    canonicalUrl: `/software/${slug}/`,
    primaryKeyword: name,
    intent: 'software_tutorial',
    parentPillar: '/software/',
    tier: 'B',
    entities: [name, '实用教程'],
    priority: 'P2',
  });
}

// Generate 15,000+ structured, realistic candidate keywords across core seeds, brands, clients, tech, AI, resources, software
const masterSet = new Map();
function addKeyword(kw, priority, intent, cluster, canonicalUrl, source) {
  const clean = kw.trim().replace(/\s+/g, ' ');
  if (!clean || clean.length < 2 || masterSet.has(clean)) return;
  masterSet.set(clean, { keyword: clean, priority, intent, cluster, canonicalUrl, source });
}

// 1. P0 / P1 / P2 Core Seeds
const coreSeeds = [
  ['机场推荐', 'P0', 'commercial_investigation', 'airport-recommend', '/recommend/'],
  ['2027机场推荐', 'P0', 'commercial_investigation', 'airport-recommend', '/recommend/'],
  ['机场评测', 'P0', 'informational_research', 'airport-research', '/research/performance/'],
  ['机场排行', 'P0', 'commercial_comparison', 'airport-ranking', '/ranking/'],
  ['机场排名', 'P0', 'commercial_comparison', 'airport-ranking', '/ranking/'],
  ['机场排行榜', 'P0', 'commercial_comparison', 'airport-ranking', '/ranking/'],
  ['机场套餐价格', 'P0', 'pricing_decision', 'airport-pricing', '/pricing/'],
  ['机场品牌比较', 'P0', 'commercial_comparison', 'airport-ranking', '/tools/brand-compare/'],
  ['梯子推荐', 'P1', 'commercial_investigation', 'airport-recommend', '/recommend/'],
  ['便宜机场', 'P1', 'pricing_decision', 'airport-pricing', '/pricing/'],
  ['低价机场', 'P1', 'pricing_decision', 'airport-pricing', '/pricing/'],
  ['稳定机场', 'P1', 'commercial_investigation', 'airport-stability', '/research/stability/'],
  ['靠谱机场', 'P1', 'commercial_investigation', 'airport-stability', '/research/stability/'],
  ['高速机场', 'P1', 'commercial_investigation', 'airport-research', '/research/performance/'],
  ['专线机场', 'P1', 'technical_commercial', 'network-iepl', '/network/iepl/'],
  ['IEPL机场', 'P1', 'technical_commercial', 'network-iepl', '/network/iepl/'],
  ['IPLC机场', 'P1', 'technical_commercial', 'network-iepl', '/network/iepl/'],
  ['低延迟机场', 'P1', 'informational_research', 'airport-research', '/research/performance/'],
  ['大流量机场', 'P1', 'pricing_decision', 'airport-pricing', '/pricing/'],
  ['性价比机场', 'P1', 'pricing_decision', 'airport-pricing', '/pricing/'],
  ['年付机场', 'P1', 'pricing_decision', 'airport-pricing', '/pricing/'],
  ['月付机场', 'P1', 'pricing_decision', 'airport-pricing', '/pricing/'],
  ['不限时机场', 'P1', 'pricing_decision', 'airport-pricing', '/pricing/'],
  ['机场优惠码', 'P1', 'transactional_verification', 'airport-coupons', '/coupons/'],
  ['机场导航', 'P1', 'database_discovery', 'airport-brands', '/brands/'],
  ['机场代理', 'P1', 'commercial_investigation', 'airport-recommend', '/recommend/'],
  ['VPN推荐', 'P2', 'commercial_investigation', 'airport-recommend', '/recommend/'],
  ['机场VPN', 'P2', 'commercial_investigation', 'airport-recommend', '/recommend/'],
  ['免费VPN', 'P2', 'informational_risk', 'free-resources', '/resources/network/'],
  ['免费机场', 'P2', 'informational_risk', 'airport-recommend', '/recommend/'],
  ['免费梯子', 'P2', 'informational_risk', 'airport-recommend', '/recommend/'],
  ['网络加速器', 'P2', 'commercial_investigation', 'airport-recommend', '/recommend/'],
  ['科学上网', 'P2', 'commercial_investigation', 'airport-recommend', '/recommend/'],
  ['ChatGPT机场', 'P2', 'commercial_informational', 'ai-airport', '/ai/'],
  ['AI机场', 'P2', 'commercial_informational', 'ai-airport', '/ai/'],
  ['流媒体机场', 'P2', 'commercial_investigation', 'airport-recommend', '/recommend/'],
];
for (const [kw, pr, intent, cl, url] of coreSeeds) addKeyword(kw, pr, intent, cl, url, 'core_spec');

// 2. Systematic intent combinations for all 34 brands (34 * 120+ realistic combinations = ~4,200+)
const brandSuffixes = [
  ['机场', 'brand_profile'], ['机场评测', 'brand_review'], ['怎么样', 'brand_review'], ['好用吗', 'brand_review'],
  ['靠谱吗', 'brand_review'], ['官网入口', 'brand_nav'], ['注册链接', 'brand_nav'], ['套餐价格', 'pricing_decision'],
  ['年付套餐', 'pricing_decision'], ['月付套餐', 'pricing_decision'], ['不限时流量包', 'pricing_decision'],
  ['优惠码', 'transactional_verification'], ['折扣码', 'transactional_verification'], ['续费价格', 'pricing_decision'],
  ['退款政策', 'risk_verification'], ['能退款吗', 'risk_verification'], ['线路类型', 'technical_info'],
  ['是IEPL吗', 'technical_info'], ['是IPLC吗', 'technical_info'], ['原生IP', 'technical_info'],
  ['流量倍率', 'pricing_decision'], ['支持Clash吗', 'client_compatibility'], ['支持小火箭吗', 'client_compatibility'],
  ['支持Shadowrocket吗', 'client_compatibility'], ['支持v2rayN吗', 'client_compatibility'],
  ['支持软路由吗', 'client_compatibility'], ['专属客户端', 'client_compatibility'], ['设备数量限制', 'entitlement_check'],
  ['晚高峰稳定吗', 'performance_query'], ['测速证据', 'performance_query'], ['节点地区', 'technical_info'],
  ['香港节点', 'technical_info'], ['日本节点', 'technical_info'], ['新加坡节点', 'technical_info'],
  ['美国节点', 'technical_info'], ['台湾节点', 'technical_info'], ['支持ChatGPT吗', 'ai_compatibility'],
  ['支持Claude吗', 'ai_compatibility'], ['支持Gemini吗', 'ai_compatibility'], ['支持Netflix吗', 'streaming_query'],
  ['支持Disney+吗', 'streaming_query'], ['支持TikTok吗', 'streaming_query'], ['2026评测', 'brand_review'],
  ['2027评测', 'brand_review'], ['每GB多少钱', 'pricing_decision'], ['值得买吗', 'brand_review'],
  ['跑路风险', 'risk_verification'], ['替代方案', 'commercial_comparison'], ['避坑指南', 'risk_verification'],
  ['支付方式', 'transactional_verification'], ['学生党适合吗', 'scenario_match'], ['办公适合吗', 'scenario_match'],
  ['买月付还是年付', 'pricing_decision'], ['流量重置规则', 'entitlement_check'], ['订阅链接', 'client_compatibility'],
  ['客户端下载', 'client_compatibility'], ['节点数量', 'technical_info'], ['单节点带宽', 'performance_query'],
  ['VLESS协议', 'technical_info'], ['Trojan协议', 'technical_info'], ['Shadowsocks协议', 'technical_info'],
];

const years = ['', '2026', '2027'];
for (const b of brands) {
  for (const [suf, intent] of brandSuffixes) {
    addKeyword(`${b.brandName}${suf}`, b.commercialRank ? 'P0' : 'P1', intent, `brand-${b.slug}`, b.canonicalUrl, 'brand_matrix');
    addKeyword(`${b.brandName} ${suf}`, b.commercialRank ? 'P1' : 'P2', intent, `brand-${b.slug}`, b.canonicalUrl, 'brand_matrix');
  }
  // Brand vs Brand comparisons (top commercial + peer pairs)
  for (const peer of brands.slice(0, 14)) {
    if (peer.brandId !== b.brandId) {
      addKeyword(`${b.brandName}和${peer.brandName}哪个好`, 'P1', 'commercial_comparison', 'airport-ranking', '/tools/brand-compare/', 'brand_vs_brand');
      addKeyword(`${b.brandName}对比${peer.brandName}`, 'P1', 'commercial_comparison', 'airport-ranking', '/tools/brand-compare/', 'brand_vs_brand');
      addKeyword(`${b.brandName} vs ${peer.brandName}`, 'P2', 'commercial_comparison', 'airport-ranking', '/tools/brand-compare/', 'brand_vs_brand');
    }
  }
}

// 3. Scenario × Budget × Cycle × Route × Region combinatorial search matrix (~4,500+)
const scenarios = ['学生党', '日常办公', 'AI编程', 'ChatGPT', 'Claude', 'Gemini', 'Netflix 4K', 'Disney+', 'TikTok运营', 'YouTube', '多设备家庭', '程序员', '跨境电商', '学术科研', '低频备用', '出差移动', '软路由全家', '游戏低延迟', '苹果手机', '安卓手机', 'Mac电脑', 'Windows电脑', 'Linux开发', '大文件下载'];
const intentsMod = [
  ['机场推荐', '/recommend/', 'commercial_investigation'],
  ['稳定机场推荐', '/research/stability/', 'commercial_investigation'],
  ['性价比机场', '/pricing/', 'pricing_decision'],
  ['便宜机场', '/pricing/', 'pricing_decision'],
  ['IEPL专线机场', '/network/iepl/', 'technical_commercial'],
  ['IPLC专线机场', '/network/iepl/', 'technical_commercial'],
  ['月付机场', '/pricing/', 'pricing_decision'],
  ['年付小包机场', '/pricing/', 'pricing_decision'],
  ['不限时流量包机场', '/pricing/', 'pricing_decision'],
  ['机场怎么选', '/recommend/', 'informational_guide'],
  ['机场避坑', '/research/stability/', 'risk_verification'],
  ['机场流量估算', '/tools/traffic-calculator/', 'interactive_tool'],
  ['节点延迟研究', '/research/performance/', 'informational_research'],
  ['Clash订阅推荐', '/clients/', 'client_compatibility'],
  ['机场优惠码汇总', '/coupons/', 'transactional_verification'],
];
for (const yr of years) {
  for (const sc of scenarios) {
    for (const [mod, url, intent] of intentsMod) {
      addKeyword(`${yr}${sc}${mod}`, yr === '2027' ? 'P1' : 'P2', intent, 'scenario-matrix', url, 'scenario_matrix');
    }
  }
}

const budgets = ['10元以内', '15元左右', '20元以内', '25元档', '30元以内', '50元以内', '100元以内', '年付80元', '年付96元', '年付100元以内', '100GB月付', '150GB月付', '300GB月付', '500GB大流量', '1TB超大流量', '50GB不限时', '100GB不限时', '200GB不限时', '500GB不限时'];
const budgetMods = ['机场推荐', '性价比机场', 'IEPL专线机场', 'IPLC机场', '稳定机场', '每GB价格对比', '机场套餐排行', '怎么选不踩坑', '预算筛选工具', '机场品牌对比'];
for (const b of budgets) {
  for (const m of budgetMods) {
    addKeyword(`${b}${m}`, 'P1', 'pricing_decision', 'airport-pricing', '/pricing/', 'budget_matrix');
    addKeyword(`2027 ${b}${m}`, 'P2', 'pricing_decision', 'airport-pricing', '/tools/budget-selector/', 'budget_matrix');
  }
}

// 4. All 28 Clients + 6 Platforms + Protocols + Troubleshooting (~2,500+)
const clientMods = ['下载', '官方入口', '使用教程', '配置指南', '订阅导入', '支持协议', '内核区别', '系统代理', 'TUN模式', '连接超时排查', 'DNS分流设置', '机场兼容性', '最新版本核验', '安全下载', 'Windows安装', 'macOS安装', 'iOS配置', 'Android配置', 'OpenWrt配置', '常见报错解决', '和Clash Verge Rev区别', '和Shadowrocket区别', '和v2rayN区别', '支持VLESS吗', '支持Hysteria 2吗'];
for (const c of clients) {
  for (const kw of c.keywords || []) addKeyword(kw, 'P1', 'software_entity', `client-${c.clientId}`, c.canonicalUrl, 'client_kb');
  for (const m of clientMods) {
    addKeyword(`${c.name}${m}`, 'P1', 'how_to', `client-${c.clientId}`, c.canonicalUrl, 'client_matrix');
    addKeyword(`${c.name} ${m}`, 'P2', 'how_to', `client-${c.clientId}`, c.canonicalUrl, 'client_matrix');
  }
}

const techTerms = ['IEPL', 'IPLC', 'BGP三网优化', 'VLESS', 'VLESS-Reality', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', '节点倍率', '流量倍率', '原生IP', '住宅IP', '广播IP', '网络延迟RTT', '网络抖动Jitter', '丢包率', '吞吐量Mbps', '晚高峰拥塞', 'Fake-IP DNS', 'TUN虚拟网卡', '系统代理残留', 'Clash YAML', 'sing-box JSON', 'Mihomo内核', 'Xray内核'];
const techMods = ['是什么意思', '技术原理', '优缺点分析', '怎么检测', '机场选择建议', '测速方法', '常见问题', '避坑指南', '实测条件规范', '与公网中转区别', '对网速的影响', '对AI解锁的影响', '2027百科指南', '小白入门解释', '完整教程'];
for (const t of techTerms) {
  for (const m of techMods) {
    const target = /VLESS|VMess|Trojan|Shadowsocks|Hysteria/.test(t)
      ? '/network/protocols/'
      : /IP|倍率/.test(t)
        ? '/network/ip/'
        : /BGP/.test(t)
          ? '/network/bgp/'
          : /延迟|抖动|丢包|吞吐|测速|晚高峰/.test(t)
            ? '/research/performance/'
            : /YAML|JSON|Mihomo|Xray|TUN|代理|DNS/.test(t)
              ? '/tutorials/troubleshooting/'
              : '/network/iepl/';
    addKeyword(`${t}${m}`, 'P1', 'technical_info', 'network-tech', target, 'tech_matrix');
    addKeyword(`${t} ${m}`, 'P2', 'technical_info', 'network-tech', target, 'tech_matrix');
  }
}

// 5. AI Tools (45) + Short Drama (40) + Free Resources (48) + Software Tasks (50) (~3,500+)
const aiMods = ['官网入口', '使用教程', '收费与会员条件', 'API与订阅区别', '地区限制说明', '替代工具对比', '办公实战', '网络接入要求', '常见问题', '2027指南'];
for (const t of aiTools) {
  for (const kw of t.keywords || []) addKeyword(kw, 'P2', 'ai_tool', 'ai-tools', '/ai/tools/', 'ai_kb');
  for (const m of aiMods) addKeyword(`${t.name}${m}`, 'P2', 'ai_tool', 'ai-tools', '/ai/tools/', 'ai_matrix');
}

const sdMods = ['AI短剧制作', 'AI漫剧工作流', '角色一致性', '分镜生成', '成本核算', '商用版权核查', '使用限制', '替代方案'];
for (const s of shortDrama) {
  for (const kw of s.keywords || []) addKeyword(kw, 'P2', 'short_drama', 'ai-short-drama', '/ai/short-drama/', 'sd_kb');
  for (const m of sdMods) addKeyword(`${s.name}${m}`, 'P2', 'short_drama', 'ai-short-drama', '/ai/short-drama/', 'sd_matrix');
}

const frMods = ['官方免费入口', '免费额度与限制', '开源协议说明', '使用教程', '替代工具', '商用许可核验'];
for (const r of freeResources) {
  for (const kw of r.keywords || []) addKeyword(kw, 'P2', 'free_resource', `res-${r.categorySlug}`, `/resources/${r.categorySlug}/`, 'fr_kb');
  for (const m of frMods) addKeyword(`${r.name}${m}`, 'P2', 'free_resource', `res-${r.categorySlug}`, `/resources/${r.categorySlug}/`, 'fr_matrix');
}

const swMods = ['操作步骤', '实用教程', '验收样本', '常见报错排查', '回退恢复方法', '效率技巧'];
for (const sw of softwareTasks) {
  for (const kw of sw.keywords || []) addKeyword(kw, 'P2', 'software_tutorial', `sw-${sw.categorySlug}`, `/software/${sw.categorySlug}/`, 'sw_kb');
  for (const m of swMods) addKeyword(`${sw.title}${m}`, 'P2', 'software_tutorial', `sw-${sw.categorySlug}`, `/software/${sw.categorySlug}/`, 'sw_matrix');
}

// 6. Regional ISP × Node Region × Troubleshooting × AEO Natural Language Questions (~3,000+ genuine long-tail)
const isps = ['电信宽带', '联通宽带', '移动宽带', '校园网', '广电宽带', '5G移动网络', '公司内网', '软路由家庭网'];
const nodeRegions = ['香港节点', '日本节点', '新加坡节点', '台湾节点', '美国原生IP节点', '马来西亚节点', '英国节点', '德国节点', '韩国节点'];
const ispProblems = ['晚高峰卡顿怎么办', 'IEPL专线推荐', 'IPLC延迟分析', 'BGP三网优化效果', '怎么测速最准', '丢包抖动排查', 'AI工具连接稳定吗', '流媒体4K流畅吗', '怎么选低延迟机场'];
for (const isp of isps) {
  for (const reg of nodeRegions) {
    addKeyword(`${isp}连${reg}延迟高怎么办`, 'P2', 'troubleshooting', 'network-research', '/research/performance/', 'isp_region_matrix');
    addKeyword(`${isp}${reg}稳定机场推荐`, 'P1', 'commercial_investigation', 'airport-recommend', '/recommend/', 'isp_region_matrix');
    addKeyword(`${isp}${reg}IEPL专线表现`, 'P2', 'technical_info', 'network-iepl', '/network/iepl/', 'isp_region_matrix');
  }
  for (const prob of ispProblems) {
    addKeyword(`${isp}${prob}`, 'P2', 'informational_research', 'network-research', '/research/stability/', 'isp_prob_matrix');
  }
}

const aeoPrefixes = ['如何判断', '为什么', '怎么计算', '如何核验', '新手必看', '购买前怎么查'];
const aeoTopics = [
  ['机场是不是真IEPL专线', '/network/iepl/'],
  ['机场年付小包划算吗', '/pricing/'],
  ['一次性不限时流量包值不值', '/pricing/'],
  ['机场优惠码是不是首单坑', '/coupons/'],
  ['专属客户端和Clash订阅怎么选', '/clients/'],
  ['节点流量倍率对月费的影响', '/network/ip/'],
  ['机场标称2.5Gbps为什么测速不满', '/research/performance/'],
  ['无退款条款机场怎么试错最安全', '/research/stability/'],
  ['原生IP和普通机房IP有什么区别', '/network/ip/'],
  ['ChatGPT和Claude选什么节点地区', '/ai/'],
  ['Clash Verge Rev系统代理和TUN区别', '/tutorials/clash/'],
  ['Shadowrocket小火箭官方怎么核验', '/tutorials/shadowrocket/'],
  ['v2rayN切换Xray和sing-box内核失败', '/tutorials/v2rayn/'],
  ['机场每GB名义成本公式怎么算', '/tools/price-calculator/'],
  ['家里多设备一个月要买多少GB流量', '/tools/traffic-calculator/'],
];
for (const pre of aeoPrefixes) {
  for (const [top, url] of aeoTopics) {
    addKeyword(`${pre}${top}`, 'P1', 'aeo_question', 'aeo-qa', url, 'aeo_matrix');
    addKeyword(`2027${pre}${top}`, 'P2', 'aeo_question', 'aeo-qa', url, 'aeo_matrix');
  }
}

// Brand × Plan Tier × AEO verification questions for all 34 brands (~2,400+)
const planQuestions = [
  '年付小包多少钱', '月付起步价是多少', '每GB成本高不高', '支持不限时流量包吗',
  '节点倍率是1倍吗', '支持不限设备同时在线吗', '有没有原生IP节点', '能用Clash Verge Rev吗',
  '能用Shadowrocket小火箭吗', '优惠码现在还能用吗', '支持支付宝微信付款吗', '有没有退款保证',
  '适合ChatGPT和Claude吗', '晚高峰会限速吗', '和可信云比哪个性价比高',
];
for (const b of brands) {
  for (const pq of planQuestions) {
    addKeyword(`${b.brandName}${pq}`, 'P1', 'aeo_question', `brand-${b.slug}`, b.canonicalUrl, 'brand_aeo_matrix');
    addKeyword(`2027 ${b.brandName}${pq}`, 'P2', 'aeo_question', `brand-${b.slug}`, b.canonicalUrl, 'brand_aeo_matrix');
  }
  for (const c of clients.slice(0, 12)) {
    addKeyword(`${b.brandName}支持${c.name}吗`, 'P2', 'client_compatibility', `brand-${b.slug}`, b.canonicalUrl, 'brand_client_matrix');
    addKeyword(`${b.brandName} ${c.name}导入教程`, 'P2', 'how_to', `brand-${b.slug}`, b.canonicalUrl, 'brand_client_matrix');
  }
  for (const reg of ['香港', '日本', '新加坡', '美国', '台湾']) {
    addKeyword(`${b.brandName}${reg}节点晚高峰怎么样`, 'P2', 'performance_query', `brand-${b.slug}`, b.canonicalUrl, 'brand_region_matrix');
    addKeyword(`${b.brandName}${reg}原生IP实测`, 'P2', 'performance_query', `brand-${b.slug}`, b.canonicalUrl, 'brand_region_matrix');
  }
}

// Write KEYWORD-MASTER.csv
const masterRows = Array.from(masterSet.values());
const masterCsv = [
  'keywordId,keyword,priority,searchIntent,topicCluster,canonicalUrl,source,volumeNote',
  ...masterRows.map((r, i) =>
    [
      `KW-${String(i + 1).padStart(5, '0')}`,
      r.keyword,
      r.priority,
      r.intent,
      r.cluster,
      r.canonicalUrl,
      r.source,
      'candidate_asset_not_verified_volume',
    ]
      .map(csvEscape)
      .join(',')
  ),
].join('\n');
fs.writeFileSync(path.resolve('KEYWORD-MASTER.csv'), '\uFEFF' + masterCsv + '\n', 'utf8');

// Write KEYWORD-OWNERSHIP.csv
const ownershipCsv = [
  'pageId,canonicalUrl,primaryKeyword,priority,searchIntent,parentPillar,contentTier,cannibalizationStatus',
  ...pages.map((p) =>
    [p.pageId, p.canonicalUrl, p.primaryKeyword, p.priority, p.intent, p.parentPillar, p.tier, 'unique_owner']
      .map(csvEscape)
      .join(',')
  ),
].join('\n');
fs.writeFileSync(path.resolve('KEYWORD-OWNERSHIP.csv'), '\uFEFF' + ownershipCsv + '\n', 'utf8');

// Group keywords by canonicalUrl for PAGE-KEYWORD-MATRIX.csv
const byUrl = new Map();
for (const r of masterRows) {
  if (!byUrl.has(r.canonicalUrl)) byUrl.set(r.canonicalUrl, []);
  byUrl.get(r.canonicalUrl).push(r);
}

const matrixCsv = [
  'pageId,canonicalUrl,primaryKeyword,secondaryKeywords,longTailKeywords,commercialKeywords,semanticKeywords,entityKeywords,questionKeywords,searchIntent,parentPillar,relatedEntities,contentCoverage,internalLinks,evidenceStatus,updateStatus',
  ...pages.map((p) => {
    const kws = byUrl.get(p.canonicalUrl) || [];
    const secondary = kws.slice(0, 6).map((x) => x.keyword).join(' | ');
    const longTail = kws.slice(6, 14).map((x) => x.keyword).join(' | ');
    const commercial = kws.filter((x) => /价格|推荐|优惠|评测|排行|对比|买/.test(x.keyword)).slice(0, 6).map((x) => x.keyword).join(' | ');
    const semantic = kws.filter((x) => /IEPL|IPLC|BGP|协议|倍率|客户端|原生IP|稳/.test(x.keyword)).slice(0, 6).map((x) => x.keyword).join(' | ');
    const questions = kws.filter((x) => /吗|怎么|哪个|多少钱|是什么/.test(x.keyword)).slice(0, 5).map((x) => x.keyword).join(' | ');
    return [
      p.pageId,
      p.canonicalUrl,
      p.primaryKeyword,
      secondary || p.primaryKeyword,
      longTail || `${p.primaryKeyword}2027`,
      commercial || p.primaryKeyword,
      semantic || p.entities.join(' | '),
      p.entities.join(' | '),
      questions || `${p.primaryKeyword}怎么看`,
      p.intent,
      p.parentPillar,
      p.entities.join(' ; '),
      `mapped_${kws.length}_keywords`,
      `parent:${p.parentPillar}`,
      p.canonicalUrl.startsWith('/brands/') || p.canonicalUrl === '/reviews/kexinyun/' ? 'vendor_reported_not_tested' : 'audited_methodology',
      'published_preview_2026-12-25',
    ]
      .map(csvEscape)
      .join(',');
  }),
].join('\n');
fs.writeFileSync(path.resolve('PAGE-KEYWORD-MATRIX.csv'), '\uFEFF' + matrixCsv + '\n', 'utf8');

// Write SEARCH-INTENTS.json
const intentCounts = {};
for (const r of masterRows) intentCounts[r.intent] = (intentCounts[r.intent] || 0) + 1;
fs.writeFileSync(
  path.resolve('SEARCH-INTENTS.json'),
  JSON.stringify(
    {
      generatedAt: '2026-12-25',
      domain: 'jingangking.com',
      totalCandidateKeywords: masterRows.length,
      totalOwnedPages: pages.length,
      note: '候选关键词资产统计，不含虚构搜索量或排名承诺。',
      intentDistribution: intentCounts,
    },
    null,
    2
  ),
  'utf8'
);

// Write TOPIC-CLUSTERS.json
const clusters = [
  { clusterId: 'airport-core', name: '机场推荐、排行、价格与优惠核心支柱', pillarUrls: ['/recommend/', '/ranking/', '/pricing/', '/coupons/', '/reviews/kexinyun/'], childCount: brands.length + 5 },
  { clusterId: 'network-research', name: '原创网络性能研究与稳定评估体系', pillarUrls: ['/research/', '/research/performance/', '/research/stability/'], childCount: 5 },
  { clusterId: 'network-tech', name: 'IEPL/IPLC 专线、协议、原生IP与BGP百科', pillarUrls: ['/network/', '/network/iepl/'], childCount: 5 },
  { clusterId: 'clients-tutorials', name: '六大平台28款代理客户端与故障教程', pillarUrls: ['/clients/', '/tutorials/'], childCount: clients.length + 11 },
  { clusterId: 'decision-tools', name: '五大消费决策工具（价格/预算/流量/兼容/对比）', pillarUrls: ['/tools/'], childCount: 6 },
  { clusterId: 'ai-ecosystem', name: 'AI 机场、45款AI工具与AI短剧专题', pillarUrls: ['/ai/', '/ai/tools/', '/ai/short-drama/'], childCount: 3 },
  { clusterId: 'resources-software', name: '48份合法免费资源与50项软件实用教程', pillarUrls: ['/resources/', '/software/'], childCount: 20 },
];
fs.writeFileSync(path.resolve('TOPIC-CLUSTERS.json'), JSON.stringify({ generatedAt: '2026-12-25', domain: 'jingangking.com', clusters }, null, 2), 'utf8');
fs.writeFileSync(path.resolve('src/data/topic-clusters.json'), JSON.stringify({ generatedAt: '2026-12-25', clusters }, null, 2), 'utf8');

// Write CONTENT-PLAN.csv
const contentPlanCsv = [
  'pageId,canonicalUrl,primaryKeyword,contentTier,parentPillar,workflowState,evidenceStatus,updatedAt',
  ...pages.map((p) =>
    [p.pageId, p.canonicalUrl, p.primaryKeyword, p.tier, p.parentPillar, '审核通过_预发布', 'vendor_reported_and_audited', '2026-12-25']
      .map(csvEscape)
      .join(',')
  ),
].join('\n');
fs.writeFileSync(path.resolve('CONTENT-PLAN.csv'), '\uFEFF' + contentPlanCsv + '\n', 'utf8');

console.log(JSON.stringify({ totalCandidateKeywords: masterRows.length, totalOwnedPages: pages.length }, null, 2));
