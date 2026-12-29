export type ServiceItem = {
  name: string;
  url: string;
  platform: string;
  note?: string;
  adminUrl?: string;
  repoUrl?: string;
  status?: 'live' | 'check';
};

export type ServiceCategory = {
  id: string;
  title: string;
  description: string;
  services: ServiceItem[];
};

// Central registry of every tool / site / service, linked from the admin hub.
// Render services are intentionally left out for now.
export const serviceCategories: ServiceCategory[] = [
  {
    id: 'tools',
    title: 'Tools',
    description: 'Online tools and utilities',
    services: [
      {
        name: 'ToolNest (ctools)',
        url: 'https://ctools-81d.pages.dev',
        platform: 'Cloudflare Pages',
        note: 'Image / PDF / Web tools, OCR. Has its own admin.',
        adminUrl: 'https://ctools-81d.pages.dev/admin',
        repoUrl: 'https://github.com/samiulfaysal/ctools',
      },
      {
        name: 'ToolNest (webtools)',
        url: 'https://webtools-eve.pages.dev',
        platform: 'Cloudflare Pages',
        note: 'Second ToolNest deployment.',
        repoUrl: 'https://github.com/samiulfaysal/webtools',
      },
      {
        name: 'cReader',
        url: 'https://creader.sami.org.es',
        platform: 'Cloudflare Worker',
        note: 'Showing errors in Cloudflare — check it.',
        repoUrl: 'https://github.com/samiulfaysal/cReader',
        status: 'check',
      },
      {
        name: 'SecMeg (jan)',
        url: 'https://jan.sami.org.es',
        platform: 'Cloudflare Worker',
        note: 'Secure messaging system.',
        repoUrl: 'https://github.com/samiulfaysal/secmeg',
      },
      {
        name: 'URL Shortener (link)',
        url: 'https://link.sami.org.es',
        platform: 'Cloudflare Worker',
        repoUrl: 'https://github.com/samiulfaysal/url-shortner',
      },
      {
        name: 'Sami Short URL (Sink)',
        url: 'https://samishorturl.pages.dev',
        platform: 'Cloudflare Pages',
        note: 'Link shortener with analytics.',
        repoUrl: 'https://github.com/samiulfaysal/Sink',
      },
      {
        name: 'Up',
        url: 'https://up.sami.org.es',
        platform: 'Cloudflare Worker',
        repoUrl: 'https://github.com/samiulfaysal/up',
      },
      {
        name: 'Keep Alive (live)',
        url: 'https://live.sami.org.es',
        platform: 'Cloudflare Worker',
        note: 'Keep-alive / status endpoint.',
      },
      {
        name: 'Licenia',
        url: 'https://licenia.vercel.app',
        platform: 'Vercel',
        repoUrl: 'https://github.com/samiulfaysal/licenia-front',
      },
    ],
  },
  {
    id: 'apps',
    title: 'Apps / Media',
    description: 'Products and media apps',
    services: [
      {
        name: 'NetFly',
        url: 'https://netfly.nlab.click',
        platform: 'Cloudflare Worker',
        note: 'Main NetFly service.',
        repoUrl: 'https://github.com/samiulfaysal/netfly',
      },
      {
        name: 'NetFly (Vercel)',
        url: 'https://netfly-red.vercel.app',
        platform: 'Vercel',
      },
      {
        name: 'NetFly 3keb (Vercel)',
        url: 'https://netfly-3keb.vercel.app',
        platform: 'Vercel',
        note: 'Second NetFly Vercel project.',
      },
      {
        name: 'NPlay',
        url: 'https://nplay.nlab.click',
        platform: 'Vercel',
        repoUrl: 'https://github.com/samiulfaysal/nplay',
      },
      {
        name: 'DailyKit',
        url: 'https://dailykit.nlab.click',
        platform: 'Vercel',
        repoUrl: 'https://github.com/samiulfaysal/dailykit-web',
      },
      {
        name: 'DailyKit Policy',
        url: 'https://dailykit-policy.codorax.com',
        platform: 'Cloudflare Worker',
      },
      {
        name: 'AmarGari',
        url: 'https://amargari.nlab.click',
        platform: 'Vercel',
        repoUrl: 'https://github.com/samiulfaysal/AmarGari-Web',
      },
      {
        name: 'MovieBox',
        url: 'https://moviebox.nlab.click',
        platform: 'Vercel',
        repoUrl: 'https://github.com/samiulfaysal/moviebox',
      },
    ],
  },
  {
    id: 'infra',
    title: 'Infra / Admin',
    description: 'Automation, AI and admin panels',
    services: [
      {
        name: 'UltraLink Mikhmon',
        url: 'https://hotspot.nlab.click/?session=Ultralink',
        platform: 'Altare / MikroTik',
        note: 'Hotspot voucher panel.',
      },
      {
        name: 'n8n',
        url: 'https://n8n.sami.org.es',
        platform: 'Cloudflare Worker',
        note: 'Automation workflows.',
        repoUrl: 'https://github.com/samiulfaysal/sami-n8n-setup',
      },
      {
        name: 'OC UI (ocui)',
        url: 'https://oc.sami.org.es',
        platform: 'Cloudflare Worker',
      },
      {
        name: 'Hermes',
        url: 'https://hermes.samiulfaysal.workers.dev',
        platform: 'Cloudflare Worker',
        repoUrl: 'https://github.com/samiulfaysal/hermes-render',
      },
      {
        name: 'Aura',
        url: 'https://aura.codorax.com',
        platform: 'Cloudflare Worker',
      },
      {
        name: 'AI (ai.samiulfaysal.com.es)',
        url: 'https://ai.samiulfaysal.com.es',
        platform: 'Cloudflare Worker',
      },
      {
        name: 'AI (old worker)',
        url: 'https://ai.samiulfaysal.workers.dev',
        platform: 'Cloudflare Worker',
        note: 'Old deployment, showing errors.',
        status: 'check',
      },
      {
        name: 'Pro6Advices',
        url: 'https://pro6advices.pages.dev',
        platform: 'Cloudflare Pages',
        repoUrl: 'https://github.com/samiulfaysal/pro6advices',
      },
      {
        name: 'First PSD to HTML',
        url: 'https://firstpsdtohtml-16z.pages.dev',
        platform: 'Cloudflare Pages',
        note: 'Old demo site.',
        repoUrl: 'https://github.com/samiulfaysal/FirstPSDtoHTML',
      },
    ],
  },
  {
    id: 'websites',
    title: 'Websites / Domains',
    description: 'Main sites on Cloudflare DNS',
    services: [
      { name: 'NLab (Portfolio)', url: 'https://www.nlab.click', platform: 'Vercel', repoUrl: 'https://github.com/samiulfaysal/portfo' },
      { name: 'Codorax', url: 'https://codorax.com', platform: 'Website' },
      { name: 'DryFishBD', url: 'https://dryfishbd.com', platform: 'Website' },
      { name: 'RE Pest Control BD', url: 'https://repestcontrolbd.com', platform: 'Website' },
      { name: 'Sami.org.es', url: 'https://www.sami.org.es', platform: 'Vercel' },
      { name: 'SamiUlFaysal.click', url: 'https://samiulfaysal.click', platform: 'Website' },
      { name: 'ValueMax Consulting', url: 'https://valuemax-consulting.com', platform: 'Website' },
    ],
  },
  {
    id: 'shortcuts',
    title: 'Shortcuts',
    description: 'Dashboards and code',
    services: [
      { name: 'GitHub — samiulfaysal', url: 'https://github.com/samiulfaysal?tab=repositories', platform: 'GitHub' },
      { name: 'Cloudflare Dashboard', url: 'https://dash.cloudflare.com', platform: 'Cloudflare' },
      { name: 'Vercel Dashboard', url: 'https://vercel.com/dashboard', platform: 'Vercel' },
      { name: 'NLab Admin Dashboard', url: 'https://www.nlab.click/admin/dashboard', platform: 'NLab' },
    ],
  },
];

export const totalServices = serviceCategories.reduce(
  (sum, category) => sum + category.services.length,
  0
);
