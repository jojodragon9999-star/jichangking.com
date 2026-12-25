import brandsData from '../data/brands.json';
import plansData from '../data/plans.json';
import affiliateLinksData from '../data/affiliate-links.json';
import clientsData from '../data/clients.json';
import aiToolsData from '../data/ai-tools.json';
import shortDramaData from '../data/short-drama.json';
import freeResourcesData from '../data/free-resources.json';
import softwareTasksData from '../data/software-tasks.json';
import sourcesData from '../data/sources.json';

export type Brand = (typeof brandsData)[number];
export type Plan = (typeof plansData)[number];
export type AffiliateLink = (typeof affiliateLinksData)[number];
export type ClientEntity = (typeof clientsData)[number];
export type AIToolEntity = (typeof aiToolsData)[number];
export type ShortDramaEntity = (typeof shortDramaData)[number];
export type FreeResourceEntity = (typeof freeResourcesData)[number];
export type SoftwareTaskEntity = (typeof softwareTasksData)[number];

export const brands: Brand[] = brandsData;
export const plans: Plan[] = plansData;
export const affiliateLinks: AffiliateLink[] = affiliateLinksData;
export const clients: ClientEntity[] = clientsData;
export const aiTools: AIToolEntity[] = aiToolsData;
export const shortDramaItems: ShortDramaEntity[] = shortDramaData;
export const freeResources: FreeResourceEntity[] = freeResourcesData;
export const softwareTasks: SoftwareTaskEntity[] = softwareTasksData;
export const sources = sourcesData;

export function getCommercialOrderedBrands(): Brand[] {
  return [...brands].sort((a, b) => {
    const ra = a.commercialRank ?? 999;
    const rb = b.commercialRank ?? 999;
    if (ra !== rb) return ra - rb;
    return a.brandName.localeCompare(b.brandName, 'zh-Hans-CN');
  });
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

export function getObjectiveMonthlyLeaderboard() {
  return plans
    .filter(
      (p) =>
        p.billingCycle === 'monthly' &&
        p.price !== null &&
        p.trafficGB !== null &&
        p.trafficGB > 0 &&
        p.nominalPerGB !== null &&
        p.priceStatus !== 'pending_verification'
    )
    .sort((a, b) => (a.nominalPerGB ?? 999) - (b.nominalPerGB ?? 999));
}

export function getObjectiveYearlyLeaderboard() {
  return plans
    .filter(
      (p) =>
        p.billingCycle === 'yearly' &&
        p.price !== null &&
        p.trafficGB !== null &&
        p.trafficGB > 0 &&
        p.nominalPerGB !== null &&
        p.priceStatus !== 'pending_verification'
    )
    .sort((a, b) => (a.price ?? 99999) - (b.price ?? 99999));
}

export function getObjectiveOneTimeLeaderboard() {
  return plans
    .filter(
      (p) =>
        p.billingCycle === 'one_time' &&
        p.price !== null &&
        p.trafficGB !== null &&
        p.trafficGB > 0 &&
        p.nominalPerGB !== null &&
        p.priceStatus !== 'pending_verification'
    )
    .sort((a, b) => (a.nominalPerGB ?? 999) - (b.nominalPerGB ?? 999));
}

export function formatCycleLabel(cycle: string): string {
  switch (cycle) {
    case 'monthly':
      return '月付';
    case 'yearly':
      return '年付';
    case 'quarterly':
      return '季付';
    case 'semiannual':
      return '半年付';
    case 'one_time':
      return '一次性不限时';
    case 'custom':
      return '企业/私人定制';
    default:
      return '待核实';
  }
}

export function formatClientModeLabel(mode: string): string {
  switch (mode) {
    case 'hybrid_unverified':
      return '自研客户端 + 第三方客户端支持';
    case 'proprietary_only':
      return '专属客户端（下载登录即用）';
    default:
      return '客户端支持以官网为准';
  }
}
