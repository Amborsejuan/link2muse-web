export const POLAR_ORG_ID = 'b81b2836-51f3-4e5b-a29b-1f0ec7df137e';
export const POLAR_ORG_SLUG = 'snaplist';

export interface PlanProductInfo {
  id: string;
  name: string;
  appGroup: string;
  tier: 'single' | 'all_access' | 'other';
  billing: 'monthly' | 'yearly' | 'one_time';
  priceDisplay: string;
  priceCents: number;
  checkoutUrl: string;
  prefix?: string;
}

export const POLAR_PRODUCTS: PlanProductInfo[] = [
  {
    id: 'f3990fa4-0127-4862-9446-ee97461e4223',
    name: 'SnapList — Smart Web List & Review Exporter',
    appGroup: 'SnapList',
    tier: 'other',
    billing: 'one_time',
    priceDisplay: '$19 買斷',
    priceCents: 1900,
    checkoutUrl: 'https://buy.polar.sh/polar_cl_bv8T1KfGMnJA3BxHHmA7zoaXhCnCUMUByscUO0A15dT',
    prefix: 'SNAPLIST',
  },
  {
    id: '146f844f-f618-486f-a63c-1e5766b50da6',
    name: 'Link2Muse Single',
    appGroup: 'Link2Muse',
    tier: 'single',
    billing: 'monthly',
    priceDisplay: '$9 / 月',
    priceCents: 900,
    checkoutUrl: 'https://buy.polar.sh/polar_cl_SjSNufkApQW37V4jwYq5FAtwSuGbbRRrlPkBv0xjcf6',
    prefix: 'L2MSINGLE',
  },
  {
    id: '79b2e45b-52e2-4a9c-ab84-a72cba70e527',
    name: 'Link2Muse Single (Yearly)',
    appGroup: 'Link2Muse',
    tier: 'single',
    billing: 'yearly',
    priceDisplay: '$90 / 年',
    priceCents: 9000,
    checkoutUrl: 'https://buy.polar.sh/polar_cl_eSbJQqxYHHqo3Qf96ZgnWBkv8tXczzzmzNZWE48sMfg',
    prefix: 'L2MSYEAR',
  },
  {
    id: '072f7812-0ed3-4462-9fde-236f6baa65d4',
    name: 'Link2Muse All-Access',
    appGroup: 'Link2Muse',
    tier: 'all_access',
    billing: 'monthly',
    priceDisplay: '$19 / 月',
    priceCents: 1900,
    checkoutUrl: 'https://buy.polar.sh/polar_cl_HZcDHkQWip0Yh1zdXyXMFahMLqkfMVIRTCJLc0kR4yP',
    prefix: 'L2MALL',
  },
  {
    id: '72d4b24c-7477-410f-a8cc-44b5aba288e9',
    name: 'Link2Muse All-Access (Yearly)',
    appGroup: 'Link2Muse',
    tier: 'all_access',
    billing: 'yearly',
    priceDisplay: '$190 / 年',
    priceCents: 19000,
    checkoutUrl: 'https://buy.polar.sh/polar_cl_DRbd5s6lo8Lch6zM4aj08JQQLQ8v5puWeZvvN2DYib7',
    prefix: 'L2MAYEAR',
  },
];
