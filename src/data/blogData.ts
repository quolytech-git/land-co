import { MEDIA } from './media';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  author: string;
  coverImage: string;
  sections: BlogSection[];
  disclaimer: string;
}

export const BLOG_TOPICS = [
  'Solar Basics',
  'Home Energy',
  'Business Solar',
  'Battery Storage',
  'Planning & Maintenance',
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'is-your-roof-ready-for-solar',
    category: 'SOLAR BASICS',
    title: 'Is Your Roof Ready for Solar? 5 Practical Checks First',
    subtitle:
      'Before requesting equipment quotes, a quick look at roof age, orientation, shading, and electrical headroom saves time and surprises.',
    excerpt:
      'Learn how roof age, sun exposure, framing, and electrical panel space determine whether your property is ready for panels today.',
    readTime: '5 min read',
    publishedAt: 'October 14, 2026',
    author: 'Ecovanta Editorial Team',
    coverImage: MEDIA.projectRetrofit,
    sections: [
      {
        heading: '1. Remaining Roof Lifespan',
        paragraphs: [
          'Solar panels routinely stay on a roof for 25 years or longer. If your asphalt shingles or metal fasteners are nearing replacement within the next five to eight years, handling roof maintenance before installing solar prevents paying twice for removal and re-mounting.',
        ],
        bullets: [
          'Check installation records or inspect for curling, granule loss, or soft decking.',
          'Standing-seam metal roofs often allow clamp attachments without roof penetrations.',
        ],
      },
      {
        heading: '2. Orientation and Shade Patterns',
        paragraphs: [
          'South- and west-facing roof planes generally deliver strong overall production across Texas, especially during late-afternoon peak usage. Mature oak trees, chimneys, or neighboring structures can still allow solar if modeled accurately.',
        ],
      },
      {
        heading: '3. Usable Roof Geometry & Electrical Panel Headroom',
        paragraphs: [
          'Hip roofs, skylights, and vents break up contiguous panel rows. Meanwhile, an older 100A main electrical panel may require a service upgrade or load-side tap depending on system size.',
        ],
        bullets: [
          'Request a 3D shade and layout model rather than a rough panel count.',
          'Confirm whether fire-setback walkways affect usable square footage.',
        ],
      },
    ],
    disclaimer:
      'Note: Every property is unique. A licensed site assessment confirms structural capacity, local fire codes, and utility requirements.',
  },
  {
    slug: 'solar-panels-and-battery-storage',
    category: 'BATTERY STORAGE',
    title: 'Solar Panels and Battery Storage: When Pairing Makes Sense',
    subtitle:
      'Understand how home batteries complement solar generation, what happens during grid outages, and when a battery-ready inverter is enough.',
    excerpt:
      'Explore backup priorities, time-of-use utility plans, and how to decide between adding storage now or leaving room for later.',
    readTime: '6 min read',
    publishedAt: 'October 18, 2026',
    author: 'Ecovanta Editorial Team',
    coverImage: MEDIA.serviceBattery,
    sections: [
      {
        heading: 'Why Grid-Tied Solar Alone Turns Off in Outages',
        paragraphs: [
          'Many homeowners are surprised to learn that standard grid-tied solar automatically shuts down during a blackout. This anti-islanding rule protects utility line workers repairing downed wires.',
          'Adding a battery with an automatic transfer switch isolates your home from the grid so your solar array can safely keep charging the battery and powering selected circuits.',
        ],
      },
      {
        heading: 'Backup Resilience vs. Bill Optimization',
        paragraphs: [
          'Depending on your utility plan, battery storage serves two different jobs: outage protection and shifting daytime solar electricity into evening hours when buyback rates are low.',
        ],
        bullets: [
          'Whole-home backup vs. essential-loads sub-panel (Wi-Fi, fridge, lights, select outlets).',
          'Lithium-iron-phosphate (LFP) chemistry offers strong thermal stability and cycle longevity.',
        ],
      },
      {
        heading: 'Planning Ahead for Future Storage',
        paragraphs: [
          'If a battery is outside your budget today, choosing a hybrid or battery-ready inverter architecture during initial installation avoids costly electrical re-wiring later.',
        ],
      },
    ],
    disclaimer:
      'Note: Backup duration depends on battery kWh capacity, real-time appliance draw, and seasonal solar recharge.',
  },
  {
    slug: 'questions-to-ask-a-solar-installer',
    category: 'PLANNING & MAINTENANCE',
    title: '7 Questions to Ask a Solar Installer Before Signing Anything',
    subtitle:
      'Cut through sales pitches with practical questions about equipment warranties, workmanship coverage, permitting timelines, and real support.',
    excerpt:
      'A practical checklist for evaluating proposals, workmanship warranties, inverter choices, and post-installation support.',
    readTime: '7 min read',
    publishedAt: 'October 22, 2026',
    author: 'Ecovanta Editorial Team',
    coverImage: MEDIA.blogQuestionsCover,
    sections: [
      {
        heading: 'Separate Marketing Claims from Engineering Facts',
        paragraphs: [
          'A trustworthy solar partner welcomes technical questions and puts every promise in writing. Before signing an agreement, ask how production numbers were modeled and who handles each phase.',
        ],
        bullets: [
          'Who performs the actual installation—in-house crews or subcontractors?',
          'How long is the roof-penetration workmanship warranty, and what does it cover?',
          'What utility rate escalation rate did you assume in the savings estimate?',
          'Are main panel upgrades, trenching, or HOA fees included in the quoted price?',
          'What happens if permitting or utility interconnection takes longer than expected?',
        ],
      },
      {
        heading: 'Inspecting Equipment and Monitoring Access',
        paragraphs: [
          'Make sure you retain full owner-level access to your monitoring portal, inverter serial records, and warranty documentation upon handover.',
        ],
      },
    ],
    disclaimer:
      'Note: Always verify contractor licensing, insurance, and local utility interconnection rules before approving final site drawings.',
  },
  {
    slug: 'how-to-read-a-solar-proposal',
    category: 'SOLAR BASICS',
    title: 'How to Read a Solar Proposal Without the Jargon',
    subtitle:
      'Decode kW vs. kWh, DC-to-AC ratios, degradation curves, and financing fees so you can compare quotes apples-to-apples.',
    excerpt:
      'Understand system size, annual kWh yield, inverter specs, and financing fine print when reviewing solar quotes.',
    readTime: '6 min read',
    publishedAt: 'October 26, 2026',
    author: 'Ecovanta Editorial Team',
    coverImage: MEDIA.servicesHero,
    sections: [
      {
        heading: 'kW (Power) vs. kWh (Energy)',
        paragraphs: [
          'System size is measured in kilowatts (kW DC)—the nameplate capacity of your panels combined. What actually reduces your electricity bill is kilowatt-hours (kWh) produced over the year.',
          'Two proposals with the same 10 kW size can generate very different annual kWh depending on roof azimuth, shading, and inverter clipping.',
        ],
      },
      {
        heading: 'Look Closely at Cash Price vs. Financed Dealer Fees',
        paragraphs: [
          'Low advertised interest rates often include substantial lender dealer fees baked into the principal loan amount. Always ask for the baseline cash price alongside any monthly payment schedule.',
        ],
        bullets: [
          'Verify expected Year-1 kWh output and annual panel degradation (typically ~0.4%–0.5%/yr).',
          'Check whether utility fixed monthly customer charges are separated from energy offset math.',
        ],
      },
    ],
    disclaimer:
      'Note: Ecovanta provides transparent side-by-side proposal walkthroughs during our introductory consultation.',
  },
];

export function getBlogBySlug(slug: string | undefined): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
