export type SpreadTabId = 'fx-spot' | 'crypto-fx' | 'fx-options' | 'commodities';

export interface SpreadRow {
  pair: string;
  spread: string;
  margin: string;
  proMargin?: string;
  category: 'Major' | 'Minor' | 'Exotic' | 'Crypto FX' | 'FX Options' | 'Commodities';
  bid: number;
  ask: number;
  pipStep: number;
  decimals: number;
}

export interface SpreadCategoryData {
  id: SpreadTabId;
  label: string;
  firstColumnLabel: string;
  rows: SpreadRow[];
}

export const STITCH_IMAGES = {
  logo: '/assets/aistudio/FB_IMG_1795723221219__2__24d47c45.jpg',
  heroApp: '/src/assets/images/hero_forex_app_1795975239474.jpg',
  platformDesktop: '/src/assets/images/platform_desktop_preview_1795975239465.jpg',
} as const;

export const OPEN_ACCOUNT_URL = 'https://my.cgtrade.com/register/?lid=5336&pid=315375';

export const SPREAD_CATEGORIES: SpreadCategoryData[] = [
  {
    id: 'fx-spot',
    label: 'FX spot',
    firstColumnLabel: 'Pairs',
    rows: [
      {
        pair: 'EURUSD',
        spread: '0.5 pips',
        margin: '3.33%',
        proMargin: '1.00%',
        category: 'Major',
        bid: 1.08425,
        ask: 1.08430,
        pipStep: 0.0001,
        decimals: 5,
      },
      {
        pair: 'GBPUSD',
        spread: '0.5 pips',
        margin: '4%',
        proMargin: '1.50%',
        category: 'Major',
        bid: 1.26814,
        ask: 1.26819,
        pipStep: 0.0001,
        decimals: 5,
      },
      {
        pair: 'USDJPY',
        spread: '0.6 pips',
        margin: '4%',
        proMargin: '1.50%',
        category: 'Major',
        bid: 151.422,
        ask: 151.428,
        pipStep: 0.01,
        decimals: 3,
      },
      {
        pair: 'AUDUSD',
        spread: '0.6 pips',
        margin: '5%',
        proMargin: '2.00%',
        category: 'Major',
        bid: 0.65481,
        ask: 0.65487,
        pipStep: 0.0001,
        decimals: 5,
      },
    ],
  },
  {
    id: 'crypto-fx',
    label: 'Crypto FX',
    firstColumnLabel: 'Crypto FX pairs',
    rows: [
      {
        pair: 'BTCUSD',
        spread: '18.5 pts',
        margin: '50%',
        proMargin: '25%',
        category: 'Crypto FX',
        bid: 88420.0,
        ask: 88438.5,
        pipStep: 1.0,
        decimals: 1,
      },
      {
        pair: 'ETHUSD',
        spread: '2.4 pts',
        margin: '50%',
        proMargin: '25%',
        category: 'Crypto FX',
        bid: 3142.2,
        ask: 3144.6,
        pipStep: 0.1,
        decimals: 1,
      },
    ],
  },
  {
    id: 'fx-options',
    label: 'FX options',
    firstColumnLabel: 'Contracts',
    rows: [
      {
        pair: 'EURUSD Vanilla',
        spread: '1.2 pips',
        margin: '3.33%',
        proMargin: '1.00%',
        category: 'FX Options',
        bid: 1.08420,
        ask: 1.08432,
        pipStep: 0.0001,
        decimals: 5,
      },
      {
        pair: 'GBPUSD Vanilla',
        spread: '1.5 pips',
        margin: '4%',
        proMargin: '1.50%',
        category: 'FX Options',
        bid: 1.26810,
        ask: 1.26825,
        pipStep: 0.0001,
        decimals: 5,
      },
    ],
  },
  {
    id: 'commodities',
    label: 'Commodities',
    firstColumnLabel: 'Commodities',
    rows: [
      {
        pair: 'XAUUSD',
        spread: '0.12 pts',
        margin: '5%',
        proMargin: '2.00%',
        category: 'Commodities',
        bid: 2648.50,
        ask: 2648.62,
        pipStep: 0.1,
        decimals: 2,
      },
      {
        pair: 'XAGUSD',
        spread: '0.02 pts',
        margin: '10%',
        proMargin: '3.00%',
        category: 'Commodities',
        bid: 31.420,
        ask: 31.440,
        pipStep: 0.01,
        decimals: 3,
      },
      {
        pair: 'USOIL',
        spread: '0.03 pts',
        margin: '10%',
        proMargin: '5.00%',
        category: 'Commodities',
        bid: 70.85,
        ask: 70.88,
        pipStep: 0.01,
        decimals: 2,
      },
      {
        pair: 'UKOIL',
        spread: '0.03 pts',
        margin: '10%',
        proMargin: '5.00%',
        category: 'Commodities',
        bid: 74.62,
        ask: 74.65,
        pipStep: 0.01,
        decimals: 2,
      },
      {
        pair: 'NATGAS',
        spread: '0.004 pts',
        margin: '10%',
        proMargin: '5.00%',
        category: 'Commodities',
        bid: 3.185,
        ask: 3.189,
        pipStep: 0.001,
        decimals: 3,
      },
    ],
  },
];

export const EXTENDED_FX_PAIRS: SpreadRow[] = [
  ...SPREAD_CATEGORIES[0].rows,
  {
    pair: 'USDCHF',
    spread: '0.7 pips',
    margin: '3.33%',
    proMargin: '1.00%',
    category: 'Major',
    bid: 0.88142,
    ask: 0.88149,
    pipStep: 0.0001,
    decimals: 5,
  },
  {
    pair: 'USDCAD',
    spread: '0.7 pips',
    margin: '3.33%',
    proMargin: '1.00%',
    category: 'Major',
    bid: 1.39410,
    ask: 1.39417,
    pipStep: 0.0001,
    decimals: 5,
  },
  {
    pair: 'NZDUSD',
    spread: '0.8 pips',
    margin: '5%',
    proMargin: '2.00%',
    category: 'Major',
    bid: 0.59240,
    ask: 0.59248,
    pipStep: 0.0001,
    decimals: 5,
  },
  {
    pair: 'EURGBP',
    spread: '0.6 pips',
    margin: '3.33%',
    proMargin: '1.00%',
    category: 'Minor',
    bid: 0.85492,
    ask: 0.85498,
    pipStep: 0.0001,
    decimals: 5,
  },
  {
    pair: 'EURJPY',
    spread: '0.7 pips',
    margin: '4%',
    proMargin: '1.50%',
    category: 'Minor',
    bid: 164.182,
    ask: 164.189,
    pipStep: 0.01,
    decimals: 3,
  },
  {
    pair: 'GBPJPY',
    spread: '1.1 pips',
    margin: '5%',
    proMargin: '2.00%',
    category: 'Minor',
    bid: 192.044,
    ask: 192.055,
    pipStep: 0.01,
    decimals: 3,
  },
  {
    pair: 'AUDJPY',
    spread: '0.9 pips',
    margin: '5%',
    proMargin: '2.00%',
    category: 'Minor',
    bid: 99.152,
    ask: 99.161,
    pipStep: 0.01,
    decimals: 3,
  },
  {
    pair: 'EURCHF',
    spread: '0.8 pips',
    margin: '4%',
    proMargin: '1.50%',
    category: 'Minor',
    bid: 0.95561,
    ask: 0.95569,
    pipStep: 0.0001,
    decimals: 5,
  },
  {
    pair: 'USDSEK',
    spread: '2.4 pips',
    margin: '5%',
    proMargin: '2.00%',
    category: 'Exotic',
    bid: 10.6420,
    ask: 10.6444,
    pipStep: 0.001,
    decimals: 4,
  },
  {
    pair: 'USDNOK',
    spread: '2.6 pips',
    margin: '5%',
    proMargin: '2.00%',
    category: 'Exotic',
    bid: 10.8910,
    ask: 10.8936,
    pipStep: 0.001,
    decimals: 4,
  },
  {
    pair: 'USDMXN',
    spread: '3.8 pips',
    margin: '5%',
    proMargin: '2.50%',
    category: 'Exotic',
    bid: 20.1450,
    ask: 20.1488,
    pipStep: 0.001,
    decimals: 4,
  },
  {
    pair: 'USDZAR',
    spread: '4.5 pips',
    margin: '5%',
    proMargin: '2.50%',
    category: 'Exotic',
    bid: 17.8820,
    ask: 17.8865,
    pipStep: 0.001,
    decimals: 4,
  },
  ...SPREAD_CATEGORIES[1].rows,
  ...SPREAD_CATEGORIES[2].rows,
  ...SPREAD_CATEGORIES[3].rows,
];

export interface PlatformFeature {
  icon: string;
  title: string;
  description: string;
  mobileTitle?: string;
  mobileDescription?: string;
}

export const PLATFORM_FEATURES: PlatformFeature[] = [
  {
    icon: 'bolt',
    title: 'Efficient trade ticket',
    description:
      'Trade in fewer clicks with our optimised trade ticket designed for speed while providing all the info you need in the ticket itself.',
    mobileTitle: 'Efficient trade ticket',
    mobileDescription: 'Trade faster with an optimised ticket built for one-tap execution.',
  },
  {
    icon: 'monitoring',
    title: 'Technical analysis and advanced charting tools',
    description:
      'Get integrated trade signals plus 85+ technical indicators, annotation and drawing tools, and quick trading straight from the chart.',
    mobileTitle: 'Technical analysis & charting',
    mobileDescription: '85+ indicators, trade signals, and one-click execution from charts.',
  },
  {
    icon: 'shield',
    title: 'Extensive risk management tools',
    description:
      'Use stop-limit orders, trailing stops, account-wide stop loss, cancel all orders, margin monitoring, and FX exposure reports.',
    mobileTitle: 'Risk management tools',
    mobileDescription: 'Trailing stops, account-wide stop loss, and live margin monitoring.',
  },
  {
    icon: 'view_list',
    title: 'Comprehensive option chain',
    description:
      'Trade directly from the option chain and access real-time data plus crucial metrics like the Greeks and volatilities.',
  },
  {
    icon: 'api',
    title: 'Third-party tools and APIs',
    description:
      'Tailor your setup with OpenAPI, FIX API, and plugins, including TradingView and MultiCharts.',
  },
];

export const REASONS_TO_TRADE = [
  {
    title: 'Fast, transparent execution',
    content:
      'Tirth FX aggregates deep multi-bank and non-bank liquidity to deliver sub-15ms market order execution with transparent price improvement statistics and no hidden markups.',
    defaultOpen: true,
  },
  {
    title: 'Tiered margin methodology',
    content:
      'Our tiered margin structure keeps capital requirements competitive for standard positions while scaling responsibly as position sizes increase.',
    defaultOpen: false,
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What are the trading conditions?',
    answer:
      'Tirth FX offers institutional-grade liquidity across 185+ FX spot pairs, forwards, swaps, and options with spreads starting from 0.5 pips and zero exchange or third-party fees.',
    mobileAnswer: '185+ FX pairs with spreads starting from 0.5 pips and zero hidden exchange fees.',
  },
  {
    question: 'What are the margin requirements?',
    answer:
      'Initial margin starts at 3.33% on EURUSD and 4% on GBPUSD and USDJPY for retail accounts. Qualified professional clients may access lower margin tiers.',
    mobileAnswer: 'Initial margin starts at 3.33% on EURUSD and 4% on GBPUSD and USDJPY.',
  },
  {
    question: 'How are my money and assets protected?',
    answer:
      'Client funds at Tirth FX are held in segregated tier-1 banking accounts, strictly separated from corporate operating capital.',
    mobileAnswer: 'Client funds are held in segregated tier-1 banking accounts separated from corporate capital.',
  },
  {
    question: 'How does Tirth FX handle order execution?',
    answer:
      'Orders are routed automatically across deep global liquidity venues with an average execution speed of 0.014 seconds and full post-trade transparency.',
  },
  {
    question: 'What do I need to open an account and how long does it take?',
    answer:
      'You need a valid government-issued ID and proof of residence. Digital verification typically completes within minutes so you can fund and trade right away.',
  },
];

export interface MultiAssetProduct {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  typicalSpreadOrFee: string;
  marketsCount: string;
}

export const RELATED_PRODUCTS: MultiAssetProduct[] = [
  {
    id: 'options',
    title: 'Options',
    description: 'Options on stocks, indices, and futures from EU, US, and Asian exchanges.',
    highlights: [
      'Direct exchange access across 20+ global derivatives venues',
      'Full option chain with real-time Delta, Gamma, Theta, Vega, and IV',
      'Multi-leg strategy ticket for spreads, straddles, and covered calls',
    ],
    typicalSpreadOrFee: 'From $0.75 per contract',
    marketsCount: '1,200+ contracts',
  },
  {
    id: 'cfds',
    title: 'CFDs',
    description:
      'Single stocks and ETFs, indices, forex, commodities, options, and bonds for going long or short.',
    highlights: [
      'Go long or short across major global equity indices and single shares',
      'Tight index spreads with transparent overnight financing',
      'Unified margin pool across FX and CFD positions',
    ],
    typicalSpreadOrFee: 'Index spreads from 0.4 pts',
    marketsCount: '8,500+ instruments',
  },
  {
    id: 'stocks',
    title: 'Stocks',
    description: 'Stocks from New York, Hong Kong, London, and 50+ other global markets.',
    highlights: [
      'Direct market access (DMA) to 50+ exchanges worldwide',
      'No custody fees or hidden platform surcharges',
      'Use qualifying equities as collateral for margin trading',
    ],
    typicalSpreadOrFee: 'US shares from $1 min',
    marketsCount: '22,000+ equities',
  },
  {
    id: 'commodities',
    title: 'Commodities',
    description: 'Precious metals, energy, and agricultural markets including Spot Gold (XAUUSD), Silver, and Crude Oil.',
    highlights: [
      'Spot Gold (XAUUSD) and Silver (XAGUSD) with institutional liquidity',
      'WTI (USOIL), Brent Crude (UKOIL), and Natural Gas (NATGAS) CFDs',
      'Unified multi-asset margin pool alongside FX spot and options',
    ],
    typicalSpreadOrFee: 'XAUUSD from $0.12',
    marketsCount: '5,000+ instruments',
  },
];

export interface InsightContent {
  id: 'webinars' | 'news' | 'podcasts';
  title: string;
  subtitle: string;
  items: {
    title: string;
    meta: string;
    summary: string;
  }[];
}

export const INSIGHTS_CONTENT: Record<'webinars' | 'news' | 'podcasts', InsightContent> = {
  webinars: {
    id: 'webinars',
    title: 'Tirth FX Live Webinars',
    subtitle: 'Interactive sessions hosted by our global FX strategy desk.',
    items: [
      {
        title: 'Navigating G10 Central Bank Rate Divergence',
        meta: 'Thu · 14:00 UTC · 45 min',
        summary:
          'How interest rate differentials and forward guidance drive medium-term trends across EURUSD, USDJPY, and GBPUSD.',
      },
      {
        title: 'Option Volatility & Hedging Spot FX Exposure',
        meta: 'Tue · 16:30 UTC · 60 min',
        summary:
          'Practical walkthrough of vanilla FX options, risk reversals, and Greeks-based portfolio hedging inside WebTrader.',
      },
      {
        title: 'Execution Quality, Slippage & Order Types',
        meta: 'On-Demand · 35 min',
        summary:
          'Deep dive into limit, stop-limit, and market order routing across multi-bank liquidity pools.',
      },
    ],
  },
  news: {
    id: 'news',
    title: 'Real-Time FX Market News',
    subtitle: 'Daily commentary and macro desk briefs integrated directly in Tirth FX.',
    items: [
      {
        title: 'EURUSD Holds Above 1.0840 Ahead of Eurozone CPI Print',
        meta: 'Macro Desk · 12 mins ago',
        summary:
          'Euro liquidity remains concentrated around the 1.0850 option strike ahead of tomorrow’s core inflation release.',
      },
      {
        title: 'USDJPY Eyes 151.50 Resistance as Treasury Yields Stabilise',
        meta: 'Tokyo Desk · 48 mins ago',
        summary:
          'Cross-yen volatility eased during the London open with exporter offers noted above 151.60.',
      },
      {
        title: 'Sterling Volatility Tightens Ahead of BoE Minutes',
        meta: 'London Desk · 2 hours ago',
        summary:
          'One-week GBPUSD implied volatility compressed 40 bps as traders await voting split clarity.',
      },
    ],
  },
  podcasts: {
    id: 'podcasts',
    title: 'Tirth FX Macro Briefings Podcast',
    subtitle: 'Concise audio briefings on central bank policy, liquidity, and macro catalysts.',
    items: [
      {
        title: 'Ep. 48: Carry Trade Positioning & Yen Intervention Thresholds',
        meta: '18 min · Markets Desk',
        summary:
          'Analysing CFTC leveraged positioning and cross-asset yield spreads shaping APAC FX flows.',
      },
      {
        title: 'Ep. 47: Reading FX Option Skew Before Major Payroll Releases',
        meta: '22 min · Volatility Desk',
        summary:
          'What 25-delta risk reversals tell institutional traders before tier-one US labour data.',
      },
      {
        title: 'Ep. 46: Managing Margin & Drawdown Through High-Impact Events',
        meta: '15 min · Risk Strategy',
        summary:
          'Position sizing frameworks and account-wide stop thresholds for volatile sessions.',
      },
    ],
  },
};

export const LEGAL_DOCUMENTS: Record<string, { title: string; sections: { heading: string; body: string }[] }> = {
  'margin-info': {
    title: 'Margin Information',
    sections: [
      {
        heading: 'Retail vs. Professional Margin Tiers',
        body: 'Retail clients trade with initial margin starting at 3.33% (30:1 leverage) on major currency pairs such as EURUSD, USDCHF, and USDCAD, and 4%–5% on other G10 pairs. Qualified professional clients may request tiered institutional margin schedules.',
      },
      {
        heading: 'Margin Call & Stop-Out Protection',
        body: 'Real-time margin monitoring alerts you as margin utilisation approaches 75% and 90%. Automatic margin close-out triggers at 50% margin level for retail accounts to help prevent negative balances.',
      },
    ],
  },
  'risk-info': {
    title: 'Forex & CFD Risk Disclosure',
    sections: [
      {
        heading: 'High Risk Investment Warning',
        body: 'CFDs and Forex are complex instruments and come with a high risk of losing money rapidly due to leverage. You should consider whether you understand how FX and CFDs work and whether you can afford to take the high risk of losing your money.',
      },
      {
        heading: 'Market Gaps & Volatility',
        body: 'During major macroeconomic announcements or weekend market opens, prices can gap beyond stop order levels. Guaranteed execution applies only where explicitly supported; standard stop orders execute at the next available market price.',
      },
    ],
  },
  'terms': {
    title: 'Terms of Use',
    sections: [
      {
        heading: 'Platform Access & Eligibility',
        body: 'Access to Tirth FX trading platforms and market data is provided subject to client onboarding verification, jurisdictional eligibility, and compliance with applicable financial regulations.',
      },
      {
        heading: 'Indicative Pricing Notice',
        body: 'Displayed minimum spreads and sample margin rates are indicative and subject to prevailing market liquidity, account tier, and country of residence.',
      },
    ],
  },
  'protection': {
    title: 'Protection of Client Funds',
    sections: [
      {
        heading: 'Segregated Tier-1 Banking Accounts',
        body: 'All retail and corporate client deposits are held in segregated client trust accounts at tier-1 banking institutions, strictly separated from Tirth FX corporate operating funds.',
      },
      {
        heading: 'Negative Balance Protection',
        body: 'Retail accounts benefit from negative balance protection, ensuring losses cannot exceed deposited account equity under normal trading conditions.',
      },
    ],
  },
  'privacy': {
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Data Encryption & Storage',
        body: 'Tirth FX processes identity verification and account records under strict cryptographic transport and storage controls, solely for regulatory compliance and service delivery.',
      },
      {
        heading: 'Client Inquiries',
        body: 'For privacy requests or data access inquiries, contact the Tirth FX Global Markets Desk at sharmatm2023@gmail.com.',
      },
    ],
  },
};
