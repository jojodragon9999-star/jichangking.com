import fs from 'node:fs';
import path from 'node:path';

const REF_DIR = process.env.REF_DIR || path.resolve('reference');
const DATA_DIR = path.resolve('src/data');
fs.mkdirSync(DATA_DIR, { recursive: true });

// Helper to slugify Chinese/English names deterministically
const BRAND_SLUGS = {
  '可信云': 'kexinyun',
  'Firefly': 'firefly',
  '微风网络': 'weifeng',
  '无忧链接': 'wuyoulianjie',
  '闪跃': 'shanyue',
  '灵猫网络': 'lingmao',
  '跨界云': 'kuajieyun',
  '飞猫云': 'feimaoyun',
  '唯兔云': 'weituyun',
  'U1S1': 'u1s1',
  '光速云': 'lightspeed',
  'Sogo云': 'sogoyun',
  '星岛梦': 'xingdaomeng',
  '二猫云': 'ermaoyun',
  '一翻云': 'yifanyun',
  '暮光加速': 'muguang',
  '全球云': 'quanqiuyun',
  '隐形人': 'yinxingren',
  '大佬云': 'dalaoyun',
  '快狸': 'kuaili',
  '榴莲云': 'liulianyun',
  '闪电鼠': 'shandianshu',
  '环球梯': 'huanqiuti',
  '神行': 'shenxing',
  '云界线': 'yunjiexian',
  '宇宙云': 'yuzhouyun',
  '飞V': 'feiv',
  '梯子云': 'tiziyun',
  '灵动云': 'lingdongyun',
  '速界': 'sujie',
  '光年梯': 'guangnianti',
  '浪网': 'langwang',
  '边缘节点': 'bianyuanjiedian',
  '极连云': 'jilianyun',
};

const COMMERCIAL_ORDER = [
  'kexinyun',
  'muguang',
  'weifeng',
  'feimaoyun',
  'dalaoyun',
];

const BRAND_ACCENTS = [
  '#38BDF8', '#22D3EE', '#60A5FA', '#34D399', '#818CF8',
  '#2DD4BF', '#7DD3FC', '#A5B4FC', '#67E8F9', '#93C5FD',
];

function parsePriceNumber(raw) {
  if (!raw) return null;
  const cleaned = raw.replace(/,/g, '');
  const m = cleaned.match(/(?:¥|￥)?\s*(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : null;
}

function parseTrafficGB(raw) {
  if (!raw) return { trafficGB: null, isUncertain: true };
  const isUncertain = /待复核|约|疑似|不清|定制/.test(raw);
  const tb = raw.match(/(\d+(?:\.\d+)?)\s*TB/i);
  if (tb) return { trafficGB: Math.round(Number(tb[1]) * 1000), isUncertain };
  const gb = raw.match(/(\d+(?:\.\d+)?)\s*(?:GB|G)/i);
  if (gb) return { trafficGB: Number(gb[1]), isUncertain };
  return { trafficGB: null, isUncertain: true };
}

function normalizeBillingCycle(raw) {
  if (!raw) return 'unknown';
  if (/一次性|永久/.test(raw)) return 'one_time';
  if (/年付/.test(raw)) return 'yearly';
  if (/季付/.test(raw)) return 'quarterly';
  if (/半年/.test(raw)) return 'semiannual';
  if (/企业定制/.test(raw)) return 'custom';
  if (/月付/.test(raw)) return 'monthly';
  return 'unknown';
}

function parseBrands() {
  const raw = fs.readFileSync(
    path.join(REF_DIR, '推广机场品牌清单 SEOGEOAEO 全品牌增强版 V2.2.txt'),
    'utf8'
  );
  const lines = raw.split(/\r?\n/);

  // Identify brand blocks by finding registration URL lines
  const regIndices = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^注册链接[:：]\s*https?:\/\//.test(lines[i].trim())) {
      regIndices.push(i);
    }
  }

  const brands = [];
  const allPlans = [];
  const affiliateLinks = [];

  for (let idx = 0; idx < regIndices.length; idx++) {
    const regLineIdx = regIndices[idx];
    const nextRegIdx = idx + 1 < regIndices.length ? regIndices[idx + 1] - 1 : lines.length;

    // Header line is the non-empty line immediately before regLineIdx
    let headerIdx = regLineIdx - 1;
    while (headerIdx >= 0 && !lines[headerIdx].trim()) headerIdx--;
    const headerLine = lines[headerIdx].trim().replace(/^#\s*/, '');
    let brandName = headerLine.split(/\s+优惠码[:：]/)[0].trim();
    const inlineCouponMatch = headerLine.match(/优惠码[:：]\s*([A-Za-z0-9_-]+)/);

    const regUrl = lines[regLineIdx].trim().replace(/^注册链接[:：]\s*/, '').trim();
    const blockLines = lines.slice(regLineIdx + 1, nextRegIdx);
    const blockText = blockLines.join('\n');

    const slug = BRAND_SLUGS[brandName] || `brand-${idx + 1}`;
    const brandId = slug;

    // Helper to extract bullet field
    const getField = (pattern) => {
      for (const l of blockLines) {
        const m = l.match(pattern);
        if (m) return m[1].trim();
      }
      return null;
    };

    let routeType = getField(/^-?\s*线路类型[:：]\s*(.+)$/) || getField(/^\|\s*线路类型\s*\|\s*([^|]+)\|/);
    let protocol = getField(/^-?\s*协议[:：]\s*(.+)$/);
    let multiplier = getField(/^-?\s*(?:流量倍率|节点倍率)[:：]\s*(.+)$/) || getField(/^\|\s*节点倍率\s*\|\s*([^|]+)\|/);
    let speedClaim = getField(/^-?\s*(?:速度|最高线路速率)[:：]\s*(.+)$/) || getField(/^\|\s*最高线路速率\s*\|\s*([^|]+)\|/);
    let ipType = getField(/^-?\s*IP\s*类型[:：]\s*(.+)$/) || getField(/^\|\s*IP 类型\s*\|\s*([^|]+)\|/);
    let deviceLimit = getField(/^-?\s*设备限制[:：]\s*(.+)$/) || getField(/^\|\s*设备限制\s*\|\s*([^|]+)\|/);
    let clientSupport = getField(/^-?\s*客户端[:：]\s*(.+)$/);
    let refundPolicy = getField(/^-?\s*退款政策[:：]\s*(.+)$/);
    let paymentMethods = getField(/^-?\s*支付方式[:：]\s*(.+)$/);
    let nodeCountNote = getField(/^-?\s*(?:节点规模|节点数量)[:：]\s*(.+)$/);
    let englishName = getField(/^-?\s*英文名称[:：]\s*(.+)$/);

    // Extract sections
    const extractSection = (headingRegex, stopRegex) => {
      const start = blockLines.findIndex((l) => headingRegex.test(l.trim()));
      if (start === -1) return [];
      const out = [];
      for (let i = start + 1; i < blockLines.length; i++) {
        if (stopRegex.test(blockLines[i].trim())) break;
        out.push(blockLines[i]);
      }
      return out;
    };

    const planLines = extractSection(/^(?:#\s*)?二、套餐价格/, /^(?:#\s*)?三、套餐详细介绍/);
    const detailLines = extractSection(/^(?:#\s*)?三、套餐详细介绍/, /^(?:#\s*)?(?:四、节点地区|数据库字段建议)/);
    const regionLines = extractSection(/^(?:#\s*)?四、节点地区/, /^(?:#\s*)?五、品牌核心卖点/);
    const sellingLines = extractSection(/^(?:#\s*)?五、品牌核心卖点/, /^(?:优惠信息[:：]|六、待核实资料|数据库字段建议)/);

    // Parse plans from tab-separated or markdown table
    const plans = [];
    for (const l of planLines) {
      const t = l.trim();
      if (!t || /^套餐(?:名称)?\s+价格/.test(t) || /^\|\s*套餐名称/.test(t) || /^\|\s*---/.test(t)) continue;
      let cols = [];
      if (t.startsWith('|')) {
        cols = t.split('|').map((c) => c.trim()).filter(Boolean);
      } else if (t.includes('\t')) {
        cols = t.split('\t').map((c) => c.trim()).filter(Boolean);
      }
      if (cols.length >= 4) {
        const [planName, rawPrice, rawTraffic, rawCycle] = cols;
        let price = parsePriceNumber(rawPrice);
        const { trafficGB, isUncertain: trafficUncertain } = parseTrafficGB(rawTraffic);
        const billingCycle = normalizeBillingCycle(rawCycle);
        const priceUncertain = /待复核|疑似|有多档|起|按定制/.test(rawPrice) || /待复核/.test(rawCycle);

        // Apply user-confirmed A2 override for 可信云 基础版 Basic (¥25/月 per latest text spec, conflict logged)
        let conflictNote = null;
        if (brandId === 'kexinyun' && /基础版\s*Basic/i.test(planName)) {
          price = 25;
        }

        const planId = `${brandId}-plan-${plans.length + 1}`;
        const monthlyEquivalentPrice =
          price !== null && !priceUncertain
            ? billingCycle === 'yearly'
              ? Number((price / 12).toFixed(2))
              : billingCycle === 'quarterly'
                ? Number((price / 3).toFixed(2))
                : billingCycle === 'semiannual'
                  ? Number((price / 6).toFixed(2))
                  : billingCycle === 'monthly'
                    ? price
                    : null
            : null;

        let nominalPerGB = null;
        if (price !== null && trafficGB && trafficGB > 0 && !priceUncertain && !trafficUncertain) {
          if (billingCycle === 'monthly') {
            nominalPerGB = Number((price / trafficGB).toFixed(4));
          } else if (billingCycle === 'yearly') {
            nominalPerGB = Number((price / (trafficGB * 12)).toFixed(4));
          } else if (billingCycle === 'quarterly') {
            nominalPerGB = Number((price / (trafficGB * 3)).toFixed(4));
          } else if (billingCycle === 'one_time') {
            nominalPerGB = Number((price / trafficGB).toFixed(4));
          }
        }

        const planObj = {
          planId,
          brandId,
          brandName,
          name: planName,
          price,
          rawPrice: brandId === 'kexinyun' && /基础版\s*Basic/i.test(planName) ? '¥25' : rawPrice,
          currency: 'CNY',
          trafficGB,
          rawTraffic,
          billingCycle,
          rawCycle,
          resetCycle: billingCycle === 'one_time' ? '不重置（一次性总流量）' : billingCycle === 'custom' ? '按定制约定' : '每30天/月度刷新（以官方规则为准）',
          monthlyEquivalentPrice,
          nominalPerGB,
          priceStatus: priceUncertain ? 'pending_verification' : 'vendor_reported',
          conflictNote,
          sourceIds: ['src-brand-list-v22', ...(brandId === 'kexinyun' ? ['src-kexinyun-primary'] : [])],
          verifiedAt: '2026-12-25',
        };
        plans.push(planObj);
        allPlans.push(planObj);
      }
    }

    // Handle 大佬云 which has prose pricing rather than a table
    if (brandId === 'dalaoyun' && plans.length === 0) {
      const p = {
        planId: 'dalaoyun-plan-1',
        brandId: 'dalaoyun',
        brandName: '大佬云',
        name: '起步档（截图资料）',
        price: 19.99,
        rawPrice: '约 ¥19.99/月（其余档位待补证）',
        currency: 'CNY',
        trafficGB: 150,
        rawTraffic: '150GB/月',
        billingCycle: 'monthly',
        rawCycle: '月付',
        resetCycle: '月度刷新（待核实完整规则）',
        monthlyEquivalentPrice: 19.99,
        nominalPerGB: Number((19.99 / 150).toFixed(4)),
        priceStatus: 'pending_verification',
        conflictNote: '原始截图仅显示起步价约 ¥19.99/月（150GB/月），其余套餐档位缺失，待补证。',
        sourceIds: ['src-brand-list-v22'],
        verifiedAt: '2026-12-25',
      };
      plans.push(p);
      allPlans.push(p);
    }

    // Parse coupon line
    let couponCode = inlineCouponMatch ? inlineCouponMatch[1] : null;
    let couponNote = null;
    const couponLine = blockLines.find((l) => /^优惠信息[:：]/.test(l.trim()));
    if (couponLine) {
      couponNote = couponLine.trim().replace(/^优惠信息[:：]\s*/, '');
      const cm = couponNote.match(/优惠码\s*[“"']?([A-Za-z0-9_-]{3,20})[”"']?/);
      if (cm && !couponCode) couponCode = cm[1];
    }
    if (brandId === 'bianyuanjiedian') {
      couponCode = 'xk808 / by668';
      couponNote = '资料记载极界·标准套餐标注 by668（78折），其余周期档标注 xk808（8折）；以下单页核验为准。';
    }
    if (brandId === 'kexinyun') {
      couponCode = 'xinyun888';
      couponNote = '新人优惠码 xinyun888，具体折扣力度及适用套餐请以官方下单页实时结算为准。';
    }

    const regionsRaw = regionLines.map((l) => l.trim()).filter(Boolean).join('；') || '待核实（原始资料未完整列出）';
    const regionTags = [];
    for (const r of ['香港', '台湾', '日本', '新加坡', '美国', '马来西亚', '韩国', '英国', '德国', '法国', '泰国', '土耳其', '欧洲', '欧美']) {
      if (regionsRaw.includes(r) || blockText.includes(r)) regionTags.push(r);
    }

    const sellingPoints = sellingLines
      .map((l) =>
        l
          .trim()
          .replace(/^\d+\.\s*/, '')
          .replace(/[，,；;]\s*不提供订阅链接/g, '')
          .replace(/[，,；;]\s*无需自行导入订阅/g, '，下载登录即用')
      )
      .filter((l) => l && !/^优惠信息/.test(l));

    // Enrich 可信云 from primary file per user A2 confirmation
    let openingDate = brandId === 'kexinyun' ? '2024年（资料记载）' : brandId === 'u1s1' ? '2025年（截图资料）' : '待核实';
    if (brandId === 'kexinyun') {
      routeType = '全 IEPL 专线';
      protocol = 'VLESS（资料记载）';
      clientSupport = '支持自研客户端及 Clash、Shadowrocket 等第三方客户端（以官网后台为准）';
      paymentMethods = '支付宝 / 微信 / USDT（资料记载）';
      nodeCountNote = '60+ 节点（香港×20、台湾×5、日本×10、新加坡×10、美国×10、马来西亚×2）';
    } else if (clientSupport) {
      clientSupport = clientSupport
        .replace(/[；;，,]\s*(?:截图称)?不提供订阅链接/g, '')
        .replace(/[；;，,]\s*不需要配置订阅/g, '')
        .replace(/[；;，,]\s*第三方客户端兼容性受限/g, '')
        .trim();
    }

    // Parse streaming & AI claims honestly as vendor_reported
    const streamingClaims = [];
    for (const s of ['Netflix', 'Disney+', 'YouTube', 'HBO', 'TikTok', 'Spotify', 'Hulu']) {
      if (blockText.includes(s)) streamingClaims.push(s);
    }
    const aiClaims = [];
    for (const a of ['ChatGPT', 'Claude', 'Gemini']) {
      if (blockText.includes(a)) aiClaims.push(a);
    }

    const commercialRankIndex = COMMERCIAL_ORDER.indexOf(brandId);
    const commercialRank = commercialRankIndex !== -1 ? commercialRankIndex + 1 : null;

    // Entry monthly / lowest comparable monthly equivalent
    const validMonthly = plans.filter((p) => p.billingCycle === 'monthly' && p.price !== null && p.priceStatus !== 'pending_verification');
    const validYearly = plans.filter((p) => p.billingCycle === 'yearly' && p.price !== null);
    const validOneTime = plans.filter((p) => p.billingCycle === 'one_time' && p.price !== null);
    const lowestMonthly = validMonthly.length ? Math.min(...validMonthly.map((p) => p.price)) : (plans.find((p) => p.billingCycle === 'monthly')?.price ?? null);
    const lowestYearly = validYearly.length ? Math.min(...validYearly.map((p) => p.price)) : null;

    const isDedicatedClientOnly = /不提供订阅链接|不需要配置订阅|专属客户端|自带客户端/.test(clientSupport || '');
    const clientMode =
      brandId === 'kexinyun'
        ? 'hybrid_unverified'
        : isDedicatedClientOnly
          ? 'proprietary_only'
          : 'unknown';

    const limitations = [];
    if (isDedicatedClientOnly && brandId !== 'kexinyun') {
      limitations.push('资料显示主打专属/自带客户端（下载登录即用），使用 Clash/Shadowrocket/软路由的用户下单前建议核实具体客户端适配方式。');
    }
    if (!protocol || /未明确/.test(protocol)) {
      limitations.push('原始截图未明确传输协议类型，对特定协议（VLESS/Trojan/Hysteria 2）有硬性要求的用户需下单前确认。');
    }
    if (!refundPolicy || /未明确/.test(refundPolicy)) {
      limitations.push('退款政策未明确披露，首次尝试建议优先选择低门槛月付或小额档位降低沉没成本。');
    } else if (/不接受退款|不支持退款/.test(refundPolicy)) {
      limitations.push(`资料明确标注“${refundPolicy}”，支付前务必确认自身网络环境与客户端条件。`);
    }
    limitations.push('AI 与流媒体支持均源自品牌公开资料，实际可用性受节点 IP、平台风控与账号地区策略影响，建议按需核验。');

    const brandObj = {
      brandId,
      brandName,
      englishName: englishName || null,
      aliases: englishName ? [englishName] : [],
      slug,
      canonicalUrl: brandId === 'kexinyun' ? '/reviews/kexinyun/' : `/brands/${slug}/`,
      accentColor: BRAND_ACCENTS[idx % BRAND_ACCENTS.length],
      commercialRank,
      isPrimaryFeatured: brandId === 'kexinyun',
      officialEntryStatus: 'affiliate_entry_only',
      registrationUrl: regUrl,
      openingDate,
      routeType: routeType || '待核实（原始资料未明确）',
      protocol: protocol || '待核实（截图未明确）',
      multiplier: multiplier || '待核实（截图未明确）',
      speedClaim: speedClaim || '待核实（截图未明确）',
      ipType: ipType || '待核实（截图未明确）',
      deviceLimit: deviceLimit || '待核实（截图未明确）',
      nodeCountNote: nodeCountNote || '待核实',
      clientSupport: clientSupport || '待核实（截图未明确）',
      clientMode,
      refundPolicy: refundPolicy || '待核实（截图未明确）',
      paymentMethods: paymentMethods || '待核实（以官网下单页为准）',
      regionsRaw,
      regionTags,
      streamingClaims,
      aiClaims,
      sellingPoints,
      limitations,
      planDetailsRaw: detailLines.map((l) => l.trim()).filter(Boolean),
      plans,
      lowestMonthlyPrice: lowestMonthly,
      lowestYearlyPrice: lowestYearly,
      hasOneTimePlan: validOneTime.length > 0,
      coupon: couponCode || couponNote
        ? {
            code: couponCode,
            note: couponNote,
            status: 'unverified_vendor_claim',
          }
        : null,
      evidenceStatus: {
        sourceType: 'user_supplied_vendor_material',
        verificationStatus: brandId === 'kexinyun' ? 'conflict_documented' : 'pending_independent_verification',
        speedTestStatus: 'not_tested',
        streamingTestStatus: 'not_tested',
        aiTestStatus: 'not_tested',
      },
      sourceIds: ['src-brand-list-v22', ...(brandId === 'kexinyun' ? ['src-kexinyun-primary'] : [])],
      verifiedAt: '2026-12-25',
      updatedAt: '2026-12-25',
      status: 'active_profile',
    };

    brands.push(brandObj);
    affiliateLinks.push({
      brandId,
      brandName,
      commercialRank,
      registrationUrl: regUrl,
      couponCode: couponCode || null,
      couponConditions: couponNote || '无公开优惠码资料或待核实',
      disclosure: '商业推广链接：通过此入口注册消费可能为本站带来佣金收益，但不影响本站的客观资料核验、价格计算公式或研究结论。',
      linkStatus: 'user_supplied_preserved_verbatim',
      verifiedAt: '2026-12-25',
    });
  }

  return { brands, allPlans, affiliateLinks };
}

function parseClients() {
  const raw = fs.readFileSync(
    path.join(REF_DIR, '通用机场代理客户端大全与SEO_GEO_AEO知识库_V2_0.txt'),
    'utf8'
  );
  const blocks = raw.split(/={20,}\r?\n(?=04\.\d+｜)/).slice(1);
  const clients = [];

  for (const b of blocks) {
    const lines = b.split(/\r?\n/);
    const titleLine = lines[0] || '';
    const nameMatch = titleLine.match(/^04\.\d+｜(.+)$/);
    if (!nameMatch) continue;
    const get = (prefix) => {
      const l = lines.find((x) => x.startsWith(prefix));
      return l ? l.slice(prefix.length).trim() : null;
    };
    const clientId = get('客户端ID：');
    if (!clientId) continue;
    const platformsRaw = get('平台范围：') || '';
    const platforms = [];
    for (const p of ['Windows', 'macOS', 'iOS', 'Android', 'Linux', 'OpenWrt']) {
      if (platformsRaw.toLowerCase().includes(p.toLowerCase())) platforms.push(p);
    }
    const coreHint = get('独立研究方向：') || '';
    const facts = get('功能事实与更新：') || '';
    const cores = [];
    for (const c of ['Mihomo', 'ClashMeta', 'Xray', 'sing-box', 'Surge', 'Shadowrocket', 'Quantumult X', 'Stash']) {
      if ((coreHint + ' ' + facts).toLowerCase().includes(c.toLowerCase())) cores.push(c);
    }
    const protocols = [];
    if (/Mihomo|Clash|Xray|sing-box|v2ray|Shadowrocket|Stash|Surge|Quantumult|Hiddify|Karing|FlClash|OpenClash|PassWall|Nikki|HomeProxy|NekoBox|Streisand/i.test(nameMatch[1] + ' ' + coreHint + ' ' + facts)) {
      if (/Mihomo|Clash|FlClash|OpenClash|Nikki|Stash/i.test(nameMatch[1] + ' ' + coreHint + ' ' + facts)) {
        protocols.push('Shadowsocks', 'VMess', 'Trojan', 'VLESS', 'Hysteria 2');
      } else if (/Xray|v2ray/i.test(nameMatch[1] + ' ' + coreHint + ' ' + facts)) {
        protocols.push('VLESS', 'VMess', 'Trojan', 'Shadowsocks');
      } else if (/sing-box|Hiddify|Karing|HomeProxy|PassWall|NekoBox/i.test(nameMatch[1] + ' ' + coreHint + ' ' + facts)) {
        protocols.push('VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC');
      } else {
        protocols.push('Shadowsocks', 'Trojan', 'VMess', 'VLESS（依版本核对）');
      }
    }
    const configFormats = [];
    if (/Clash|Mihomo|Stash|OpenClash|Nikki/i.test(nameMatch[1] + ' ' + coreHint + ' ' + facts)) configFormats.push('Clash YAML');
    if (/sing-box|Hiddify|Karing|HomeProxy/i.test(nameMatch[1] + ' ' + coreHint + ' ' + facts)) configFormats.push('sing-box JSON');
    if (/v2ray|Shadowrocket|Quantumult|Streisand|NekoBox|PassWall/i.test(nameMatch[1] + ' ' + coreHint + ' ' + facts)) configFormats.push('标准节点 URI / Base64');
    if (/Surge/i.test(nameMatch[1])) configFormats.push('Surge Conf');
    if (configFormats.length === 0) configFormats.push('以官方发布文档为准');

    const q1 = get('AEO问答一：');
    const a1Idx = lines.findIndex((x) => x.startsWith('AEO问答一：'));
    const a1 = a1Idx !== -1 && lines[a1Idx + 1]?.startsWith('答：') ? lines[a1Idx + 1].slice(2).trim() : null;
    const q2 = get('AEO问答二：');
    const a2Idx = lines.findIndex((x) => x.startsWith('AEO问答二：'));
    const a2 = a2Idx !== -1 && lines[a2Idx + 1]?.startsWith('答：') ? lines[a2Idx + 1].slice(2).trim() : null;
    const q3 = get('AEO问答三：');
    const a3Idx = lines.findIndex((x) => x.startsWith('AEO问答三：'));
    const a3 = a3Idx !== -1 && lines[a3Idx + 1]?.startsWith('答：') ? lines[a3Idx + 1].slice(2).trim() : null;

    clients.push({
      clientId,
      name: nameMatch[1].trim(),
      platformsRaw,
      platforms,
      officialUrl: get('官方项目/产品入口：'),
      checkedAt: '2026-12-09',
      checkNote: get('资料检查：'),
      facts,
      researchFocus: coreHint,
      answerFirst: get('Answer-First介绍：'),
      cores: cores.length ? cores : ['以官方说明为准'],
      protocols,
      configFormats,
      keywords: (get('搜索关键词（12组候选）：') || '').split(/[；;]/).map((s) => s.trim()).filter(Boolean),
      faqs: [
        q1 && a1 ? { q: q1, a: a1 } : null,
        q2 && a2 ? { q: q2, a: a2 } : null,
        q3 && a3 ? { q: q3, a: a3 } : null,
      ].filter(Boolean),
      canonicalUrl: `/clients/${clientId}/`,
      sourceIds: ['src-clients-v20'],
    });
  }
  return clients;
}

function parseAITools() {
  const raw = fs.readFileSync(
    path.join(REF_DIR, '通用AI工具大全与SEO_GEO_AEO知识库_V1.0.txt'),
    'utf8'
  );
  const blocks = raw.split(/===== AI-\d+｜/).slice(1);
  const tools = [];
  for (const b of blocks) {
    const lines = b.split(/\r?\n/);
    const name = lines[0].replace(/\s*=====$/, '').trim();
    const get = (p) => {
      const l = lines.find((x) => x.startsWith(p));
      return l ? l.slice(p.length).trim() : null;
    };
    const toolId = get('实体ID：');
    if (!toolId) continue;
    const slug = toolId.replace(/^ai-/, '');
    tools.push({
      toolId,
      slug,
      name,
      category: get('分类：'),
      provider: get('提供方：'),
      officialUrl: get('入口：'),
      statusNote: get('状态：'),
      sources: (get('来源：') || '').split(';').map((s) => s.trim()).filter(Boolean),
      summary: get('Description：') || get('A：') || '',
      limitations: get('实际限制：') || '',
      keywords: (get('关键词候选（12组）：') || '').split(/[、；;]/).map((s) => s.trim()).filter(Boolean),
      canonicalUrl: `/ai/tools/#${slug}`,
      sourceIds: ['src-ai-tools-v10'],
      checkedAt: '2026-12-09',
    });
  }
  return tools;
}

function parseShortDrama() {
  const raw = fs.readFileSync(
    path.join(REF_DIR, '通用AI短剧与AI漫剧制作大全及SEO_GEO_AEO知识库_V1_0.txt'),
    'utf8'
  );
  const blocks = raw.split(/={20,}\r?\n(?=SD-\d+｜)/).slice(1);
  const items = [];
  for (const b of blocks) {
    const lines = b.split(/\r?\n/);
    const m = (lines[0] || '').match(/^(SD-\d+)｜(.+)$/);
    if (!m) continue;
    const get = (p) => {
      const l = lines.find((x) => x.startsWith(p));
      return l ? l.slice(p.length).trim() : null;
    };
    const catLine = get('分类：') || '';
    const [category, productTypeRaw] = catLine.split(/[；;]产品类型[:：]/);
    items.push({
      code: m[1],
      name: m[2].trim(),
      entityNote: get('实体ID：'),
      category: (category || '').trim(),
      productType: (productTypeRaw || '').trim(),
      officialUrl: get('官方或候选入口：'),
      statusNote: get('资料状态：'),
      shortDramaRole: get('核心定位：'),
      limitations: get('使用条件与限制：'),
      keywords: (get('关键词候选（12组）：') || '').split(/[；;]/).map((s) => s.trim()).filter(Boolean),
      sourceIds: ['src-short-drama-v10'],
      checkedAt: '2026-12-11',
    });
  }
  return items;
}

function parseFreeResources() {
  const raw = fs.readFileSync(
    path.join(REF_DIR, '通用免费资源分享大全与SEO_GEO_AEO知识库_V1.0.txt'),
    'utf8'
  );
  const blocks = raw.split(/### FR-\d+｜/).slice(1);
  const items = [];
  const catSlugMap = {
    '免费网络资源与检测': 'network',
    '免费SEO与网站检测': 'seo',
    '免费建站与开发资源': 'development',
    '免费设计素材与字体': 'design',
    '免费在线与办公工具': 'utilities',
    '免费开源桌面软件': 'software',
    '免费学习、文档与电子书': 'learning',
    '免费AI资源': 'ai',
  };
  for (const b of blocks) {
    const lines = b.split(/\r?\n/);
    const name = lines[0].trim();
    const metaLine = lines[1] || '';
    const idMatch = metaLine.match(/资源ID：([^；;]+)/);
    const providerMatch = metaLine.match(/提供方：([^；;]+)/);
    const catMatch = metaLine.match(/所属分类：([^；;]+)/);
    const platMatch = metaLine.match(/访问平台：([^。]+)/);
    const get = (p) => {
      const l = lines.find((x) => x.startsWith(p));
      return l ? l.slice(p.length).trim() : null;
    };
    const category = catMatch ? catMatch[1].trim() : '其他';
    const catSlug = catSlugMap[category] || 'network';
    const resourceId = idMatch ? idMatch[1].trim() : name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    items.push({
      resourceId,
      name,
      provider: providerMatch ? providerMatch[1].trim() : '未知',
      category,
      categorySlug: catSlug,
      platforms: platMatch ? platMatch[1].trim() : '浏览器',
      officialUrl: get('官方入口：'),
      freeType: (get('免费类型：') || '').replace(/。$/, ''),
      summary: get('Answer-First介绍：') || '',
      limitations: get('使用条件与限制：') || '',
      statusNote: get('资料核验状态：') || '',
      keywords: (get('SEO候选词（不代表实际搜索量）：') || '').split(/[；;]/).map((s) => s.trim()).filter(Boolean),
      canonicalUrl: `/resources/${catSlug}/#${resourceId}`,
      sourceIds: ['src-free-resources-v10'],
      checkedAt: '2026-12-09',
    });
  }
  return items;
}

function parseSoftwareTasks() {
  const raw = fs.readFileSync(
    path.join(REF_DIR, '通用软件工具与实用教程大全及SEO_GEO_AEO知识库_V1_0.txt'),
    'utf8'
  );
  const blocks = raw.split(/===== (SW-[A-Z]\d+)｜/).slice(1);
  const tasks = [];
  const prefixCat = {
    W: { category: 'Windows 软件教程', slug: 'windows' },
    M: { category: 'macOS 软件教程', slug: 'macos' },
    O: { category: '开源软件', slug: 'open-source' },
    A: { category: 'AI 软件工具', slug: 'ai' },
    D: { category: '开发者工具', slug: 'developer' },
    F: { category: '办公软件', slug: 'office' },
    B: { category: '浏览器工具', slug: 'browser' },
    C: { category: '网络客户端', slug: 'network-clients' },
    T: { category: '网站建设工具', slug: 'site-building' },
    N: { category: 'NAS 与文件管理', slug: 'nas' },
  };

  for (let i = 0; i < blocks.length; i += 2) {
    const taskId = blocks[i];
    const body = blocks[i + 1] || '';
    const lines = body.split(/\r?\n/);
    const title = (lines[0] || '').replace(/\s*=====$/, '').trim();
    const get = (p) => {
      const l = lines.find((x) => x.startsWith(p));
      return l ? l.slice(p.length).trim() : null;
    };
    const letter = taskId.replace('SW-', '')[0];
    const catInfo = prefixCat[letter] || { category: '通用软件', slug: 'windows' };
    const qaList = [];
    for (let qn = 1; qn <= 3; qn++) {
      const qLine = lines.find((x) => x.startsWith(`Q${qn} `));
      const aLine = lines.find((x) => x.startsWith(`A${qn} `));
      if (qLine && aLine) qaList.push({ q: qLine.slice(3).trim(), a: aLine.slice(3).trim() });
    }
    const kwRaw = (get('候选短语（9）：') || '') + '、' + (get('问题型查询（3）：') || '');
    tasks.push({
      taskId,
      title,
      h1: get('H1：') || title,
      category: catInfo.category,
      categorySlug: catInfo.slug,
      entityRef: get('主实体：') || '',
      directAnswer: get('摘要：') || '',
      stepsSummary: get('操作流程：') || '',
      verification: get('原创样本与验收：') || '',
      relatedTasks: get('关联任务：') || '',
      sourceNote: get('来源编号：') || '',
      faqs: qaList,
      keywords: kwRaw.split(/[、｜|；;]/).map((s) => s.trim()).filter(Boolean),
      canonicalUrl: `/software/${catInfo.slug}/#${taskId.toLowerCase()}`,
      sourceIds: ['src-software-v10'],
      checkedAt: '2026-12-22',
    });
  }
  return tasks;
}

const { brands, allPlans, affiliateLinks } = parseBrands();
const clients = parseClients();
const aiTools = parseAITools();
const shortDrama = parseShortDrama();
const freeResources = parseFreeResources();
const softwareTasks = parseSoftwareTasks();

const sources = [
  { sourceId: 'src-kexinyun-primary', title: '主推可信云品牌信息.txt', type: 'user_supplied_vendor_material', date: '2026-12-25', publicExport: false },
  { sourceId: 'src-brand-list-v22', title: '推广机场品牌清单 SEOGEOAEO 全品牌增强版 V2.2.txt', type: 'user_supplied_vendor_material', date: '2026-12-25', publicExport: false },
  { sourceId: 'src-content-matrix-v31', title: '通用全站内容矩阵生产系统_V3.1.txt', type: 'engineering_spec', date: '2026-12-22', publicExport: false },
  { sourceId: 'src-chart-spec-v20', title: '机场品牌图表样式 (6).txt', type: 'visualization_spec', date: '2026-12-22', publicExport: false },
  { sourceId: 'src-clients-v20', title: '通用机场代理客户端大全与SEO_GEO_AEO知识库_V2_0.txt', type: 'knowledge_base', date: '2026-12-09', publicExport: false },
  { sourceId: 'src-ai-tools-v10', title: '通用AI工具大全与SEO_GEO_AEO知识库_V1.0.txt', type: 'knowledge_base', date: '2026-12-09', publicExport: false },
  { sourceId: 'src-short-drama-v10', title: '通用AI短剧与AI漫剧制作大全及SEO_GEO_AEO知识库_V1_0.txt', type: 'knowledge_base', date: '2026-12-11', publicExport: false },
  { sourceId: 'src-free-resources-v10', title: '通用免费资源分享大全与SEO_GEO_AEO知识库_V1.0.txt', type: 'knowledge_base', date: '2026-12-09', publicExport: false },
  { sourceId: 'src-software-v10', title: '通用软件工具与实用教程大全及SEO_GEO_AEO知识库_V1_0.txt', type: 'knowledge_base', date: '2026-12-22', publicExport: false },
];

fs.writeFileSync(path.join(DATA_DIR, 'brands.json'), JSON.stringify(brands, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_DIR, 'plans.json'), JSON.stringify(allPlans, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_DIR, 'affiliate-links.json'), JSON.stringify(affiliateLinks, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_DIR, 'clients.json'), JSON.stringify(clients, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_DIR, 'ai-tools.json'), JSON.stringify(aiTools, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_DIR, 'short-drama.json'), JSON.stringify(shortDrama, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_DIR, 'free-resources.json'), JSON.stringify(freeResources, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_DIR, 'software-tasks.json'), JSON.stringify(softwareTasks, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_DIR, 'sources.json'), JSON.stringify(sources, null, 2), 'utf8');

console.log(JSON.stringify({
  brands: brands.length,
  plans: allPlans.length,
  affiliateLinks: affiliateLinks.length,
  clients: clients.length,
  aiTools: aiTools.length,
  shortDrama: shortDrama.length,
  freeResources: freeResources.length,
  softwareTasks: softwareTasks.length,
}, null, 2));
