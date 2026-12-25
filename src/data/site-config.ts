export const SITE_CONFIG = {
  domain: 'jichangking.com',
  siteUrl: 'https://jichangking.com',
  brandName: '机场king',
  brandTagline: '机场推荐与网络性能研究门户',
  siteDna: 'Glacier Network Observatory',
  locale: 'zh-CN',
  primaryAffiliateBrandId: 'kexinyun',
  commercialDisplayOrder: ['kexinyun', 'muguang', 'weifeng', 'feimaoyun', 'dalaoyun'] as const,
  indexable: Boolean(import.meta.env.SITE_INDEXABLE),
  updatedAt: '2026-12-25',
  disclaimerShort:
    '机场king（jichangking.com）是独立中文网络服务与机场研究门户，本站首推可信云并收录34家机场品牌档案。部分品牌入口包含推广参数（商业合作披露），但不冒充任何服务商官网、官方认证或官方客服；客观价格核算与工具计算严格不受推广权重影响。',
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const MAIN_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '机场推荐',
    href: '/recommend/',
    children: [
      { label: '机场推荐指南（S+）', href: '/recommend/', desc: '2027 全场景选购框架与防坑核验' },
      { label: '品牌排行与对比（S+）', href: '/ranking/', desc: '商业展示与客观数据严格分离' },
      { label: '深度品牌评测', href: '/reviews/', desc: '可信云旗舰万字深评与多品牌研究' },
      { label: '34家品牌数据库', href: '/brands/', desc: '完整筛选、搜索与证据状态台账' },
      { label: '套餐价格与性价比（S+）', href: '/pricing/', desc: '246档套餐折算模型与每GB成本' },
      { label: '优惠码与消费指南（S+）', href: '/coupons/', desc: '资料记载汇总与下单前核验清单' },
    ],
  },
  {
    label: '网络研究',
    href: '/research/',
    children: [
      { label: '原创研究中心总览', href: '/research/', desc: '方法论、样本口径与证据完整度' },
      { label: '网络性能评估体系（S+）', href: '/research/performance/', desc: '延迟、抖动、丢包与吞吐量研究方法' },
      { label: '套餐流量成本研究', href: '/research/traffic-cost/', desc: '34家品牌真实价格与单位流量分布' },
      { label: '稳定机场判断方法（S+）', href: '/research/stability/', desc: '晚高峰拥塞、架构与风险识别模型' },
      { label: '线路架构分析', href: '/research/route-analysis/', desc: 'IEPL/IPLC/BGP 与客户端架构研究' },
    ],
  },
  {
    label: '线路百科',
    href: '/network/',
    children: [
      { label: 'IEPL/IPLC 专线全解（S+）', href: '/network/iepl/', desc: '物理专线、中转与直连核心差异' },
      { label: '协议与加密传输', href: '/network/protocols/', desc: 'VLESS / Trojan / Shadowsocks / Hysteria 2' },
      { label: '原生 IP 与流量倍率', href: '/network/ip/', desc: 'IP 类型核验与倍率成本真相' },
      { label: 'BGP 路由与节点地区', href: '/network/bgp/', desc: '三网优化与地区覆盖研究' },
    ],
  },
  {
    label: '客户端与教程',
    href: '/clients/',
    children: [
      { label: '28款客户端总库（S+）', href: '/clients/', desc: '区分软件、内核、协议与订阅格式' },
      { label: 'Windows / macOS', href: '/clients/windows/', desc: 'Clash Verge Rev / v2rayN / FlClash' },
      { label: 'iOS / Android', href: '/clients/ios/', desc: 'Shadowrocket / Stash / v2rayNG / Karing' },
      { label: 'Linux / OpenWrt', href: '/clients/openwrt/', desc: 'OpenClash / PassWall2 / Nikki / sing-box' },
      { label: '客户端实操教程', href: '/tutorials/', desc: '订阅导入、分流规则与故障排查' },
    ],
  },
  {
    label: '消费工具',
    href: '/tools/',
    children: [
      { label: '工具箱总览', href: '/tools/', desc: '5大透明公式本地决策工具' },
      { label: '套餐价格比较器', href: '/tools/price-calculator/', desc: '月均折算与每GB名义成本计算' },
      { label: '预算与套餐选择器', href: '/tools/budget-selector/', desc: '按预算、流量与模式客观匹配' },
      { label: '月度流量计算器', href: '/tools/traffic-calculator/', desc: '视频/AI/下载/多设备流量估算' },
      { label: '客户端兼容查询', href: '/tools/client-compatibility/', desc: '系统/内核/协议/订阅格式核对' },
      { label: '品牌横向比较器', href: '/tools/brand-compare/', desc: '多品牌并列核查参数与证据状态' },
    ],
  },
  {
    label: 'AI与资源',
    href: '/ai/',
    children: [
      { label: 'AI 机场与 AI 工具指南（S+）', href: '/ai/', desc: '45款 AI 工具实体与使用条件' },
      { label: 'AI 工具全景库', href: '/ai/tools/', desc: '8大分类 45 份工具资料档案' },
      { label: 'AI 短剧与漫剧专题', href: '/ai/short-drama/', desc: '9步制作链与 40 份垂直角色档案' },
      { label: '免费资源分享库', href: '/resources/', desc: '8大分类 48 份合法免费工具与开源项目' },
      { label: '软件工具与实用教程', href: '/software/', desc: '10大领域 50 项任务实操指南' },
    ],
  },
];
