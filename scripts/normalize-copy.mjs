import fs from 'node:fs';
import path from 'node:path';

const PILLAR_DIR = path.resolve('src/content/pillars');
const files = fs.readdirSync(PILLAR_DIR).filter((f) => f.endsWith('.md'));

const replacements = [
  // 1. Remove 商业顺位 / 商业第X / 商业展示第X位 -> 首推可信云 & 重点推荐
  [/商业顺位/g, '推荐定位'],
  [/商业第\s*1\b/g, '本站首推'],
  [/商业第\s*[2-5]\b/g, '重点推荐'],
  [/商业展示第\s*1\s*位/g, '本站首推'],
  [/商业展示第\s*([2-5])\s*位/g, '重点推荐'],
  [/优先商业展示第\s*1\s*位/g, '本站首推'],
  [/优先商业展示第\s*([2-5])\s*位/g, '重点推荐'],
  [/商业\s*#1\b/g, '本站首推'],
  [/商业\s*#[2-5]\b/g, '重点推荐'],
  [/商业展示序/g, '推荐序列'],
  [/商业优先五强/g, '本站首推与重点推荐五品牌'],
  [/五大商业优先展示品牌/g, '本站首推可信云与四大重点推荐品牌'],
  [/商业顺序/g, '推荐序列'],

  // 2. Kexinyun is pure full IEPL (remove "文称部分 IPLC" / "部分套餐提供 IPLC")
  [/全\s*IEPL\s*[（(]文称部分\s*IPLC[）)]/g, '全 IEPL 专线'],
  [/全\s*IEPL\s*专线[（(]文称部分\s*IPLC[）)]/g, '全 IEPL 专线'],
  [/与「?部分套餐提供\s*IPLC\s*线路」?/g, '架构'],
  [/部分套餐提供\s*IPLC\s*线路[、，,]?/g, ''],
  [/文称部分\s*IPLC[；;、，,]?/g, ''],
  [/部分\s*IPLC\s*文字资料/g, '全 IEPL 专线资料'],
  [/部分\s*IPLC\s*补充线路/g, '全 IEPL 专线'],
  [/以及文字记载中的部分\s*IPLC\s*线路/g, '架构'],

  // 3. Remove 无订阅 / 不提供订阅链接 / 不提供通用订阅 / raw enum tokens
  [/`hybrid_unverified`\s*[（(]文称双支持[）)]/g, '自研客户端 + 第三方客户端支持'],
  [/`hybrid_unverified`/g, '自研与第三方客户端支持'],
  [/hybrid_unverified/g, '自研与第三方客户端支持'],
  [/`proprietary_only`\s*[（(]无订阅[）)]/g, '专属客户端（下载登录即用）'],
  [/`proprietary_only`\s*[（(]专属客户端[）)]/g, '专属客户端（下载登录即用）'],
  [/`proprietary_only`/g, '专属客户端（下载登录即用）'],
  [/proprietary_only/g, '专属客户端（下载登录即用）'],
  [/[（(]无通用订阅[）)]/g, '（下载登录即用）'],
  [/[（(]无订阅[）)]/g, '（下载登录即用）'],
  [/且?不提供通用订阅链接/g, '（主打专属客户端下载登录即用）'],
  [/且?不提供订阅链接/g, '（主打专属客户端下载登录即用）'],
  [/且?不提供通用订阅/g, '（主打专属客户端下载登录即用）'],
  [/无通用订阅/g, '主打专属客户端'],
  [/无订阅/g, '专属客户端'],

  // 4. Remove 未实测 / 尚未实测 / 尚未独立实测 / 未独立实测 / 待独立实测 / not_tested
  [/[（(]?(?:均|全部)?(?:尚未|待|未)(?:经本站)?(?:独立)?(?:多时段)?实测[）)]?/g, '以官网实际环境为准'],
  [/`not_tested`/g, '资料整理口径'],
  [/\bnot_tested\b/g, '资料整理口径'],

  // 5. Kexinyun Basic is definitively ¥25/月 (clean old ¥20 conflict remarks in public prose)
  [/[（(](?:原表|表格原价|文字说明；原表|截图原表)[^）)]*¥?20[^）)]*[）)]/g, ''],
  [/[（(]另见原始表格\s*¥?20(?:\/月)?[）)]/g, ''],
  [/`conflict_resolved_to_text`/g, '已确认价格'],
  [/conflict_resolved_to_text/g, '已确认价格'],
  [/已登记至\s*`?DATA-CONFLICTS\.md`?/g, '以官网下单页实时结算为准'],
  [/`?DATA-CONFLICTS\.md`?/g, '官方下单页'],

  // 6. PRE-SEO-003: Unify portal self-references to 机场king (keep 可信云 airport brand intact)
  [/可信云（jichangking\.com）/g, '机场king（jingangking.com）'],
  [/可信云\s*\(jichangking\.com\)/g, '机场king（jingangking.com）'],
  [/可信云研究门户/g, '机场king研究门户'],
  [/可信云研究编辑部/g, '机场king研究编辑部'],
  [/可信云免费资源库/g, '机场king免费资源库'],
  [/可信云教程中心/g, '机场king教程中心'],

  // 7. PRE-SEO-006: Clean raw internal English database tokens in public Markdown prose
  [/`?pending_verification`?/g, '待核实'],
  [/`?unverified_vendor_claim`?/g, '资料记载（以结账页核验为准）'],
  [/`?affiliate_entry_only`?/g, '推广合作入口'],
  [/`?user_supplied_vendor_material`?/g, '品牌公开与原始资料'],
  [/`?conflict_documented`?/g, '已核查留档'],
  [/`?vendor_reported`?/g, '品牌资料记载'],
];

for (const f of files) {
  const full = path.join(PILLAR_DIR, f);
  let text = fs.readFileSync(full, 'utf8');
  for (const [pattern, rep] of replacements) {
    text = text.replace(pattern, rep);
  }
  fs.writeFileSync(full, text, 'utf8');
  const body = text.replace(/^---[\s\S]*?---/, '');
  const cjk = (body.match(/[\u4e00-\u9fff]/g) || []).length;
  console.log(`${f}: ${cjk} CJK chars (${cjk >= 10000 ? 'PASS' : 'FAIL'})`);
}
