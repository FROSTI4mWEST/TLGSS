import type { ServiceSlug } from '../utils/routing';

export const LOGO_URL = '/assets/logo.png';
export const HERO_VIDEO_URL = '/assets/security.mp4';
export const HERO_OFFICER_VIDEO_URL = '/assets/stick-mn.webm';

export const IMAGES = {
  heroPerimeter: '/assets/security-2-optimized.jpg',
  heroCommand: 'https://images.unsplash.com/photo-1771402899438-55fd9b239c6f?auto=format&fit=crop&w=1200&q=75',
  aboutTeam: 'https://images.unsplash.com/photo-1573164574511-73c773193279?auto=format&fit=crop&w=1200&q=75',
  serviceEscort: '/assets/security-3-optimized.jpg',
  serviceSurveillance: 'https://images.unsplash.com/photo-1604933762021-54a5858c9832?auto=format&fit=crop&w=1200&q=75',
  serviceAccess: 'https://images.unsplash.com/photo-1624320663716-d607f076cc12?auto=format&fit=crop&w=1200&q=75',
} as const;

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaPath: string;
}

export interface SecurityServiceItem {
  slug: ServiceSlug;
  title: string;
  coverage: string;
  deploymentTime: string;
  category: 'site-security' | 'logistics-tech';
  featured?: boolean;
  summary: string;
  image: string;
  imageAlt: string;
  serviceDetails: { title: string; description: string }[];
  capabilities: string[];
  shiftProtocol: string[];
  unitStandard: string;
}

export interface ClientPartnerItem {
  id: string;
  monogram: string;
  name: string;
  sector: string;
  category: 'commercial-public' | 'industrial-logistics';
  corridor: string;
  serviceSlug: ServiceSlug;
  scopeSummary: string;
  sinceYear: string;
}

export interface BriefingArticle {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const COMPANY_INFO = {
  name: 'TLG Security Service',
  shortName: 'TLG SS',
  parentNote: 'Licensed Commercial, Residential, Institutional & Industrial Protection',
  locationLine: 'TLG Operations Hub, Kumasi, Ashanti Region, Ghana (Nationwide Coverage)',
  postal: 'P.O. Box TLG 412, Ashanti Region, Ghana',
  phone: '0598591329',
  dispatch: '+233 24 910 8820',
  email: 'operations@tlgsec.com',
  hours: '24/7 Tactical Dispatch · Admin Office Mon to Fri, 7:30 AM to 5:00 PM',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'rapid-deployment',
    kicker: 'TLG SECURITY SERVICE',
    headline: 'Protecting People & Property 24/7',
    description:
      'Dedicated physical guarding, mobile patrol units, asset escorts, and 24-hour CCTV surveillance for businesses, residential estates, institutions, and industrial sites.',
    ctaLabel: 'Our Services',
    ctaPath: '/services',
  },
  {
    id: 'command-control',
    kicker: 'COMMAND & PATROL',
    headline: 'Zero-Gap Site & Patrol Coverage',
    description:
      'Vetted security personnel, smart CCTV monitoring towers, and visitor screening keeping communities, commercial facilities, and transit routes secure.',
    ctaLabel: 'Request Site Audit',
    ctaPath: '/contact',
  },
];

export const ABOUT_HIGHLIGHTS: string[] = [
  'Licensed by Ghana’s Ministry of the Interior',
  '24/7 patrols and rapid response',
  'GPS tracking and CCTV command oversight',
];

export const SERVICES: SecurityServiceItem[] = [
  {
    slug: 'mine-perimeter',
    title: 'Manned Guarding & Patrols',
    coverage: 'Fixed Posts & Mobile Patrols',
    deploymentTime: 'Scheduled After Site Review',
    category: 'site-security',
    summary:
      'Uniformed officers provide a visible presence at entrances and key locations, while patrols focus on the areas and hours identified in your site assessment. Post instructions, patrol routes, reporting contacts, and supervisor check-ins are agreed with you before service begins. Coverage can be shaped for residential estates, offices, schools, healthcare facilities, warehouses, and industrial sites.',
    image: IMAGES.heroPerimeter,
    imageAlt: 'Security officer in a high-visibility vest monitoring an event crowd',
    unitStandard: 'Officers, post instructions & supervisor support',
    serviceDetails: [
      {
        title: 'Posts matched to your site',
        description:
          'During planning, we identify the entrances, reception points, and work areas that need a staffed presence. Each post receives clear duties, access instructions, and the contact details needed to handle day-to-day questions.',
      },
      {
        title: 'Patrols with a defined purpose',
        description:
          'Patrol areas and timings are agreed around the layout of the property, operating hours, and the risks identified with your team. Officers record completed checks and report unusual activity rather than relying on an unspecified patrol promise.',
      },
      {
        title: 'Consistent records and handovers',
        description:
          'Shift notes capture incidents, access issues, and open follow-ups. The outgoing officer briefs the next team, while supervisors and your nominated site contact receive escalations through the agreed communication channel.',
      },
    ],
    capabilities: [
      'Manned posts for entrances, reception points, and designated zones',
      'Patrol schedules focused on agreed access points and vulnerable areas',
      'Visitor guidance and incident logging using your site procedures',
      'Shift handovers that pass on open issues and updated instructions',
      'Supervisor check-ins and escalation to your nominated site contact',
    ],
    shiftProtocol: [
      'Review handover notes, site instructions, and any unresolved incidents',
      'Confirm post assignments, communications, and required equipment',
      'Complete agreed patrols and record notable activity or access concerns',
      'Escalate incidents to the nominated site contact and emergency services when appropriate',
      'Record the shift handover so the next team has current information',
    ],
  },
  {
    slug: 'bullion-escort',
    title: 'Cash-in-Transit & Escort',
    coverage: 'Cash & Valuable Cargo Escort',
    deploymentTime: 'Planned Per Journey',
    category: 'logistics-tech',
    featured: true,
    summary:
      'A coordinated escort service for cash and other valuable consignments, planned around agreed collection and delivery points. Before a journey, the client and operations team confirm timing, authorized contacts, communication arrangements, and custody handoff requirements. Staffing, equipment, route arrangements, and any applicable licensing requirements are confirmed as part of the agreed scope.',
    image: IMAGES.serviceEscort,
    imageAlt: 'Uniformed security officer on duty at an outdoor event',
    unitStandard: 'Escort arrangements scoped to each journey',
    serviceDetails: [
      {
        title: 'Agreed journey plan',
        description:
          'Before departure, the client and operations team confirm collection and delivery points, timing, authorized contacts, communications, and the custody handoff process. The service scope is set for the specific consignment and journey.',
      },
      {
        title: 'Communication during transit',
        description:
          'The escort team follows the agreed check-in plan and reports relevant delays, vehicle problems, or changes that affect the journey. Any additional tracking or support is included only when confirmed in the service arrangement.',
      },
      {
        title: 'Controlled handoff',
        description:
          'At the destination, the team follows the agreed recipient-verification and transfer procedure. Completion and any discrepancy are recorded and raised with the designated client contact before the job is closed.',
      },
    ],
    capabilities: [
      'Journey planning around approved collection and delivery arrangements',
      'Confirmation of authorized contacts and handoff procedures',
      'Pre-departure checks for agreed vehicles and communications equipment',
      'Progress updates and escalation of delays or other exceptions',
      'Documented custody handoff at the agreed destination',
    ],
    shiftProtocol: [
      'Confirm journey details, client contacts, and delivery instructions',
      'Check agreed equipment and verify cargo handoff requirements',
      'Maintain communication through the journey and report exceptions',
      'Complete the arrival handoff and record completion with the client',
    ],
  },
  {
    slug: 'command-surveillance',
    title: '24/7 CCTV & Alarm Response',
    coverage: 'Camera Monitoring & Alarm Escalation',
    deploymentTime: 'Planned After Site Survey',
    category: 'logistics-tech',
    summary:
      'Camera monitoring and alarm escalation for sites that need additional oversight beyond physical guard posts. A site survey helps identify priority areas, suitable camera coverage, power and connectivity needs, and who should receive alerts. Monitoring, recording, and any patrol response are set up according to the equipment available and the service scope agreed with the client.',
    image: IMAGES.serviceSurveillance,
    imageAlt: 'Black woman working at a laptop in an office',
    unitStandard: 'Monitoring plan, escalation contacts & response coordination',
    serviceDetails: [
      {
        title: 'Coverage planned on site',
        description:
          'A site review helps determine which entrances, boundaries, or operational areas need camera visibility. Camera position, lighting, power, connectivity, recording, and any privacy-sensitive areas are considered before equipment or monitoring is agreed.',
      },
      {
        title: 'Alerts handled against a clear plan',
        description:
          'The client and monitoring team agree which alerts matter, who should be contacted, and what to do when activity needs attention. When available footage cannot confirm an event, the issue is escalated rather than treated as verified.',
      },
      {
        title: 'System issues made visible',
        description:
          'Camera or connection outages that affect agreed coverage are noted and sent to the designated contact for follow-up. Patrol response, backup power, video retention, and other technical features are included only when confirmed for the site.',
      },
    ],
    capabilities: [
      'Review of camera views for entrances, perimeters, and other priority zones',
      'Alarm triage against the agreed site instructions and escalation contacts',
      'Incident notes with relevant times and available camera references',
      'Coordination with on-site staff or patrol resources when included in the plan',
      'Reporting of camera, power, or connectivity faults for follow-up',
    ],
    shiftProtocol: [
      'Confirm active cameras, priority areas, and escalation contacts',
      'Review available feeds and alerts according to the monitoring plan',
      'Log relevant activity and notify the appropriate contact of incidents',
      'Coordinate an agreed response when an alert requires on-site attention',
      'Report equipment or connection issues that affect coverage',
    ],
  },
  {
    slug: 'access-control',
    title: 'Gatehouse & Access Control',
    coverage: 'Visitor, Delivery & Vehicle Entry',
    deploymentTime: 'Planned Around Site Operations',
    category: 'site-security',
    summary:
      'Gatehouse and reception officers help manage who enters, why they are visiting, and where they are authorized to go. The process is agreed with the client so staff can verify visitors, coordinate deliveries, keep accurate entry records, and refer exceptions to the right contact. Any searches or use of access-control technology are limited to the approved site policy and applicable requirements.',
    image: IMAGES.serviceAccess,
    imageAlt: 'Black South African man speaking over a communications handset beside a fenced perimeter',
    unitStandard: 'Gatehouse officers & client-approved procedures',
    serviceDetails: [
      {
        title: 'Visitor check-in',
        description:
          'Officers confirm the purpose of a visit and check authorization using the contacts, lists, or passes approved by your organization. Visitors are directed to the right location, and entries are recorded using the agreed process.',
      },
      {
        title: 'Deliveries and vehicle movements',
        description:
          'Drivers and deliveries are matched with expected information or the receiving department before entry. Vehicle arrival and exit details can be logged to support site accountability and make it easier to follow up on exceptions.',
      },
      {
        title: 'Fair, privacy-aware escalation',
        description:
          'When instructions conflict or authorization is unclear, officers contact the designated site representative instead of making assumptions. Personal information and any screening activity are handled under the site policy and applicable requirements.',
      },
    ],
    capabilities: [
      'Visitor check-in and authorization against client-approved contacts or lists',
      'Delivery coordination with the receiving department or site contact',
      'Vehicle entry and exit records using the agreed site process',
      'Clear directions for visitors, contractors, and drivers',
      'Consistent escalation when credentials or instructions cannot be confirmed',
    ],
    shiftProtocol: [
      'Review access instructions, expected visitors, and delivery information',
      'Check available registers, communication tools, and entry equipment',
      'Verify authorization and record entries using the agreed procedure',
      'Refer exceptions to the designated site contact before granting access',
      'Pass on open issues and relevant activity during shift handover',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Site Security Audit',
    description: 'Assess entry points, perimeter blind spots, and property risks on site',
    bgClass: 'bg-[#0D4423]',
    textClass: 'text-white',
    subTextClass: 'text-white/90',
    iconName: 'shield' as const,
  },
  {
    number: '02',
    title: 'Deployment Plan',
    description: 'Agree on a security plan for your site',
    bgClass: 'bg-[#B58B2A]',
    textClass: 'text-[#0E2416]',
    subTextClass: 'text-[#0E2416]/90',
    iconName: 'shield' as const,
  },
  {
    number: '03',
    title: '24/7 Coverage',
    description: 'Deploy officers with command and dispatch support',
    bgClass: 'bg-[#242B27]',
    textClass: 'text-white',
    subTextClass: 'text-white/90',
    iconName: 'radar' as const,
  },
];

export const CLIENT_PARTNERS: ClientPartnerItem[] = [
  {
    id: 'client-ejisu-residences',
    monogram: 'ERR',
    name: 'Ejisu Ridge Gated Residences',
    sector: 'Residential Estate Security',
    category: 'commercial-public',
    corridor: 'Ejisu / Ashanti Region',
    serviceSlug: 'mine-perimeter',
    scopeSummary:
      'Gatehouse security and nightly patrols for a 65-home estate.',
    sinceYear: '2021',
  },
  {
    id: 'client-kejetia-plaza',
    monogram: 'KTP',
    name: 'Kejetia Commercial Trade Plaza',
    sector: 'Retail & Office Complex',
    category: 'commercial-public',
    corridor: 'Kumasi Central District',
    serviceSlug: 'access-control',
    scopeSummary:
      'Concourse security, loading bay checks, and parking surveillance.',
    sinceYear: '2022',
  },
  {
    id: 'client-st-jude-medical',
    monogram: 'SJM',
    name: 'St. Jude Medical & Diagnostic Centre',
    sector: 'Healthcare Campus Protection',
    category: 'commercial-public',
    corridor: 'Ahodwo / Kumasi',
    serviceSlug: 'command-surveillance',
    scopeSummary:
      'Access control, reception security, and CCTV monitoring.',
    sinceYear: '2023',
  },
  {
    id: 'client-ashanti-banking-transit',
    monogram: 'AMB',
    name: 'Ashanti Metro Banking & Cash Logistics',
    sector: 'Financial & Cash Transit',
    category: 'industrial-logistics',
    corridor: 'Kumasi to Accra Route',
    serviceSlug: 'bullion-escort',
    scopeSummary:
      'Cash escorts with live tracking and secure handoffs.',
    sinceYear: '2022',
  },
  {
    id: 'client-tlg-mining-industrial',
    monogram: 'TLG',
    name: 'TLG Mining & Industrial Operations',
    sector: 'Industrial & Mining Sites',
    category: 'industrial-logistics',
    corridor: 'Ashanti & Western Belts',
    serviceSlug: 'mine-perimeter',
    scopeSummary:
      'Yard patrols, equipment access control, and rapid response.',
    sinceYear: '2021',
  },
  {
    id: 'client-tarkwa-freight',
    monogram: 'THF',
    name: 'Tema & Tarkwa Freight & Fuel Depots',
    sector: 'Supply Chain & Energy Hubs',
    category: 'industrial-logistics',
    corridor: 'National Freight Corridors',
    serviceSlug: 'command-surveillance',
    scopeSummary:
      'Warehouse patrols, tanker alerts, and fleet access control.',
    sinceYear: '2024',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Licensed & Strictly Vetted',
    description:
      'Officers are vetted, licensed, and trained in professional de-escalation.',
    iconName: 'shield' as const,
  },
  {
    title: 'Experienced Field Supervisors',
    description:
      'Experienced supervisors support sites, patrol teams, and logistics operations.',
    iconName: 'users' as const,
  },
  {
    title: 'Clear Service Plans',
    description:
      'A plan tailored to your site, backed by 24/7 dispatch.',
    iconName: 'shield' as const,
  },
  {
    title: 'Fast Deployment',
    description:
      'Teams can be deployed within 48 hours after your site assessment.',
    iconName: 'radar' as const,
  },
];

export const BRIEFING_ARTICLES: BriefingArticle[] = [
  {
    slug: 'tlg-expands-thermal-perimeter-towers',
    title: 'TLG Security Deploys Solar CCTV & Thermal Units Across Commercial & Industrial Sites',
    date: 'December 2, 2026',
    category: 'Field Operations',
    excerpt:
      'New autonomous solar-powered PTZ and motion radar units eliminate night blind spots around estates, warehouses, campuses, and industrial yards.',
    image: IMAGES.serviceSurveillance,
    imageAlt: 'Black woman working at a laptop in an office',
    paragraphs: [
      'TLG Security Service has completed the rollout of twelve new solar-powered surveillance units protecting commercial warehouses, gated residential developments, and industrial yards across Ghana.',
      'Engineered to stay online even during grid outages and heavy weather, each tower streams encrypted live video directly into our 24/7 Situation Room.',
      'Paired with motorized rapid-response patrol teams, average alarm verification and response times have dropped below four minutes.',
    ],
  },
  {
    slug: 'vpshr-human-rights-mining-training',
    title: 'Annual Public Safety, De-Escalation & Hospitality Guard Certification Completed',
    date: 'November 14, 2026',
    category: 'Training & Standards',
    excerpt:
      '140 TLG personnel complete conflict resolution, visitor hospitality, and human-rights standards refresher modules.',
    image: IMAGES.aboutTeam,
    imageAlt: 'Black women collaborating around a table in an office meeting',
    paragraphs: [
      'Protecting public businesses, hospitals, schools, and residential communities requires firm perimeter discipline paired with courteous, respectful communication.',
      'This quarter, 140 TLG Security Service officers and site supervisors completed mandatory conflict de-escalation, emergency first aid, and human-rights compliance certification.',
      'Every reception post and patrol unit remains accountable to digital incident logging and unannounced supervisor spot audits.',
    ],
  },
  {
    slug: 'biometric-gatehouse-upgrade-notice',
    title: 'Service Update: Digital Visitor Pass & Fleet Screening Rollout',
    date: 'October 28, 2026',
    category: 'Client Advisory',
    excerpt:
      'Faster digital QR visitor passes and automated delivery manifest verification take effect across TLG-managed corporate gates and estates.',
    image: IMAGES.serviceAccess,
    imageAlt: 'Black South African man speaking over a communications handset beside a fenced perimeter',
    paragraphs: [
      'Corporate offices, gated estates, and logistics facilities managed by TLG Security Service can now issue pre-authorized digital visitor passes directly through our gatehouse portal.',
      'Rugged gatehouse tablets verify visitor passes, delivery permits, and vehicle exit clearances in under thirty seconds without slowing rush-hour traffic.',
      'Contact our 24/7 Situation Room desk to enable digital visitor screening at your property.',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'licensing',
    category: 'Compliance & Licensing',
    question: 'Who can hire TLG Security Service, and are you licensed in Ghana?',
    answer:
      'We protect homes, businesses, schools, hospitals, and industrial sites. TLG is licensed by Ghana’s Ministry of the Interior.',
  },
  {
    id: 'deployment',
    category: 'Deployment',
    question: 'How quickly can service begin?',
    answer:
      'After a site assessment and service plan, teams can often be deployed within 48 hours.',
  },
  {
    id: 'escort',
    category: 'Escort & Transit',
    question: 'How do you protect cash and cargo in transit?',
    answer:
      'Trained escorts, vehicle tracking, and planned routes protect each journey.',
  },
  {
    id: 'tech',
    category: 'Technology & CCTV',
    question: 'Can TLG monitor our existing home or business CCTV cameras?',
    answer:
      'Yes. We can connect existing cameras or install solar CCTV and alarm systems.',
  },
  {
    id: 'response',
    category: '24/7 Dispatch',
    question: 'What is your emergency response time for alarm or patrol alerts?',
    answer:
      'Active commercial zones and partner estates are covered by motorized patrol vehicles linked by encrypted VHF radio to the 24/7 Situation Room for rapid physical backup.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Officer on Duty',
    category: 'Perimeter & Patrol',
    image: IMAGES.heroPerimeter,
    caption: 'A high-visibility security officer watches over event attendees.',
  },
  {
    id: 'g2',
    title: 'Lagos Public Event Security',
    category: 'Perimeter & Patrol',
    image: IMAGES.heroCommand,
    caption: 'Uniformed personnel support crowd safety at a public event in Lagos.',
  },
  {
    id: 'g3',
    title: 'Office Team Coordination',
    category: 'Command & Tech',
    image: IMAGES.aboutTeam,
    caption: 'Colleagues meet around a table to coordinate their work.',
  },
  {
    id: 'g4',
    title: 'Security Officer on Duty',
    category: 'Perimeter & Patrol',
    image: IMAGES.serviceEscort,
    caption: 'A uniformed security officer stands watch at an outdoor event.',
  },
  {
    id: 'g5',
    title: 'Operations Desk',
    category: 'Command & Tech',
    image: IMAGES.serviceSurveillance,
    caption: 'A Black woman works at a laptop in an office.',
  },
  {
    id: 'g6',
    title: 'Field Communications',
    category: 'Perimeter & Patrol',
    image: IMAGES.serviceAccess,
    caption: 'A Black man speaks over a communications handset beside a fenced perimeter.',
  },
];
