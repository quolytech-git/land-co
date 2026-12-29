import { MEDIA } from './media';
import type { FaqItem } from './siteData';

export interface ServiceDetail {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  heroHeadingLead: string;
  heroHeadingAccent: string;
  tagline: string;
  description: string;
  image: string;
  bullets: string[];
  includes: string[];
  considerations: string[];
  metrics: { label: string; value: string }[];
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: 'residential-solar',
    number: '01',
    title: 'Residential Solar Installation',
    shortTitle: 'Residential Solar',
    heroHeadingLead: 'Residential Solar',
    heroHeadingAccent: 'Designed Around Your Property',
    tagline: 'Thoughtfully engineered rooftop arrays built for Texas homes.',
    description:
      'Custom home solar systems designed around your roof architecture, household electricity habits, and aesthetic preferences.',
    image: MEDIA.serviceResidential,
    bullets: [
      'Custom roof layout and shade analysis',
      'Clean matte-black hardware options',
      'Permitting and utility interconnection coordination',
      'Full homeowner monitoring walkthrough',
    ],
    includes: [
      'Detailed roof geometry, azimuth, and tree-shade evaluation',
      'System sizing calibrated to 12 months of household kWh usage',
      'Engineered mounting, flashing, and neat conduit routing',
      'City permitting, HOA coordination support, and utility PTO',
    ],
    considerations: [
      'Roof age, structural framing, and remaining shingle or metal life',
      'Current main electrical panel capacity and breaker space',
      'Local utility net metering or solar buyback policies',
      'Potential future additions such as EV charging or battery backup',
      'Shading patterns across winter and summer sun angles',
    ],
    metrics: [
      { label: 'Typical Size', value: '6 – 14 kW' },
      { label: 'Install Window', value: '1 – 3 Days' },
      { label: 'Panel Warranty', value: '25 Years' },
    ],
  },
  {
    slug: 'commercial-solar',
    number: '02',
    title: 'Commercial Solar Solutions',
    shortTitle: 'Commercial Solar',
    heroHeadingLead: 'Commercial Solar',
    heroHeadingAccent: 'Designed Around Your Property',
    tagline: 'Scalable clean power aligned with daytime business operations.',
    description:
      'Turn underutilized warehouse, office, or retail roof space into predictable daytime electricity generation for your business.',
    image: MEDIA.serviceCommercial,
    bullets: [
      'Interval meter & daytime load profiling',
      'Ballasted or structurally anchored racking',
      'Minimal disruption to daily operations',
      'Clear project milestones and documentation',
    ],
    includes: [
      '15-minute interval load review against commercial utility tariffs',
      'Structural roof engineering and wind-load compliant racking design',
      'Phased safety-first site scheduling around business hours',
      'Commissioning reports and ongoing facility monitoring setup',
    ],
    considerations: [
      'Roof membrane type, warranty status, and structural load limits',
      'Three-phase service equipment and transformer capacity',
      'Local utility net metering or demand-charge structures',
      'Potential future additions such as fleet EV chargers',
      'Tax, depreciation, and local incentive eligibility verification',
    ],
    metrics: [
      { label: 'Typical Size', value: '25 – 250+ kW' },
      { label: 'Peak Alignment', value: 'Daytime Loads' },
      { label: 'System Life', value: '25 – 30+ Yrs' },
    ],
  },
  {
    slug: 'battery-storage',
    number: '03',
    title: 'Solar Battery Storage',
    shortTitle: 'Battery Storage',
    heroHeadingLead: 'Battery Storage',
    heroHeadingAccent: 'Designed Around Your Property',
    tagline: 'Store surplus solar power for evening comfort and outage resilience.',
    description:
      'Pair your solar array with safe lithium-iron-phosphate storage to cover evening peaks and keep essential circuits running when the grid dips.',
    image: MEDIA.serviceBattery,
    bullets: [
      'Essential-circuit or whole-home backup planning',
      'Safe LFP battery chemistry options',
      'Smart time-of-use discharge scheduling',
      'Clean indoor or outdoor wall mounting',
    ],
    includes: [
      'Critical-load audit to prioritize HVAC, refrigeration, and connectivity',
      'Seamless automatic transfer switch and inverter pairing',
      'Thermal-safe placement planning for Texas garage or exterior walls',
      'Custom reserve thresholds and storm-watch app configuration',
    ],
    considerations: [
      'Which appliances and sub-panel circuits need backup power',
      'Compatibility with existing solar inverters if retrofitting',
      'Local utility time-of-use or battery export rules',
      'Modular expansion space if energy needs grow later',
      'Clearance and fire-code mounting requirements',
    ],
    metrics: [
      { label: 'Modular Capacity', value: '13.5 – 40+ kWh' },
      { label: 'Switchover', value: 'Sub-Second' },
      { label: 'Chemistry', value: 'LFP Safe' },
    ],
  },
  {
    slug: 'solar-consultation',
    number: '04',
    title: 'Solar Consultation',
    shortTitle: 'Solar Consultation',
    heroHeadingLead: 'Solar Consultation',
    heroHeadingAccent: 'Designed Around Your Property',
    tagline: 'Objective guidance before you sign any contract or install hardware.',
    description:
      'Not sure where to start or comparing quotes from multiple installers? Get clear, pressure-free answers rooted in your property data.',
    image: MEDIA.serviceConsultation,
    bullets: [
      'Side-by-side proposal comparison review',
      'Honest roof & shading feasibility check',
      'Clear breakdown of assumptions and warranties',
      'Actionable roadmap tailored to your timeline',
    ],
    includes: [
      'Independent walkthrough of electricity bills and consumption habits',
      'Objective comparison of panel, microinverter, and string architectures',
      'Identification of hidden exclusions or overly optimistic savings claims',
      'Written next-step checklist whether you proceed now or wait',
    ],
    considerations: [
      'Current electricity contract terms and expiration dates',
      'Roof condition and planned home renovations',
      'Local utility interconnection timelines and caps',
      'Budget preferences across cash purchase vs. financing',
      'Whether phased solar-first, battery-later makes more sense',
    ],
    metrics: [
      { label: 'Session Format', value: '1-on-1 Advisory' },
      { label: 'Pressure Level', value: 'Zero' },
      { label: 'Deliverable', value: 'Clear Roadmap' },
    ],
  },
];

export const SERVICE_HOW_IT_WORKS = [
  {
    number: '01',
    title: 'Share',
    description:
      'Tell us about your property, address, and a recent electricity bill so we understand your baseline.',
  },
  {
    number: '02',
    title: 'Review',
    description:
      'We evaluate aerial roof geometry, shading, utility tariffs, and technical feasibility for your location.',
  },
  {
    number: '03',
    title: 'Compare',
    description:
      'Explore clear options side by side—equipment, layout, storage readiness, and realistic production numbers.',
  },
  {
    number: '04',
    title: 'Decide',
    description:
      'Move forward on your own schedule with transparent scope, permits, and dedicated installation coordination.',
  },
];

export const SERVICE_FAQS: FaqItem[] = [
  {
    question: 'What information do I need to get started?',
    answer:
      'Just your property address, a brief note on your goals (home, business, or storage), and—if handy—one or two recent electricity bills showing monthly kWh usage.',
  },
  {
    question: 'Can you guarantee a specific level of savings?',
    answer:
      'No ethical solar advisor guarantees exact dollar savings because utility rates, weather, and household habits change. Instead, we provide conservative, transparent production estimates based on verified site data.',
  },
];

export function getServiceBySlug(slug: string | undefined): ServiceDetail | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
