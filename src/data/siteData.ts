import { MEDIA } from './media';

export interface NavItem {
  label: string;
  path: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export const CONTACT_INFO = {
  email: 'hello@ecovanta.com',
  emailHref: 'mailto:hello@ecovanta.com',
  phone: '+1 (555) 014-2086',
  phoneHref: 'tel:+15550142086',
  address: '125 Greenway Avenue, Austin, TX 78701, USA',
  hours: 'Monday–Friday, 9:00 AM–5:00 PM',
  serviceArea: 'Across homes and businesses in Texas',
};

export const HERO_STATS = [
  {
    value: 500,
    suffix: '+',
    decimals: 0,
    label: 'Projects Planned',
  },
  {
    value: 12,
    suffix: '+',
    decimals: 0,
    label: 'Years of Combined Experience',
  },
  {
    value: 4.9,
    suffix: '/5',
    decimals: 1,
    label: 'Customer Rating',
  },
];

export interface GlassFeatureHighlight {
  id: string;
  eyebrow: string;
  metric: string;
  title: string;
  description: string;
  image: string;
  tag: string;
}

export const GLASS_SOLAR_CARDS: GlassFeatureHighlight[] = [
  {
    id: 'smart-roof',
    eyebrow: 'SMART INTEGRATION',
    metric: '22.4% Efficiency',
    title: 'Architectural Roof Alignment',
    description:
      'Low-profile matte black arrays engineered to blend seamlessly with limestone, metal, and architectural shingle roofs.',
    image: MEDIA.smartHomeSolar,
    tag: 'Residential Design',
  },
  {
    id: 'cell-telemetry',
    eyebrow: 'CELL CLARITY',
    metric: '25-Yr Output Spec',
    title: 'Monocrystalline Precision',
    description:
      'High-yield N-type cells selected for Texas heat tolerance, consistent afternoon generation, and long-term durability.',
    image: MEDIA.solarInsightCard,
    tag: 'Performance Data',
  },
  {
    id: 'ground-field',
    eyebrow: 'OPEN ACREAGE',
    metric: 'Custom Orientation',
    title: 'Ground-Mount Flexibility',
    description:
      'When roof pitch or shading limits capacity, ground-mounted steel racking captures peak solar angles across open land.',
    image: MEDIA.projectGroundMount,
    tag: 'Land & Estates',
  },
];

export interface BenefitCard {
  number: string;
  title: string;
  description: string;
  variant: 'lime' | 'stone' | 'dark';
}

export const BENEFITS: BenefitCard[] = [
  {
    number: '01',
    title: 'Understand Your Energy Costs',
    description:
      'Gain clearer visibility into daytime consumption, rate structures, and how solar generation aligns with your monthly usage.',
    variant: 'lime',
  },
  {
    number: '02',
    title: 'Choose a More Sustainable Option',
    description:
      'Generate clean electricity directly on your property and reduce reliance on conventional grid supply year after year.',
    variant: 'stone',
  },
  {
    number: '03',
    title: 'Plan for Greater Energy Flexibility',
    description:
      'Prepare your electrical layout for future battery storage, EV charging, or expanding commercial loads without rework.',
    variant: 'dark',
  },
  {
    number: '04',
    title: 'Make an Informed Investment',
    description:
      'Compare equipment tiers, realistic production estimates, and transparent timelines before committing to any hardware.',
    variant: 'stone',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  meta: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Share your electricity goals, property type, and recent utility usage in an introductory conversation with no sales pressure.',
    meta: '15–20 min intro',
  },
  {
    number: '02',
    title: 'Assess',
    description:
      'We review roof geometry, shade exposure, electrical panel capacity, and structural readiness for your site.',
    meta: 'Site & shade review',
  },
  {
    number: '03',
    title: 'Plan',
    description:
      'Review a clear custom proposal comparing panel layouts, optional battery storage, transparent pricing, and realistic output.',
    meta: 'Tailored blueprint',
  },
  {
    number: '04',
    title: 'Install & Support',
    description:
      'Coordinated permitting, clean installation, utility interconnection, and ongoing guidance long after your system switches on.',
    meta: 'Handover & care',
  },
];

export interface ProjectItem {
  id: string;
  category: 'RESIDENTIAL' | 'COMMERCIAL' | 'SOLAR + STORAGE';
  title: string;
  location: string;
  capacity: string;
  image: string;
  summary: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'family-home-rooftop',
    category: 'RESIDENTIAL',
    title: 'Family Home Rooftop',
    location: 'Austin, TX',
    capacity: '9.6 kW Array',
    image: MEDIA.projectHomeRooftop,
    summary:
      'Flush-mounted 24-panel array tailored to a south-west roof plane with clean conduit routing.',
  },
  {
    id: 'warehouse-roof-array',
    category: 'COMMERCIAL',
    title: 'Warehouse Roof Array',
    location: 'Round Rock, TX',
    capacity: '84 kW Commercial',
    image: MEDIA.projectWarehouse,
    summary:
      'Ballasted flat-roof array designed to offset daytime HVAC and cold-storage demand.',
  },
  {
    id: 'carport-with-battery',
    category: 'SOLAR + STORAGE',
    title: 'Carport with Battery',
    location: 'Dripping Springs, TX',
    capacity: '11.2 kW + 27 kWh',
    image: MEDIA.projectCarport,
    summary:
      'Architectural solar canopy paired with dual LFP battery storage and EV charger readiness.',
  },
  {
    id: 'suburban-retrofit',
    category: 'RESIDENTIAL',
    title: 'Suburban Retrofit',
    location: 'Cedar Park, TX',
    capacity: '8.4 kW Array',
    image: MEDIA.projectRetrofit,
    summary:
      'Modern high-efficiency panels integrated onto a classic gabled roof with main panel upgrade.',
  },
  {
    id: 'logistics-centre',
    category: 'COMMERCIAL',
    title: 'Logistics Centre',
    location: 'San Marcos, TX',
    capacity: '140 kW Commercial',
    image: MEDIA.projectLogistics,
    summary:
      'Phased commercial rooftop deployment engineered for predictable peak-shaving performance.',
  },
  {
    id: 'ground-mount-field',
    category: 'SOLAR + STORAGE',
    title: 'Ground-Mount Field',
    location: 'Wimberley, TX',
    capacity: '16.0 kW + Backup',
    image: MEDIA.projectGroundMount,
    summary:
      'Precision steel-racked ground array oriented due south to maximize winter and summer yield.',
  },
];

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  systemTag: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Ecovanta walked us through every line of our proposal without rushing. We knew what our roof could realistically generate before signing anything.',
    name: 'Sarah Whitman',
    role: 'Homeowner · Hillcrest',
    avatar: MEDIA.avatarSarah,
    systemTag: '9.2 kW Rooftop',
  },
  {
    quote:
      'Their commercial team coordinated around our warehouse schedule and kept permitting transparent from start to handover.',
    name: 'Daniel Okafor',
    role: 'Operations Manager · Northfield Logistics',
    avatar: MEDIA.avatarDaniel,
    systemTag: '84 kW Commercial',
  },
  {
    quote:
      'Adding battery storage felt overwhelming until they mapped out our essential circuits clearly. Clean install and thoughtful guidance throughout.',
    name: 'Priya Nair',
    role: 'Homeowner · Lakeside',
    avatar: MEDIA.avatarPriya,
    systemTag: 'Solar + 13.5 kWh',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Is solar suitable for every property?',
    answer:
      'Not always. Roof condition, shade, orientation, local regulations, and energy use all affect suitability. A site assessment helps clarify the options.',
  },
  {
    question: 'Will solar eliminate my electricity bill?',
    answer:
      'Not necessarily. Fixed charges, nighttime usage, seasonal production, and utility policies may mean a bill remains.',
  },
  {
    question: 'Can I add a battery later?',
    answer:
      'In some cases, yes. Compatibility depends on the inverter, system design, and battery technology, so it is best to plan for this early.',
  },
  {
    question: 'How long does installation take?',
    answer:
      'The physical installation may take a few days, but the full project can take longer due to design, permitting, utility approval, and scheduling.',
  },
];

export const ALL_FAQS: FaqItem[] = [
  ...HOME_FAQS,
  {
    question: 'How much does a typical residential solar system cost?',
    answer:
      'System pricing varies based on roof complexity, energy demand, equipment tier, electrical panel upgrades, and whether battery storage is included. We provide itemized proposals so every cost is clear upfront.',
  },
  {
    question: 'How are savings estimates calculated?',
    answer:
      'We model production using local solar irradiance, roof pitch, azimuth, and shading data alongside your actual historical kWh usage and current utility tariff—never inflated assumptions.',
  },
  {
    question: 'How long do solar panels typically last?',
    answer:
      'Quality monocrystalline solar panels are built to operate for 25 to 30+ years, typically backed by a 25-year linear performance warranty.',
  },
  {
    question: 'Do solar panels still work on cloudy days?',
    answer:
      'Yes. Panels continue producing electricity from diffused sunlight on overcast days, though total output is lower than under direct clear-sky sun.',
  },
  {
    question: 'Will solar keep my power on during a grid outage?',
    answer:
      'Standard grid-tied solar shuts down during an outage for utility worker safety unless paired with a properly configured battery storage system and transfer switch.',
  },
  {
    question: 'What happens if my roof needs repairs or replacement soon?',
    answer:
      'If your roof has less than 10 years of remaining life, we generally recommend addressing roof work prior to installation so you avoid paying to remove and reinstall panels later.',
  },
  {
    question: 'Can commercial properties benefit from solar even with high demand charges?',
    answer:
      'Yes, when sized properly around daytime load profiles. Pairing commercial solar with load management or storage can meaningfully reduce peak daytime grid draw.',
  },
  {
    question: 'Are consultations really no-obligation?',
    answer:
      'Yes. Our introductory consultation is designed to help you understand your options and site readiness first. Availability and service area are confirmed when you reach out.',
  },
  {
    question: 'How should I compare two different solar proposals?',
    answer:
      'Compare total system size (kW DC), estimated annual kWh production, inverter architecture, warranty terms, excluded electrical work, and financing fees—not just the headline monthly number.',
  },
];

export const PRICING_FACTORS = [
  'Property roof area, pitch, material, and structural condition',
  'Historical electricity usage and daytime load timing',
  'Panel tier, inverter architecture, and mounting hardware',
  'Optional battery backup capacity and critical-load wiring',
  'Main electrical panel upgrades, permitting, and utility rules',
];

export interface PricingPlan {
  eyebrow: string;
  title: string;
  description: string;
  badge: string;
  highlights: string[];
  variant: 'stone' | 'dark';
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    eyebrow: 'FOR HOMEOWNERS',
    title: 'Home Solar Plan',
    description:
      'Tailored rooftop design sized to your household consumption, roof orientation, and long-term goals.',
    badge: 'Most Popular Starting Point',
    highlights: [
      'Custom 3D roof & shade modeling',
      'Clear annual kWh output projection',
      'Permitting & utility interconnection handled',
      'Battery-ready inverter architecture',
    ],
    variant: 'stone',
  },
  {
    eyebrow: 'FOR BUSINESSES',
    title: 'Business Solar Plan',
    description:
      'Commercial-grade solar planning engineered around daytime operating hours, roof span, and load profiles.',
    badge: 'Commercial & Warehouses',
    highlights: [
      'Interval load & tariff analysis',
      'Minimal disruption installation schedule',
      'Scalable racking for flat or metal roofs',
      'Dedicated commercial project lead',
    ],
    variant: 'dark',
  },
  {
    eyebrow: 'SOLAR + STORAGE',
    title: 'Solar + Storage Plan',
    description:
      'Integrated generation and battery backup to store daytime solar power for evening use and grid outages.',
    badge: 'Resilience & Flexibility',
    highlights: [
      'Essential-circuit or whole-home backup',
      'Smart evening time-of-use discharge',
      'Modular LFP battery expansion options',
      'Unified app monitoring & handover',
    ],
    variant: 'stone',
  },
];

export const PRICING_FAQS: FaqItem[] = [
  {
    question: 'Are consultations free?',
    answer:
      'Our introductory consultation is no-obligation. Availability and service area are confirmed when you get in touch.',
  },
  {
    question: 'Can I pay monthly?',
    answer:
      'Financing depends on the provider, eligibility, location, and terms. Ask us about the options available in your area.',
  },
  {
    question: 'Are incentives included?',
    answer:
      'Incentives and tax rules vary by location and change over time. We’ll help you confirm current eligibility with a qualified local professional.',
  },
];

export const ABOUT_VALUES = [
  {
    number: '01',
    title: 'Clarity',
    description:
      'Plain-English explanations, transparent assumptions, and itemized proposals without hidden fine print.',
    variant: 'stone' as const,
  },
  {
    number: '02',
    title: 'Care',
    description:
      'Respectful site work, tidy conduit routing, and thorough walkthroughs so your property looks better than we found it.',
    variant: 'stone' as const,
  },
  {
    number: '03',
    title: 'Responsibility',
    description:
      'Honest recommendations—including telling you if your roof or shade conditions mean solar isn’t the right fit yet.',
    variant: 'dark' as const,
  },
  {
    number: '04',
    title: 'Continuous Improvement',
    description:
      'Staying current with safer battery chemistries, smarter inverters, and evolving local utility guidelines.',
    variant: 'stone' as const,
  },
];
