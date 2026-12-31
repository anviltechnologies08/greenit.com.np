export type PageKey = 'home' | 'about' | 'solutions' | 'services' | 'customers' | 'careers' | 'contact';

export type SolutionIconName =
  | 'server'
  | 'cpu'
  | 'monitor'
  | 'hardDrive'
  | 'mail'
  | 'mailShield'
  | 'keyRound'
  | 'refresh'
  | 'shield'
  | 'database';

export type ServiceIconName =
  | 'compass'
  | 'fileBar'
  | 'activity'
  | 'wrench'
  | 'graduation'
  | 'users';

export type ClientSectorIconName =
  | 'landmark'
  | 'zap'
  | 'factory'
  | 'building'
  | 'heartPulse'
  | 'radio';

export type ServiceTrack =
  | 'Advisory & Audits'
  | 'Operations & Care'
  | 'Enablement & Staffing';

export interface SolutionFlowNode {
  code: string;
  label: string;
  sublabel: string;
  metric: string;
  signalLabel: string;
  detail: string;
}

export interface SolutionFaq {
  question: string;
  answer: string;
}

export interface SolutionItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  heroImage: string;
  icon: SolutionIconName;
  category:
    | 'Virtualization & VDI'
    | 'Storage & Continuity'
    | 'Email & Messaging'
    | 'Security & Identity'
    | 'Servers & Databases';
  summary: string;
  detailedBrief: string[];
  challenge: string;
  architecture: string;
  integrationLayers: string[];
  outcomes: string[];
  specs: { label: string; value: string }[];
  flowTitle: string;
  flowSubtitle: string;
  flowNodes: [SolutionFlowNode, SolutionFlowNode, SolutionFlowNode, SolutionFlowNode];
  deploymentPhases: { phase: string; title: string; detail: string }[];
  faqs: SolutionFaq[];
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  track: ServiceTrack;
  icon: ServiceIconName;
  shortDesc: string;
  detail: string;
  deliverables: string[];
  responseCommitment: string;
  faqs: SolutionFaq[];
}

export interface CompanyProfileFact {
  label: string;
  value: string;
}

export type PartnerId =
  | 'dell'
  | 'lenovo'
  | 'supermicro'
  | 'nutanix'
  | 'proxmox'
  | 'citrix'
  | 'veeam'
  | 'veritas'
  | 'synology'
  | 'cisco'
  | 'fortinet'
  | 'juniper'
  | 'ubiquiti'
  | 'paloalto'
  | 'trendmicro'
  | 'bitdefender'
  | 'redhat'
  | 'microsoft';

export interface PartnerItem {
  id: PartnerId;
  name: string;
  category:
    | 'Compute & Virtualization'
    | 'Storage & Continuity'
    | 'Networking & Edge'
    | 'Cyber Security & OS';
  role: string;
  focus: string;
}

export interface ClientSectorItem {
  id: string;
  name: string;
  icon: ClientSectorIconName;
  organizationsServed: string;
  flagshipStack: string;
  impactSummary: string;
  deliverables: string[];
}

export interface MethodologyStep {
  step: string;
  title: string;
  summary: string;
  outputs: string;
}

export interface GreenComparisonItem {
  metric: string;
  traditional: string;
  greenIt: string;
}

export interface CaseStudyItem {
  id: string;
  sector: string;
  client: string;
  headline: string;
  metric: string;
  metricContext: string;
  before: string;
  solution: string;
  outcome: string;
  quote: string;
  author: string;
  role: string;
}

export interface CareerRole {
  id: string;
  title: string;
  department: 'Engineering & Support' | 'Growth & Advisory';
  employmentType: 'Full-Time' | 'Full-Time / Part-Time';
  location: string;
  experience: string;
  summary: string;
  requirements: string[];
}

export interface SupportTier {
  id: string;
  name: string;
  audience: string;
  sla: string;
  highlights: string[];
  recommended?: boolean;
}

export type CustomerIndustryCategory =
  | 'Banking & Finance'
  | 'Hydropower & Energy'
  | 'Manufacturing & Trade'
  | 'Public Sector & Agencies'
  | 'Healthcare & Education'
  | 'Corporate & Telecom';

export interface CustomerDeploymentProfile {
  id: string;
  category: CustomerIndustryCategory;
  clientLabel: string;
  location: string;
  engagementTitle: string;
  summary: string;
  solutionsDeployed: string[];
  measuredImpact: string;
  supportModel: string;
}

export interface DirectorProfile {
  id: string;
  name: string;
  role: string;
  photo: string;
}

export const IMAGES = {
  heroDatacenter: '/src/assets/images/hero_green_datacenter_1798539787670.jpg',
  heroFiberBackbone: '/src/assets/images/hero_fiber_backbone_1798690152569.jpg',
  heroKathmanduNoc: '/src/assets/images/hero_kathmandu_noc_1798690152819.jpg',
  heroCloudStorage: '/src/assets/images/hero_cloud_storage_vault_1798690151971.jpg',
  heroVdiWorkspace: '/src/assets/images/hero_vdi_workspace_1798690152293.jpg',
  kathmanduStudio: '/src/assets/images/about_kathmandu_studio_1798539792539.jpg',
  virtualizationInfra: '/src/assets/images/solution_virtualization_infra_1798539787725.jpg',
  networkOperations: '/src/assets/images/service_network_operations_1798539791207.jpg',
  solutionDatabase: '/src/assets/images/sol_database_analytics_1798553616972.jpg',
  solutionStorage: '/src/assets/images/sol_enterprise_storage_1798553617237.jpg',
  solutionContinuity: '/src/assets/images/sol_business_continuity_1798553621912.jpg',
  solutionSecurity: '/src/assets/images/sol_cyber_security_1798553982264.jpg',
  solutionEmailSecurity: '/src/assets/images/sol_email_security_1798553623726.jpg',
  solutionVdi: '/src/assets/images/sol_vdi_workspace_1798553618877.jpg',
} as const;

export const HERO_BACKGROUND_SLIDES = [
  {
    id: 'green-datacenter',
    src: IMAGES.heroDatacenter,
    objectPosition: 'object-[65%_center] sm:object-center',
    motionVariant: 'zoom-in-right',
  },
  {
    id: 'fiber-backbone',
    src: IMAGES.heroFiberBackbone,
    objectPosition: 'object-[68%_center] sm:object-center',
    motionVariant: 'zoom-in-left',
  },
  {
    id: 'kathmandu-noc',
    src: IMAGES.heroKathmanduNoc,
    objectPosition: 'object-[62%_center] sm:object-center',
    motionVariant: 'zoom-in-up',
  },
  {
    id: 'cloud-storage-vault',
    src: IMAGES.heroCloudStorage,
    objectPosition: 'object-[70%_center] sm:object-center',
    motionVariant: 'zoom-in-center',
  },
  {
    id: 'vdi-workspace',
    src: IMAGES.heroVdiWorkspace,
    objectPosition: 'object-[64%_center] sm:object-center',
    motionVariant: 'zoom-in-right',
  },
] as const;

export const COMPANY_INFO = {
  name: 'Green IT Solutions Pvt. Ltd.',
  shortName: 'Green IT Solutions',
  slogan: 'Make your thoughts greener',
  mission: 'Shaping your creativity and job with an appropriate technology is our mission.',
  philosophy:
    'Less input and huge output — stronger, faster, eco-friendly IT infrastructure engineered without vendor lock-in.',
  tagline:
    'Independent, vendor-neutral enterprise IT systems integrator delivering sustainable data centers, virtualization, storage, networking, and 24/7 QRT support in Nepal.',
  address: 'Adarsha Nagar, Naya Naikap-14, Kathmandu, Nepal',
  poBox: 'GPO Box: 3433',
  phones: ['+977-1-5234472', '+977-1-5234756'],
  fax: '+977-1-5234894',
  qrtMobile: '+977-9851034042',
  whatsappNumber: '9779851034042',
  whatsappDisplay: '+977-9851034042',
  whatsappDefaultMessage:
    'Hello Green IT Solutions, I would like to inquire about your enterprise IT infrastructure solutions and services.',
  email: 'info@greenit.com.np',
  careersEmail: 'jobs@greenit.com.np',
  website: 'greenit.com.np',
  officeHours: 'Sunday – Friday, 9:30 AM – 5:30 PM NPT (QRT 24/7 for AMS clients)',
};

export const COMPANY_ABOUT_DETAIL = {
  eyebrow: 'Who We Are · Independent Enterprise Systems Integrator',
  headline:
    'Built in Kathmandu to modernize Nepal’s mission-critical IT infrastructure responsibly.',
  paragraphs: [
    'Green IT Solutions Pvt. Ltd., headquartered at Adarsha Nagar, Naya Naikap-14, Kathmandu, is a specialized, vendor-neutral enterprise IT systems integrator serving Nepal’s commercial banks, hydropower developers, industrial manufacturing groups, healthcare campuses, national agencies, and multi-branch corporate houses.',
    'Founded and led by experienced ICT systems architects and field engineers, our company was established around a practical conviction: Nepalese organizations should not have to choose between enterprise-grade uptime and sustainable operating costs. Under our guiding philosophy — “Less input and huge output” — we replace energy-hungry, underutilized legacy server rooms with consolidated virtualization clusters, high-density SAN/NAS storage, stateless zero-client desktops, and resilient campus networks.',
    'Unlike single-brand resellers tied to one manufacturer’s quota, Green IT Solutions works independently across 18 global technology ecosystems. Every engagement begins with an objective baseline site survey and formal SWOT, Total Cost of Ownership (TCO), Return on Investment (ROI), and Cost-Benefit (CB) modeling—ensuring every compute node, storage shelf, firewall, and messaging cluster is right-sized for your operational workload and long-term budget.',
    'Our accountability extends far beyond project handover. Through structured Annual Maintenance Services (AMS), visible LAN/WAN/VPN monitoring, scientific monthly SLA reporting, corporate IT training, and our 24/7 Quick Response Team (QRT), we act as an enduring engineering partner protecting your uptime year after year.',
  ],
  commitments: [
    {
      title: '100% Vendor-Neutral Engineering',
      description:
        'Architectures are selected strictly by workload fit, interoperability, lifecycle cost, and local serviceability—never single-OEM lock-in.',
    },
    {
      title: 'Green Computing & Energy Discipline',
      description:
        'Consolidating physical servers and desktop towers slashes data center power consumption, UPS load, generator fuel spend, and cooling heat by up to 70%.',
    },
    {
      title: 'Audit-Ready Governance & Documentation',
      description:
        'Every project ships with baseline inventories, runbooks, failover test logs, and logical monthly SLA reports suited for banking and public-sector audits.',
    },
    {
      title: 'End-to-End Lifecycle Accountability',
      description:
        'From initial advisory and phased zero-disruption cutover to corporate staff training and 24/7 Kathmandu QRT dispatch under one roof.',
    },
  ],
};

export const COMPANY_PROFILE_FACTS: CompanyProfileFact[] = [
  { label: 'Legal Entity', value: 'Green IT Solutions Pvt. Ltd.' },
  { label: 'Headquarters', value: 'Adarsha Nagar, Naya Naikap-14, Kathmandu' },
  { label: 'Core Identity', value: 'Independent, Vendor-Neutral Systems Integrator' },
  { label: 'Guiding Slogan', value: '“Make your thoughts greener”' },
  { label: 'Technology Ecosystem', value: '18 Global Multi-OEM Platforms Integrated' },
  { label: 'Support Model', value: '24/7 Quick Response Team (QRT) & Unified AMS' },
  { label: 'Advisory Framework', value: 'Baseline Surveys, SWOT, TCO, ROI & CB Analysis' },
  { label: 'Industries Served', value: 'Banking, Energy, Manufacturing, Public, Healthcare & Corporate' },
];

export const CORPORATE_IDENTITY = {
  vision:
    'To provide innovative and efficient IT Solutions and ITC related Services carrying a global vision for dynamic business enterprises in an emerging competitive environment.',
  mission:
    'To help our clients realize their goals through appropriate IT solutions, creating a greener society with a sustainable technological advancement.',
  coreValues:
    'Green IT Solutions highly optimizes your business processes. Our core values being scalability, reliability and availability, the central belief is that we regard our every customer equally and imagine satisfying them from all aspects. We are highly motivated to make a difference in your business with proper responsibility and accountability. Besides these values, we are bound to our norms of equality, integrity and durability. After all, we have an extravaganza of techno-revolution, all the while going green.',
  coreValuePillars: [
    'Scalability',
    'Reliability',
    'Availability',
    'Equality',
    'Integrity',
    'Durability',
  ],
  whatWeValue: [
    'Pristine quality in services we provide.',
    'Direct and reliable communication channels.',
    'Providing superior customer services to our clients.',
    'Hiring and training competent IT Professionals.',
    'Providing ethical and practical working atmosphere.',
  ],
} as const;

export const DIRECTOR_PROFILES: DirectorProfile[] = [
  {
    id: 'binod-dhakal',
    name: 'Er. Binod Dhakal',
    role: 'Executive Chairperson',
    photo: '/assets/aistudio/Gemini_Generated_Image_79daca158b071e49_89197586.jpeg',
  },
  {
    id: 'raju-adhikari',
    name: 'Mr. Raju Adhikari',
    role: 'Chief Technology Officer',
    photo: '/assets/aistudio/a0a9290c-b571-418c-bc9a-49ce3223852a_ce3f5c26.webp',
  },
];

export const DIRECTORS_MESSAGE = {
  eyebrow: 'Leadership Perspective',
  title: 'Message from the Directors',
  leadQuote:
    'Every organization we serve—whether a commercial bank, a hydropower developer, or a growing national enterprise—deserves honest engineering, equal dedication, and technology built to last.',
  paragraphs: [
    'When we founded Green IT Solutions Pvt. Ltd. in Kathmandu, we set out to challenge a widespread misconception in enterprise IT: that reliability requires over-provisioning power-hungry hardware or locking institutions into rigid, single-vendor contracts. Our conviction was—and remains—that sustainable, thoughtfully engineered infrastructure delivers superior uptime while reducing energy waste and total cost of ownership.',
    'Across every engagement, our board and engineering teams hold themselves accountable to scalability, reliability, and availability. We treat every customer equally, communicate directly and transparently, and stand behind every architecture long after deployment through structured Annual Maintenance Services and our 24/7 Quick Response Team.',
    'As Nepal’s enterprises modernize for an increasingly competitive digital landscape, we remain deeply grateful to our valued customers, technology partners, and dedicated IT professionals. Together, we will keep advancing dependable, energy-conscious infrastructure—building a stronger business ecosystem and a greener society.',
  ],
  signOff: 'Warm regards,',
  signatureTitle: 'Board of Directors',
  signatureOrg: 'Green IT Solutions Pvt. Ltd. · Adarsha Nagar, Naya Naikap-14, Kathmandu, Nepal',
} as const;

export const CUSTOMER_PROFILES: CustomerDeploymentProfile[] = [
  {
    id: 'cust-commercial-bank-dc',
    category: 'Banking & Finance',
    clientLabel: 'National Commercial Bank',
    location: 'Kathmandu Valley · Primary & DR Sites',
    engagementTitle: 'HA Server Virtualization & Redundant SAN Consolidation',
    summary:
      'Consolidated 24 legacy physical application servers onto a 3-host N+1 Type-1 hypervisor cluster paired with dual-controller SAN storage and automated disaster replication.',
    solutionsDeployed: ['Virtualization', 'Storage', 'Business Continuity Plan'],
    measuredImpact: '68% lower rack power draw · Zero unplanned banking downtime',
    supportModel: 'Mission-Critical 24/7 QRT AMS',
  },
  {
    id: 'cust-dev-bank-security',
    category: 'Banking & Finance',
    clientLabel: 'Multi-Branch Development Bank',
    location: '40+ Branches Nationwide',
    engagementTitle: 'Zero-Trust Perimeter Security & Active Directory Hardening',
    summary:
      'Deployed HA next-generation perimeter firewalls, segmented branch VPN fabric, centralized identity governance, and multi-layered email threat protection.',
    solutionsDeployed: ['Security', 'Active Directory Solutions', 'Email Security'],
    measuredImpact: '99.95% inter-branch link uptime · Audit-ready compliance logs',
    supportModel: 'Enterprise QRT & Visible Network Monitoring',
  },
  {
    id: 'cust-hydropower-wan',
    category: 'Hydropower & Energy',
    clientLabel: 'Himalayan Hydropower Project Group',
    location: 'Kathmandu Head Office & 4 Project Sites',
    engagementTitle: 'Resilient Multi-Site WAN/VPN & Sovereign Corporate Mail',
    summary:
      'Architected redundant encrypted WAN links uniting remote power-generation sites with Kathmandu headquarters, backed by an on-premises HA corporate messaging platform.',
    solutionsDeployed: ['Email Solution', 'Security', 'Business Continuity Plan'],
    measuredImpact: '48% 3-year messaging savings · Continuous site telemetry',
    supportModel: '24/7 Visible Network Monitoring & AMS',
  },
  {
    id: 'cust-energy-utility-db',
    category: 'Hydropower & Energy',
    clientLabel: 'Renewable Energy Utility',
    location: 'Kathmandu · Operations Center',
    engagementTitle: 'High-Availability Enterprise Database & Storage Vault',
    summary:
      'Engineered active-standby relational database clusters on mirrored NVMe-accelerated storage with immutable off-site backup snapshots for generation and billing data.',
    solutionsDeployed: ['Database Management', 'Storage', 'Servers'],
    measuredImpact: 'Sub-15-minute RPO · 3.4× faster end-of-month reporting',
    supportModel: 'Enterprise QRT AMS & Quarterly Health Audits',
  },
  {
    id: 'cust-manufacturing-vdi',
    category: 'Manufacturing & Trade',
    clientLabel: 'National Industrial & FMCG Group',
    location: 'Kathmandu HQ & Birgunj / Hetauda Plants',
    engagementTitle: 'Zero-Client VDI Rollout & Centralized ERP Compute',
    summary:
      'Replaced 110 high-wattage desktop towers across plant offices and distribution desks with <5W stateless zero-client endpoints served from a centralized HA VDI cluster.',
    solutionsDeployed: ['Virtual Desktop Infrastructure (VDI)', 'Virtualization', 'Servers'],
    measuredImpact: '72% endpoint power cut · Minutes-fast terminal replacement',
    supportModel: 'Annual Maintenance Services & Staff Training',
  },
  {
    id: 'cust-public-agency-audit',
    category: 'Public Sector & Agencies',
    clientLabel: 'National Public-Sector Institution',
    location: 'Singha Durbar / Kathmandu Corridor',
    engagementTitle: 'Baseline Infrastructure Survey, Sovereign Storage & Backup',
    summary:
      'Conducted a scientific baseline infrastructure audit and modernized core directory services, document storage arrays, and air-gapped immutable recovery vaults.',
    solutionsDeployed: ['Storage', 'Active Directory Solutions', 'Business Continuity Plan'],
    measuredImpact: '100% documented runbooks · Verified quarterly DR drills',
    supportModel: 'Scientific Reporting & Resident Engineering',
  },
  {
    id: 'cust-hospital-campus',
    category: 'Healthcare & Education',
    clientLabel: 'Multi-Specialty Teaching Hospital',
    location: 'Kathmandu Valley',
    engagementTitle: 'Silent VDI Nursing Stations & Resilient Clinical Record Storage',
    summary:
      'Implemented cool, quiet zero-client workstations for clinical departments backed by dual-fabric SAN storage protecting patient records and imaging archives 24/7.',
    solutionsDeployed: ['Virtual Desktop Infrastructure (VDI)', 'Storage', 'Database Management'],
    measuredImpact: '99.98% clinical system availability · Lower ward heat & noise',
    supportModel: 'Mission-Critical 24/7 QRT AMS',
  },
  {
    id: 'cust-university-labs',
    category: 'Healthcare & Education',
    clientLabel: 'Higher Education & Research Campus',
    location: 'Lalitpur & Kathmandu',
    engagementTitle: 'Green Computing Labs & Campus Network Modernization',
    summary:
      'Transformed multi-building student labs onto centralized virtual desktops and segmented campus switching, cutting electricity bills while simplifying term resets.',
    solutionsDeployed: ['Virtual Desktop Infrastructure (VDI)', 'Security', 'Servers'],
    measuredImpact: '65% lab energy reduction · Centralized image updates in 10 mins',
    supportModel: 'Essential Care AMS & Admin Training',
  },
  {
    id: 'cust-corporate-conglomerate',
    category: 'Corporate & Telecom',
    clientLabel: 'Multi-Division Corporate House',
    location: 'Kathmandu & 14 Regional Offices',
    engagementTitle: '380-Seat Sovereign Corporate Email Cluster & Email Security',
    summary:
      'Migrated 380 mailboxes off escalating recurring cloud subscriptions onto a dual-node HA on-premises messaging cluster protected by DMARC, sandboxing, and anti-phishing gateways.',
    solutionsDeployed: ['Email Solution', 'Email Security', 'Virtualization'],
    measuredImpact: '54% 3-year email TCO reduction · Instant LAN mailbox speed',
    supportModel: 'Enterprise QRT AMS & Resident Support',
  },
];

export const SERVICE_DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Baseline Site Survey',
    summary:
      'Audit existing servers, SAN/NAS storage, LAN/WAN topology, rack power draw, and single points of failure to build an objective baseline.',
  },
  {
    step: '02',
    title: 'SWOT, TCO & ROI Blueprint',
    summary:
      'Deliver unbiased financial and technical modeling selecting right-sized multi-vendor architectures aligned to multi-year business budgets.',
  },
  {
    step: '03',
    title: 'Zero-Disruption Rollout',
    summary:
      'Execute staged off-peak cutovers, security hardening, failover drills, and administrator knowledge transfer with full operational runbooks.',
  },
  {
    step: '04',
    title: '24/7 QRT & Scientific Reports',
    summary:
      'Protect production uptime year-round through continuous visible network monitoring, monthly scientific SLA reports, and Kathmandu QRT dispatch.',
  },
];

export const HERO_METRICS = [
  {
    value: 'Up to 95%',
    label: 'Hardware utilization',
    context: 'Up from 5–10% on legacy single-application servers',
  },
  {
    value: '18 Global',
    label: 'Technology partner products',
    context: 'Vendor-neutral multi-OEM integration across every layer',
  },
  {
    value: '24/7 QRT',
    label: 'Quick Response Team',
    context: 'Rapid multi-vendor troubleshooting across Kathmandu Valley',
  },
  {
    value: 'Up to 70%',
    label: 'Power & cooling reduction',
    context: 'Lower electricity, UPS & diesel generator fuel load',
  },
];

export const GREEN_COMPUTING_COMPARISON: GreenComparisonItem[] = [
  {
    metric: 'Server Compute Utilization',
    traditional: '5% – 10% (one app per physical server)',
    greenIt: 'Up to 95% via enterprise hypervisor consolidation',
  },
  {
    metric: 'Desktop Endpoint Energy Draw',
    traditional: '120W – 200W per bulky tower PC',
    greenIt: '< 5W with stateless zero-client & thin-client VDI',
  },
  {
    metric: 'Storage Management & Rebuild',
    traditional: 'Manual RAID hot spares & long degraded arrays',
    greenIt: 'Dynamic disk pooling with automated drive self-healing',
  },
  {
    metric: 'Workload Provisioning & Recovery',
    traditional: 'Weeks of procurement & slow cold restores',
    greenIt: 'Minutes via VM encapsulation & automated HA failover',
  },
  {
    metric: 'Data Center Cooling & Carbon Load',
    traditional: 'High rack heat, excess UPS & diesel generator load',
    greenIt: 'Up to 70% lower power draw & minimal carbon footprint',
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: '01',
    title: 'Baseline Survey & Audit',
    summary:
      'We inspect existing compute clusters, SAN/NAS storage, LAN/WAN topology, power draw, and licensing overhead to establish an objective technical baseline.',
    outputs: 'Baseline infrastructure inventory & energy audit',
  },
  {
    step: '02',
    title: 'Vendor-Neutral SWOT, TCO & ROI',
    summary:
      'Our systems architects run independent SWOT, Total Cost of Ownership (TCO), Return on Investment (ROI), and Cost-Benefit (CB) modeling before procurement.',
    outputs: 'Unbiased reference architecture & financial business case',
  },
  {
    step: '03',
    title: 'End-to-End System Integration',
    summary:
      'Certified engineers integrate multi-OEM servers, high-density storage arrays, local messaging clusters, redundant networks, and VDI with zero-disruption cutovers.',
    outputs: 'Production cutover, failover testing & admin handover',
  },
  {
    step: '04',
    title: '24/7 QRT & Unified AMS',
    summary:
      'Continuous network telemetry, monthly scientific SLA reports, and priority Quick Response Team troubleshooting protect multi-vendor uptime year-round.',
    outputs: 'Monthly SLA reports & contractual QRT hotline',
  },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'virtualization',
    number: '01',
    title: 'Virtualization',
    tagline: 'Optimize your IT infrastructure with enterprise server virtualization.',
    heroImage: IMAGES.virtualizationInfra,
    icon: 'server',
    category: 'Virtualization & VDI',
    featured: true,
    summary:
      'Eliminate the wasteful “one application – one physical server” model by running multiple isolated enterprise workloads on consolidated Type-1 hypervisor clusters—raising hardware utilization from 5–10% up to 95%.',
    detailedBrief: [
      'Traditional data centers dedicate a separate physical server to each business application, email gateway, database, or web portal. In practice, each single-purpose server operates at only 5% to 10% CPU and memory utilization while continuously consuming full rack electricity, UPS capacity, and cooling load.',
      'Green IT Solutions replaces rigid physical sprawl with vendor-neutral, hypervisor-based server clusters that abstract compute, memory, and networking into encapsulated virtual machines. Diverse enterprise operating systems run side-by-side on shared high-efficiency hosts with live migration and automated N+1 high availability.',
      'The result is our core Green Computing standard in action: fewer physical boxes, dramatically lower power and diesel-generator consumption, rapid workload provisioning in minutes, and seamless maintenance without interrupting branch or banking operations.',
    ],
    challenge:
      'Single-application physical servers waste up to 90% of hardware capacity while multiplying electricity bills, rack heat, cooling capacity, and hardware refresh expenditure.',
    architecture:
      'Vendor-neutral Type-1 hypervisor cluster connected to redundant shared SAN/NAS storage over dual-fabric switching, enabling live VM migration, dynamic resource scheduling, and automatic N+1 failover.',
    integrationLayers: ['Type-1 Hypervisors', 'N+1 HA Clusters', 'Live Migration'],
    outcomes: [
      'Raise physical server utilization from 5–10% up to 95%',
      'Cut data center electricity, UPS load, and cooling overhead by up to 70%',
      'Provision new business apps, test environments, and services in minutes instead of weeks',
    ],
    specs: [
      { label: 'Target Utilization', value: 'Up to 95% host efficiency' },
      { label: 'Workload Portability', value: 'Mixed Enterprise OS & Containers' },
      { label: 'Availability Design', value: 'N+1 HA & zero-downtime live migration' },
    ],
    flowTitle: 'Server Consolidation & Live Failover Flow',
    flowSubtitle: 'Watch how fragmented physical servers consolidate onto an N+1 virtualized compute cluster with automated failover.',
    flowNodes: [
      {
        code: '01 · AUDIT',
        label: 'Legacy Sprawl',
        sublabel: '20+ Single-App Servers',
        metric: '5–10% CPU Load',
        signalLabel: 'P2V Capture',
        detail: 'Baseline profiling maps CPU, RAM, disk IOPS, and peak workload windows across underutilized physical servers.',
      },
      {
        code: '02 · ABSTRACT',
        label: 'Hypervisor Layer',
        sublabel: 'Type-1 Compute Fabric',
        metric: 'Up to 95% Efficiency',
        signalLabel: 'VM Encapsulation',
        detail: 'Enterprise hypervisors decouple OS and apps from physical hardware, pooling CPU and memory across clustered nodes.',
      },
      {
        code: '03 · CLUSTER',
        label: 'Shared SAN & HA',
        sublabel: 'N+1 Redundant Pool',
        metric: 'Zero Single Failure',
        signalLabel: 'Live Migration',
        detail: 'Virtual machines reside on dual-controller shared storage so workloads shift seamlessly across hosts with zero downtime.',
      },
      {
        code: '04 · OPERATE',
        label: 'Green Output',
        sublabel: 'Lower Power & Rapid Scale',
        metric: '-70% Rack Energy',
        signalLabel: 'SLA Telemetry',
        detail: 'Centralized orchestration monitors host health, snapshots, and energy savings while spinning up new VMs in minutes.',
      },
    ],
    deploymentPhases: [
      { phase: 'Phase 01', title: 'Workload Profiling', detail: 'Capture 14-day CPU, RAM, and IOPS metrics across every existing physical server.' },
      { phase: 'Phase 02', title: 'N+1 Cluster Sizing', detail: 'Design vendor-neutral host ratios, redundant fabric paths, and shared storage tiers.' },
      { phase: 'Phase 03', title: 'Staged P2V Cutover', detail: 'Migrate workloads during scheduled off-peak windows with verified rollback snapshots.' },
      { phase: 'Phase 04', title: 'HA Failover Drill', detail: 'Simulate host outages to verify live migration, alert routing, and admin runbooks.' },
    ],
    faqs: [
      {
        question: 'Can mixed operating systems run safely on the same virtual cluster?',
        answer: 'Yes. Enterprise Type-1 hypervisors isolate each virtual machine cleanly, allowing diverse enterprise server operating systems and databases to run side-by-side on the same physical nodes.',
      },
      {
        question: 'What happens if one physical host server fails during business hours?',
        answer: 'With N+1 High Availability and shared storage, affected virtual machines automatically restart or live-migrate onto healthy cluster hosts without manual hardware intervention.',
      },
    ],
  },
  {
    id: 'database-management',
    number: '02',
    title: 'Database Management',
    tagline: 'Reduce data management complexity and turn enterprise data into actionable insights.',
    heroImage: IMAGES.solutionDatabase,
    icon: 'database',
    category: 'Servers & Databases',
    summary:
      'High-throughput relational database architecture, clustering, performance tuning, and mobile-ready business intelligence pipelines built for core banking, ERP, and national enterprises.',
    detailedBrief: [
      'Modern organizations generate massive transactional and operational datasets every hour. Previously, teams had to export records manually into separate desktop tools for reporting—wasting engineering hours, delaying executive decisions, and limiting visibility to desktop-only stations.',
      'Green IT Solutions engineers consolidated, high-availability enterprise database environments that unify transactional reliability with real-time reporting access across desktop and mobile stakeholders. We tune indexing, storage IOPS tiers, connection pooling, and log shipping so end-of-day batch runs complete reliably.',
      'Every database deployment incorporates strict role-based access control, encrypted backups, automated point-in-time recovery testing, and continuous latency telemetry—eliminating data silos and administrative headaches.',
    ],
    challenge:
      'Fragmented databases, unindexed schemas, and storage IOPS bottlenecks slow core banking, ERP closing cycles, and executive reporting while inflating licensing and DBA overhead.',
    architecture:
      'Active-passive or multi-node clustered enterprise RDBMS running on low-latency all-flash/hybrid SAN tiers with automated log shipping, read-replica analytics, and encrypted point-in-time backup vaults.',
    integrationLayers: ['HA Database Clusters', 'IOPS & Query Tuning', 'BI & Analytics Feeds'],
    outcomes: [
      'Accelerate end-of-day batch processing, ERP reporting, and fiscal closing windows',
      'Deliver timely operational insights across executive desktops and mobile dashboards',
      'Guarantee point-in-time transaction recoverability with automated integrity audits',
    ],
    specs: [
      { label: 'Resilience Model', value: 'Clustered RDBMS with Auto-Failover' },
      { label: 'Recovery Capability', value: 'Point-in-Time Transaction Logs' },
      { label: 'Performance Tier', value: 'Low-Latency SAN & Query Tuning' },
    ],
    flowTitle: 'Enterprise Data Pipeline & HA Database Flow',
    flowSubtitle: 'Follow how live transactions move through clustered storage, automated replication, and real-time insight delivery.',
    flowNodes: [
      {
        code: '01 · INGEST',
        label: 'Core Applications',
        sublabel: 'Banking, ERP & Portals',
        metric: 'High Concurrency',
        signalLabel: 'ACID Transactions',
        detail: 'Branch apps, financial ledgers, and web services stream structured transactions into connection-pooled database listeners.',
      },
      {
        code: '02 · ENGINE',
        label: 'Clustered RDBMS',
        sublabel: 'Primary + Sync Standby',
        metric: 'Sub-ms Query Plan',
        signalLabel: 'WAL / Log Sync',
        detail: 'Tuned indexes, memory caches, and flash-backed storage sustain peak throughput while mirroring transaction logs synchronously.',
      },
      {
        code: '03 · PROTECT',
        label: 'Vault & Audit',
        sublabel: 'Encrypted PITR Backups',
        metric: 'Verified Integrity',
        signalLabel: 'Read Replica',
        detail: 'Automated consistency checks, immutable backups, and audit trails safeguard regulated records against corruption or tampering.',
      },
      {
        code: '04 · INSIGHT',
        label: 'Actionable BI',
        sublabel: 'Desktop & Mobile Reports',
        metric: 'Real-Time Visibility',
        signalLabel: 'Executive KPIs',
        detail: 'Dedicated reporting replicas feed management dashboards cleanly without slowing live transactional operations.',
      },
    ],
    deploymentPhases: [
      { phase: 'Phase 01', title: 'Schema & Wait-Stat Audit', detail: 'Benchmark query bottlenecks, lock contention, and storage IOPS demand.' },
      { phase: 'Phase 02', title: 'HA Cluster Engineering', detail: 'Provision redundant compute nodes, fast storage LUNs, and synchronous failover.' },
      { phase: 'Phase 03', title: 'Zero-Loss Migration', detail: 'Synchronize live data via staged log shipping for minimal cutover downtime.' },
      { phase: 'Phase 04', title: 'PITR & Tuning Cadence', detail: 'Verify point-in-time restores and schedule recurring index and capacity reviews.' },
    ],
    faqs: [
      {
        question: 'Can you optimize our existing slow database without replacing our ERP or banking software?',
        answer: 'Yes. We frequently resolve severe latency issues through storage tiering, memory allocation, query indexing, and separating reporting workloads onto dedicated read replicas.',
      },
      {
        question: 'How do you guarantee backups can actually be restored during an emergency?',
        answer: 'We configure scheduled automated restore verification checks and document point-in-time recovery drills in our monthly scientific SLA reports.',
      },
    ],
  },
  {
    id: 'storage',
    number: '03',
    title: 'Storage',
    tagline: 'Store, scale, and protect all your mission-critical enterprise data.',
    heroImage: IMAGES.solutionStorage,
    icon: 'hardDrive',
    category: 'Storage & Continuity',
    featured: true,
    summary:
      'High-density, dual-controller enterprise SAN and NAS storage arrays with dynamic disk pooling, instant snapshots, remote site mirroring, and hardware full-disk encryption.',
    detailedBrief: [
      'Every growing enterprise relies on thousands of customer records, transaction ledgers, virtual machine disks, and compliance archives that must remain continuously available and rigorously protected. Storage platforms must scale seamlessly without forcing disruptive forklift upgrades.',
      'Green IT Solutions architects vendor-neutral enterprise SAN and NAS storage systems tailored precisely to your IOPS profile, retention schedule, and rack footprint. By deploying active-active dual controllers and dynamic disk pooling, we eliminate idle hot-spare waste and drastically shorten drive rebuild windows.',
      'Built-in snapshot replication, synchronous or asynchronous remote mirroring, and hardware full-disk encryption protect institutional data against hardware failure, theft, and ransomware while slashing power consumption per terabyte.',
    ],
    challenge:
      'Legacy rigid RAID arrays waste drives as idle hot spares, complicate capacity expansion, and suffer severe performance drops during multi-day rebuilds after a single disk failure.',
    architecture:
      'Active-active dual-controller all-flash or hybrid SAN/NAS arrays in ultradense 4U enclosures with dynamic disk pooling, multipath fibre/iSCSI connectivity, and encrypted offsite replication.',
    integrationLayers: ['Dual-Controller SAN/NAS', 'Dynamic Disk Pooling', 'Remote Mirroring'],
    outcomes: [
      'Eliminate manual RAID reconfiguration and idle hot spares via dynamic disk pooling',
      'Maximize capacity per rack unit with ultradense 60-drive 4U storage shelves',
      'Protect regulated enterprise data with instant snapshots, mirroring, and full-disk encryption',
    ],
    specs: [
      { label: 'Array Architecture', value: 'Active-Active Dual-Controller SAN/NAS' },
      { label: 'Rack Density', value: 'Up to 60 drives per 4U enclosure' },
      { label: 'Data Protection', value: 'Dynamic Pooling, Mirroring & FDE' },
    ],
    flowTitle: 'Dual-Controller Dynamic Storage & Mirroring Flow',
    flowSubtitle: 'Explore how active-active controllers, dynamic disk pools, and offsite mirroring keep enterprise data resilient.',
    flowNodes: [
      {
        code: '01 · ACCESS',
        label: 'Multipath Hosts',
        sublabel: 'Dual-Fabric SAN/NAS',
        metric: 'Zero Path Failure',
        signalLabel: 'iSCSI / FC I/O',
        detail: 'Hypervisors and database hosts connect across redundant network switches so a single cable or switch outage never drops storage.',
      },
      {
        code: '02 · CONTROL',
        label: 'Dual Controllers',
        sublabel: 'Active-Active Cache',
        metric: 'High IOPS Tier',
        signalLabel: 'Dynamic Striping',
        detail: 'Mirrored active-active storage controllers balance read/write queues and fail over transparently during firmware updates.',
      },
      {
        code: '03 · POOL',
        label: 'Dynamic Disk Pool',
        sublabel: 'Self-Healing Flash/HDD',
        metric: 'Fast Auto-Rebuild',
        signalLabel: 'Encrypted Snapshots',
        detail: 'Data distributes evenly across all drives so failed disks heal rapidly across the entire pool without degrading workloads.',
      },
      {
        code: '04 · MIRROR',
        label: 'Remote Replication',
        sublabel: 'Offsite DR & FDE',
        metric: 'AES-256 Encrypted',
        signalLabel: 'Async/Sync Mirror',
        detail: 'Immutable snapshots and encrypted block replication mirror mission-critical volumes to secondary disaster-recovery sites.',
      },
    ],
    deploymentPhases: [
      { phase: 'Phase 01', title: 'Capacity & IOPS Sizing', detail: 'Model read/write ratios, 5-year growth projections, and snapshot retention.' },
      { phase: 'Phase 02', title: 'Fabric & LUN Design', detail: 'Configure dual-fabric multipathing, dynamic disk pools, and isolated storage VLANs.' },
      { phase: 'Phase 03', title: 'Non-Disruptive Cutover', detail: 'Live-migrate virtual volumes and file shares onto the new array without downtime.' },
      { phase: 'Phase 04', title: 'Failover & Mirror Test', detail: 'Test controller failover and offsite mirror recovery before operational sign-off.' },
    ],
    faqs: [
      {
        question: 'Can we expand storage capacity later without taking applications offline?',
        answer: 'Yes. Dynamic disk pooling lets you add drives or expansion shelves online and automatically rebalances capacity and performance without rebuilding arrays.',
      },
      {
        question: 'Should our organization choose all-flash or hybrid SAN/NAS storage?',
        answer: 'We match media to workload IOPS: latency-sensitive databases and VDI benefit from NVMe/SSD tiers, while archives and file shares achieve optimal cost per terabyte on hybrid pools.',
      },
    ],
  },
  {
    id: 'business-continuity-plan',
    number: '04',
    title: 'Business Continuity Plan',
    tagline: 'One-click disaster recovery — keep your business running even when disaster strikes.',
    heroImage: IMAGES.solutionContinuity,
    icon: 'refresh',
    category: 'Storage & Continuity',
    summary:
      'Comprehensive Business Continuity and Disaster Recovery (BCP/DR) defending against both natural hazards and man-made IT disruptions through automated replication, immutable vaults, and one-click failover.',
    detailedBrief: [
      'Organizations in Nepal face dual operational threats: natural disruptions such as earthquakes, floods, and power outages, alongside man-made incidents including hardware failures, OS corruption, ransomware, and civil disruptions. Even a few hours of unplanned downtime can cost banks and enterprises millions.',
      'Green IT Solutions architects end-to-end Business Continuity Plans that move recovery from slow manual tape restores to orchestrated, near-instant failover. We combine continuous application availability, agentless virtual machine replication, air-gapped immutable backup vaults, and geographically separated DR sites.',
      'Beyond technology installation, we codify clear Recovery Point Objectives (RPO), Recovery Time Objectives (RTO), escalation runbooks, and scheduled audit-ready DR drills so your team can execute recovery confidently at any hour.',
    ],
    challenge:
      'Without tested replication and immutable backups, earthquakes, power surges, hardware failures, or ransomware can paralyze institutional operations for days.',
    architecture:
      'Automated multi-site replication pairing primary Kathmandu production clusters with offsite/DR replicas, immutable ransomware-proof backup repositories, and orchestrated one-click failover plans.',
    integrationLayers: ['Automated Failover', 'Immutable Backups', 'Offsite DR Replication'],
    outcomes: [
      'Protect core business operations against both natural disasters and cyber/hardware failures',
      'Achieve strict contractual RPO (< 15 min) and RTO (< 30 min) recovery objectives',
      'Demonstrate continuous resilience with scheduled, audit-ready DR drill reports',
    ],
    specs: [
      { label: 'Continuity Engine', value: 'Agentless Replication & Orchestrated DR' },
      { label: 'Recovery Targets', value: 'RPO < 15 min / RTO < 30 min' },
      { label: 'Ransomware Guard', value: 'Immutable Air-Gapped Backup Vaults' },
    ],
    flowTitle: 'One-Click Business Continuity & DR Failover Flow',
    flowSubtitle: 'Trace how production workloads replicate continuously to immutable vaults and fail over cleanly during an incident.',
    flowNodes: [
      {
        code: '01 · PRIMARY',
        label: 'Production Site',
        sublabel: 'Live Core Workloads',
        metric: 'Continuous Heartbeat',
        signalLabel: 'Changed Blocks',
        detail: 'Primary virtual clusters, databases, and mail servers stream incremental changed blocks continuously with minimal WAN load.',
      },
      {
        code: '02 · VAULT',
        label: 'Immutable Backup',
        sublabel: 'Ransomware-Proof Copy',
        metric: 'Zero-Tamper Lock',
        signalLabel: 'Verified Restore',
        detail: 'Write-once immutable snapshots prevent encryption or deletion even if administrative credentials are compromised.',
      },
      {
        code: '03 · FAILOVER',
        label: 'One-Click DR Site',
        sublabel: 'Orchestrated Recovery',
        metric: 'RTO < 30 Minutes',
        signalLabel: 'DNS & Route Cut',
        detail: 'Pre-scripted boot sequencing brings databases, identity directories, and apps online in exact dependency order.',
      },
      {
        code: '04 · FAILBACK',
        label: 'Audit & Failback',
        sublabel: 'Resync to Primary',
        metric: 'Zero Data Loss',
        signalLabel: 'DR Drill Report',
        detail: 'Once primary infrastructure stabilizes, delta changes synchronize back cleanly and generate executive compliance logs.',
      },
    ],
    deploymentPhases: [
      { phase: 'Phase 01', title: 'Business Impact Analysis', detail: 'Classify Tier-1 to Tier-3 applications and define exact RPO/RTO targets.' },
      { phase: 'Phase 02', title: 'Replication & Vault Setup', detail: 'Deploy encrypted WAN replication links and immutable backup storage.' },
      { phase: 'Phase 03', title: 'Runbook Orchestration', detail: 'Automate dependency boot order, IP re-mapping, and network failover scripts.' },
      { phase: 'Phase 04', title: 'Live DR Simulation', detail: 'Run isolated failover drills and issue formal audit verification reports.' },
    ],
    faqs: [
      {
        question: 'Can we test our Disaster Recovery failover without interrupting live users?',
        answer: 'Yes. We run isolated sandbox DR tests on replicated images so you verify boot order, application health, and recovery time without impacting live production systems.',
      },
      {
        question: 'How do immutable backups stop modern ransomware?',
        answer: 'Immutable repositories enforce time-locked write-once policies at the storage layer, ensuring attackers cannot encrypt, alter, or wipe recovery points.',
      },
    ],
  },
  {
    id: 'security',
    number: '05',
    title: 'Security',
    tagline: 'Enterprise firewall and zero-trust security against every IT threat.',
    heroImage: IMAGES.solutionSecurity,
    icon: 'shield',
    category: 'Security & Identity',
    featured: true,
    summary:
      'Multi-layered network defense combining next-generation perimeter firewalls, zero-trust internal VLAN segmentation, encrypted branch VPNs, and endpoint detection and response (EDR).',
    detailedBrief: [
      'Modern threats no longer rely solely on simple port scans—attackers exploit unpatched endpoints, lateral branch links, and encrypted traffic channels from unknown origins worldwide. Defending enterprise operations demands layered, continuously monitored perimeter and internal security.',
      'Green IT Solutions builds resilient security barriers between trusted internal corporate networks and untrusted external networks using hardware-accelerated next-generation firewalls (NGFW), intrusion prevention systems (IPS), deep SSL inspection, and strict least-privilege firewall policies.',
      'We pair perimeter defense with micro-segmented internal VLANs, encrypted multi-branch SD-WAN/VPN tunnels, virtualization-aware endpoint defense, and audited Managed File Transfer (MFT)—giving your security team complete visibility across every packet and workstation.',
    ],
    challenge:
      'Multi-branch enterprises face escalating ransomware, lateral network intrusion, shadow file transfers, and blind spots across perimeter and branch traffic.',
    architecture:
      'High-availability Next-Generation Firewalls (NGFW) with IPS/application control, micro-segmented Layer-2/Layer-3 VLAN zones, zero-trust remote access VPN, and centralized EDR + SIEM telemetry.',
    integrationLayers: ['Next-Gen Firewalls', 'Zero-Trust VLANs', 'EDR & Encrypted MFT'],
    outcomes: [
      'Inspect and filter all inbound/outbound traffic with HA next-generation firewalls',
      'Contain breaches and stop lateral movement through zero-trust internal segmentation',
      'Protect branch links, remote workers, and servers with encrypted VPN and EDR defense',
    ],
    specs: [
      { label: 'Perimeter Defense', value: 'HA Next-Gen Firewall + IPS/DPI' },
      { label: 'Network Control', value: 'Zero-Trust VLAN & Branch SD-WAN' },
      { label: 'Endpoint & Files', value: 'EDR Protection & Audited MFT' },
    ],
    flowTitle: 'Zero-Trust Perimeter & Deep Inspection Flow',
    flowSubtitle: 'See how untrusted external traffic passes through layered firewall inspection, segmentation, and endpoint telemetry.',
    flowNodes: [
      {
        code: '01 · EDGE',
        label: 'Untrusted Traffic',
        sublabel: 'Internet & Branch WAN',
        metric: '100% Inspected',
        signalLabel: 'Encrypted Ingress',
        detail: 'All external connections, remote VPN sessions, and partner links terminate strictly at hardened perimeter gateways.',
      },
      {
        code: '02 · INSPECT',
        label: 'HA NGFW & IPS',
        sublabel: 'Deep Packet & Threat Block',
        metric: 'Real-Time Threat Intel',
        signalLabel: 'Policy Enforcement',
        detail: 'Active-passive firewalls perform intrusion prevention, geo-blocking, application control, and malware sandboxing at wire speed.',
      },
      {
        code: '03 · SEGMENT',
        label: 'Zero-Trust Zones',
        sublabel: 'Isolated Core VLANs',
        metric: 'Least Privilege',
        signalLabel: 'Micro-Segmented',
        detail: 'Finance, servers, guest Wi-Fi, and management interfaces stay strictly isolated so threats cannot spread laterally.',
      },
      {
        code: '04 · DEFEND',
        label: 'EDR & Telemetry',
        sublabel: '24/7 Threat Visibility',
        metric: 'Rapid Containment',
        signalLabel: 'QRT Alerting',
        detail: 'Virtualization-aware endpoint protection and centralized security logs alert our Kathmandu QRT desk the instant anomalies appear.',
      },
    ],
    deploymentPhases: [
      { phase: 'Phase 01', title: 'Security Posture Audit', detail: 'Map open ports, flat subnets, firewall rules, and endpoint patch exposure.' },
      { phase: 'Phase 02', title: 'HA Firewall Hardening', detail: 'Deploy redundant perimeter NGFWs with strict allow-list policies and IPS.' },
      { phase: 'Phase 03', title: 'VLAN & VPN Rollout', detail: 'Segment internal departments and migrate branches onto encrypted tunnels.' },
      { phase: 'Phase 04', title: 'EDR & Continuous Monitoring', detail: 'Enroll servers/endpoints and enable 24/7 anomaly alerting and audit logs.' },
    ],
    faqs: [
      {
        question: 'Will adding next-generation firewall inspection slow down our office internet or branches?',
        answer: 'No. We size hardware-accelerated appliances specifically for your aggregate encrypted throughput and concurrent user sessions so deep inspection runs at full line speed.',
      },
      {
        question: 'Can you secure remote staff connecting from outside Kathmandu headquarters?',
        answer: 'Yes. We configure multi-factor authenticated, zero-trust VPN access enforcing device compliance before granting least-privilege access to internal apps.',
      },
    ],
  },
  {
    id: 'active-directory-solutions',
    number: '06',
    title: 'Active Directory Solutions',
    tagline: 'Control the flow of information with international directory governance standards.',
    heroImage: IMAGES.kathmanduStudio,
    icon: 'keyRound',
    category: 'Security & Identity',
    summary:
      'Standards-compliant enterprise directory design, centralized authentication, Group Policy governance, role-based access control, and multi-site domain replication.',
    detailedBrief: [
      'As an organization scales across departments and branch offices, unmanaged local computer accounts create chaos: shared passwords, inconsistent security settings, orphaned ex-employee logins, and untraceable file access.',
      'Green IT Solutions applies international norms, procedures, and security standards to analyze, architect, and deploy enterprise Active Directory and centralized identity infrastructures. Before touching a single domain controller, our specialists map your organizational units, departmental permissions, and regulatory audit requirements.',
      'With redundant domain controllers, hardened Group Policy Objects (GPO), single sign-on across corporate apps and email, and structured onboarding/offboarding workflows, IT administrators gain clear, auditable control over who accesses what information across the entire enterprise.',
    ],
    challenge:
      'Decentralized workstation accounts cause weak password hygiene, uncontrolled file sharing, slow user provisioning, and serious audit compliance gaps.',
    architecture:
      'Redundant multi-site domain controllers with hardened Organizational Unit (OU) hierarchy, Group Policy automation, centralized DNS/PKI, and audited Role-Based Access Control (RBAC).',
    integrationLayers: ['Centralized Identity', 'Group Policy (GPO)', 'Multi-Site Replication'],
    outcomes: [
      'Enforce uniform password, screen-lock, USB, and software policies across every PC',
      'Onboard or revoke staff access across email, ERP, and file shares in seconds',
      'Maintain audit-ready authentication and privilege trails for banking and compliance reviews',
    ],
    specs: [
      { label: 'Domain Topology', value: 'Redundant Multi-Site Controllers' },
      { label: 'Governance Model', value: 'OU Hierarchy, RBAC & Hardened GPO' },
      { label: 'Audit Readiness', value: 'Centralized Login & Privilege Logs' },
    ],
    flowTitle: 'Centralized Identity & Policy Governance Flow',
    flowSubtitle: 'Follow how identity verification, Group Policy rules, and RBAC govern information flow across every branch.',
    flowNodes: [
      {
        code: '01 · VERIFY',
        label: 'User Authentication',
        sublabel: 'Single Enterprise Identity',
        metric: 'MFA & Policy Check',
        signalLabel: 'Kerberos / LDAP',
        detail: 'Staff sign in once with centrally governed credentials validated against redundant domain controllers.',
      },
      {
        code: '02 · GOVERN',
        label: 'OU & Group Policy',
        sublabel: 'Automated Device Rules',
        metric: '100% Standardized',
        signalLabel: 'GPO Sync',
        detail: 'Departmental policies automatically enforce encryption, USB restrictions, patch windows, and mapped drives.',
      },
      {
        code: '03 · AUTHORIZE',
        label: 'Role-Based Access',
        sublabel: 'Apps, Mail & File Shares',
        metric: 'Least-Privilege RBAC',
        signalLabel: 'Scoped Tokens',
        detail: 'Security groups control exact read/write permissions across finance folders, corporate mail, VPN, and databases.',
      },
      {
        code: '04 · AUDIT',
        label: 'Compliance Trail',
        sublabel: 'Real-Time Access Logs',
        metric: 'Instant Offboarding',
        signalLabel: 'Audit Reports',
        detail: 'Every login, permission change, and account lock is logged centrally for instant revocation and regulatory audits.',
      },
    ],
    deploymentPhases: [
      { phase: 'Phase 01', title: 'Identity & Org Mapping', detail: 'Design clean Organizational Units, naming standards, and departmental security groups.' },
      { phase: 'Phase 02', title: 'Redundant DC Deployment', detail: 'Build primary and secondary domain controllers with healthy DNS and site replication.' },
      { phase: 'Phase 03', title: 'GPO & RBAC Hardening', detail: 'Roll out tested security baselines, password policies, and mapped access controls.' },
      { phase: 'Phase 04', title: 'Workstation Onboarding', detail: 'Join headquarters and branch devices smoothly with zero user profile data loss.' },
    ],
    faqs: [
      {
        question: 'Can you clean up and restructure an existing messy Active Directory environment?',
        answer: 'Yes. We run thorough directory health audits, resolve replication and DNS errors, rationalize legacy GPOs, and migrate smoothly onto hardened domain controllers.',
      },
      {
        question: 'Does directory governance work across remote branch offices?',
        answer: 'Yes. Properly configured site topologies and read-only/branch controllers ensure fast local logins and reliable policy enforcement even across intermittent WAN links.',
      },
    ],
  },
  {
    id: 'email-solution',
    number: '07',
    title: 'Email Solution',
    tagline: 'One unified, sovereign platform for all corporate email and collaboration.',
    heroImage: IMAGES.networkOperations,
    icon: 'mail',
    category: 'Email & Messaging',
    summary:
      'High-availability on-premises and hybrid enterprise messaging clusters delivering LAN-speed collaboration across desktops, web, and mobile devices with predictable multi-year TCO.',
    detailedBrief: [
      'Corporate email remains the lifeblood of client communication, regulatory correspondence, and executive coordination—yet per-user recurring SaaS subscriptions escalate sharply in foreign currency as organizations scale past 100 to 500+ seats.',
      'Green IT Solutions architects sovereign, enterprise-grade corporate messaging platforms uniting email, shared calendars, contacts, and mobile sync under one resilient infrastructure. Multi-database availability groups eliminate single points of failure while giving your leadership complete ownership of sensitive corporate archives.',
      'Staff enjoy fast, unified access across desktop clients, browsers, tablets, and smartphones, integrated seamlessly with your enterprise directory and backed by daily encrypted snapshots and local Kathmandu engineering support.',
    ],
    challenge:
      'Compounding per-seat cloud email fees drain annual IT budgets, while fragmented mail setups struggle with mobile sync, mailbox quotas, and strict data-residency governance.',
    architecture:
      'Multi-database High-Availability enterprise mail cluster integrated with centralized directory governance, TLS-encrypted mobile/web sync, compliance archiving, and automated backup verification.',
    integrationLayers: ['HA Multi-DB Mail', 'Cross-Device Sync', 'Sovereign Archiving'],
    outcomes: [
      'Cut 3-year enterprise email TCO by up to 54% compared to per-seat cloud subscriptions',
      'Deliver LAN-speed mail, shared calendars, and seamless sync across PC, Mac, and mobile',
      'Keep full institutional sovereignty over corporate archives, retention, and compliance',
    ],
    specs: [
      { label: 'Resilience Model', value: 'Multi-Database HA Mail Cluster' },
      { label: 'Device Access', value: 'Desktop, Webmail & Encrypted Mobile' },
      { label: 'Governance', value: 'Directory SSO & Compliance Archive' },
    ],
    flowTitle: 'High-Availability Enterprise Messaging Flow',
    flowSubtitle: 'Explore how resilient mail routing, multi-database clusters, and archiving keep corporate communications fast and sovereign.',
    flowNodes: [
      {
        code: '01 · CLIENTS',
        label: 'Unified Devices',
        sublabel: 'Desktop, Web & Mobile',
        metric: 'Encrypted TLS Sync',
        signalLabel: 'Active Sync / IMAP',
        detail: 'Employees access mail, calendars, and global address lists seamlessly across office workstations and mobile devices.',
      },
      {
        code: '02 · AUTH',
        label: 'Directory & Policy',
        sublabel: 'SSO & Quota Governance',
        metric: 'Centralized Control',
        signalLabel: 'Role Routing',
        detail: 'Enterprise directory authentication governs mailbox creation, distribution lists, attachment limits, and retention rules.',
      },
      {
        code: '03 · CLUSTER',
        label: 'Multi-DB HA Mail',
        sublabel: 'Active-Active Redundancy',
        metric: '99.95% Uptime',
        signalLabel: 'DB Replication',
        detail: 'Mailboxes distribute across multiple replicated databases so single-store corruption or node failure never halts mail flow.',
      },
      {
        code: '04 · ARCHIVE',
        label: 'Sovereign Vault',
        sublabel: 'Compliance & Fast Restore',
        metric: 'Full Data Ownership',
        signalLabel: 'Immutable Backup',
        detail: 'Automated journaling, legal-hold archiving, and granular item-level recovery keep corporate history under local control.',
      },
    ],
    deploymentPhases: [
      { phase: 'Phase 01', title: 'Mailbox & TCO Sizing', detail: 'Audit mailbox count, storage growth, retention laws, and 3-year TCO savings.' },
      { phase: 'Phase 02', title: 'HA Cluster Build', detail: 'Deploy multi-database mail nodes, SSL certificates, and clean DNS records.' },
      { phase: 'Phase 03', title: 'Zero-Loss Migration', detail: 'Batch-migrate historic mailboxes and calendars with coexistence routing.' },
      { phase: 'Phase 04', title: 'Mobile & Admin Handover', detail: 'Configure mobile policies, backup drills, and administrator training.' },
    ],
    faqs: [
      {
        question: 'Can we migrate hundreds of existing mailboxes without losing historical emails or downtime?',
        answer: 'Yes. We stage background synchronization batches prior to cutover so every employee keeps their full historic inbox, folders, and calendars with minimal interruption.',
      },
      {
        question: 'Does on-premises enterprise email support modern smartphones and remote teams?',
        answer: 'Yes. Encrypted webmail and mobile sync protocols provide instant push email, calendar invites, and remote wipe controls across iOS, Android, macOS, and Windows.',
      },
    ],
  },
  {
    id: 'email-security',
    number: '08',
    title: 'Email Security',
    tagline: 'Safeguard your business from ransomware, phishing, and email-borne threats.',
    heroImage: IMAGES.solutionEmailSecurity,
    icon: 'mailShield',
    category: 'Email & Messaging',
    summary:
      'Dedicated multi-layered email security gateways defending corporate inboxes against ransomware payloads, executive spoofing, credential phishing, and malicious links before messages ever reach staff.',
    detailedBrief: [
      'Email is the #1 entry vector for enterprise ransomware, business email compromise (BEC), and credential theft. Because busy professionals receive hundreds of messages daily, relying solely on human caution leaves the entire corporate network exposed to a single accidental click.',
      'Green IT Solutions deploys specialized enterprise email security gateways directly in front of your on-premises or hybrid mail platform. Every incoming and outgoing message undergoes multi-engine anti-malware scanning, behavioral attachment sandboxing, URL time-of-click rewriting, and strict SPF/DKIM/DMARC sender authentication.',
      'Combined with automated quarantine workflows, outbound Data Loss Prevention (DLP) policies, and practical staff phishing-awareness workshops, we neutralize threats at the gateway before they ever touch an employee workstation.',
    ],
    challenge:
      'Ransomware attachments, spoofed executive wire requests, and sophisticated phishing links slip past basic spam filters and compromise entire corporate networks.',
    architecture:
      'Dedicated Secure Email Gateway (SEG) enforcing SPF/DKIM/DMARC authentication, behavioral attachment sandboxing, real-time URL defense, quarantine triage, and outbound DLP filtering.',
    integrationLayers: ['Secure Mail Gateway', 'Attachment Sandboxing', 'SPF/DKIM/DMARC & DLP'],
    outcomes: [
      'Block ransomware attachments, zero-day malware, and phishing links before inbox delivery',
      'Stop CEO fraud and domain spoofing with enforced SPF, DKIM, and DMARC policies',
      'Prevent accidental leaks of confidential banking or customer records via outbound DLP',
    ],
    specs: [
      { label: 'Threat Inspection', value: 'Multi-Engine AV + Behavioral Sandbox' },
      { label: 'Sender Identity', value: 'Enforced SPF, DKIM & DMARC' },
      { label: 'Data Protection', value: 'Outbound DLP & Quarantine Portal' },
    ],
    flowTitle: 'Multi-Stage Anti-Ransomware Email Defense Flow',
    flowSubtitle: 'Watch how every inbound message is authenticated, sandboxed, and scrubbed before reaching employee inboxes.',
    flowNodes: [
      {
        code: '01 · INGRESS',
        label: 'Reputation & Auth',
        sublabel: 'SPF / DKIM / DMARC',
        metric: 'Blocks Spoofing',
        signalLabel: 'SMTP Handshake',
        detail: 'Known botnets, forged sender domains, and unauthenticated bulk relays are dropped immediately at the gateway edge.',
      },
      {
        code: '02 · SANDBOX',
        label: 'Payload Detonation',
        sublabel: 'Attachment & URL Scan',
        metric: 'Zero-Day Detection',
        signalLabel: 'Behavioral Analysis',
        detail: 'Suspicious PDFs, Office macros, and archives execute inside an isolated cloud/local sandbox to catch hidden ransomware.',
      },
      {
        code: '03 · DLP & BEC',
        label: 'Impersonation Guard',
        sublabel: 'Phishing & Data Rules',
        metric: 'Anti-BEC Scoring',
        signalLabel: 'Policy Inspection',
        detail: 'Heuristics detect lookalike executive domains and enforce outbound Data Loss Prevention on confidential financial files.',
      },
      {
        code: '04 · DELIVER',
        label: 'Clean Inbox Only',
        sublabel: 'Quarantine & Telemetry',
        metric: '99.9% Threat Capture',
        signalLabel: 'Verified Mail',
        detail: 'Only verified safe messages enter user mailboxes while suspicious items route cleanly to administrator quarantine digests.',
      },
    ],
    deploymentPhases: [
      { phase: 'Phase 01', title: 'Domain & Threat Audit', detail: 'Assess existing MX routing, SPF/DKIM/DMARC gaps, and active spam/phishing volume.' },
      { phase: 'Phase 02', title: 'Gateway Integration', detail: 'Deploy Secure Email Gateway inline with zero disruption to live mail delivery.' },
      { phase: 'Phase 03', title: 'Sandbox & DLP Tuning', detail: 'Enable attachment detonation, URL defense, impersonation rules, and DLP templates.' },
      { phase: 'Phase 04', title: 'Reporting & Awareness', detail: 'Deliver weekly threat intelligence reports and staff cyber-hygiene refreshers.' },
    ],
    faqs: [
      {
        question: 'Does your Email Security gateway work with both on-premises and cloud-hosted email?',
        answer: 'Yes. The gateway inspects traffic inline at the MX layer, seamlessly protecting on-premises corporate mail clusters, hybrid setups, and hosted email platforms.',
      },
      {
        question: 'What happens if a legitimate business email gets flagged as suspicious?',
        answer: 'Safe-sender rules and a clean quarantine digest allow authorized admins or users to inspect and release legitimate messages immediately without losing data.',
      },
    ],
  },
  {
    id: 'virtual-desktop-infrastructure-vdi',
    number: '09',
    title: 'Virtual Desktop Infrastructure (VDI)',
    tagline: 'Use centralized, ultra-low-power virtualized computers across your enterprise.',
    heroImage: IMAGES.solutionVdi,
    icon: 'monitor',
    category: 'Virtualization & VDI',
    summary:
      'Replace noisy, power-hungry desktop towers with centralized server-hosted virtual desktops and <5W stateless zero-client endpoints—cutting endpoint energy and IT support overhead dramatically.',
    detailedBrief: [
      'Organizations with dozens or hundreds of staff waste massive budgets maintaining bulky desktop towers—battling constant OS patching, local virus infections, fan/hard-drive failures, electricity bills, and one-to-one desk troubleshooting.',
      'Green IT Solutions deploys centralized Virtual Desktop Infrastructure (VDI) where every employee’s full corporate desktop runs securely inside your data center server cluster. At the desk, bulky CPUs disappear—replaced by silent, solid-state <5W zero-client or thin-client terminals with zero moving parts and zero local data stored.',
      'IT administrators update one golden image to patch hundreds of workstations simultaneously, employees log into their personalized workspace from any desk or branch terminal, and confidential corporate data never leaves the secure server room.',
    ],
    challenge:
      'Hundreds of distributed PCs drive high electricity costs, frequent hardware breakdowns, local malware outbreaks, data leakage via USBs, and exhausting desk-by-desk IT maintenance.',
    architecture:
      'Centralized VDI broker and hypervisor desktop pools paired with <5W stateless zero-client/thin-client endpoints, golden-image provisioning, and profile/policy redirection.',
    integrationLayers: ['Centralized VDI Pools', '<5W Zero-Client Endpoints', 'Golden-Image Patching'],
    outcomes: [
      'Cut workstation power consumption from 150W+ desktop towers down to under 5W per desk',
      'Patch, secure, and provision hundreds of employee desktops from a single golden image',
      'Keep sensitive institutional data strictly inside the data center with zero local hard drives',
    ],
    specs: [
      { label: 'Endpoint Power', value: '< 5W zero-client hardware' },
      { label: 'Moving Parts', value: 'Zero local fans, drives, or OS' },
      { label: 'Administration', value: 'Single golden-image console' },
    ],
    flowTitle: 'Centralized VDI & Zero-Client Delivery Flow',
    flowSubtitle: 'See how one golden desktop image streams securely from the data center to ultra-low-power <5W desk endpoints.',
    flowNodes: [
      {
        code: '01 · IMAGE',
        label: 'Golden Master OS',
        sublabel: 'Single Patch & App Stack',
        metric: '1 Update = All Desks',
        signalLabel: 'Instant Clone',
        detail: 'IT teams patch OS updates, security controls, and corporate apps once on a master template instead of visiting every PC.',
      },
      {
        code: '02 · BROKER',
        label: 'VDI Compute Pool',
        sublabel: 'Data Center Hosted VMs',
        metric: 'Data Stays Central',
        signalLabel: 'Profile Mount',
        detail: 'Virtual desktops execute inside your high-availability server room with user profiles attached dynamically at login.',
      },
      {
        code: '03 · STREAM',
        label: 'Encrypted Display',
        sublabel: 'Low-Latency LAN/WAN',
        metric: 'Zero Local Storage',
        signalLabel: 'Pixel Stream',
        detail: 'Only encrypted screen pixels and keyboard/mouse inputs traverse the network—never raw corporate files or databases.',
      },
      {
        code: '04 · DESK',
        label: '<5W Zero-Client',
        sublabel: 'Silent Stateless Endpoint',
        metric: '95% Less Desk Power',
        signalLabel: 'Any-Desk Login',
        detail: 'Employees plug in and log onto their exact workspace from any terminal with zero local hard-drive failures or heat.',
      },
    ],
    deploymentPhases: [
      { phase: 'Phase 01', title: 'Persona & App Profiling', detail: 'Group staff into task, office, and power-user desktop profiles.' },
      { phase: 'Phase 02', title: 'VDI Cluster & Golden Image', detail: 'Size host compute/IOPS and build hardened master desktop templates.' },
      { phase: 'Phase 03', title: 'Pilot Department Rollout', detail: 'Validate peripheral printing, branch bandwidth, and user ergonomics with a pilot team.' },
      { phase: 'Phase 04', title: 'Enterprise Endpoint Swap', detail: 'Replace legacy towers across floors and labs with <5W zero-client terminals.' },
    ],
    faqs: [
      {
        question: 'What happens if a zero-client unit at a desk is accidentally damaged?',
        answer: 'Because zero-clients store zero data or OS locally, swapping in a spare unit takes under two minutes—the employee logs back in and resumes their exact open session immediately.',
      },
      {
        question: 'Can zero-client desktops support dual monitors, printers, and banking peripherals?',
        answer: 'Yes. Enterprise VDI endpoints cleanly support dual HD displays, office printing, and policy-approved USB peripherals while blocking unauthorized thumb drives.',
      },
    ],
  },
  {
    id: 'servers',
    number: '10',
    title: 'Servers',
    tagline: 'High-performance enterprise servers engineered for modern data centers.',
    heroImage: IMAGES.heroDatacenter,
    icon: 'cpu',
    category: 'Servers & Databases',
    summary:
      'Right-sized, energy-efficient multi-OEM rack, tower, and modular blade server platforms engineered for virtualization clusters, core databases, high availability, and low data center PUE.',
    detailedBrief: [
      'The data center has become the operational heartbeat of every modern business. Yet too many IT departments spend most of their budget nursing aging, power-hungry legacy hardware—leaving too little capital or compute headroom to launch new digital services.',
      'As an independent systems integrator, Green IT Solutions benchmarks, procures, and integrates high-performance multi-OEM rack, tower, and blade servers precisely matched to your workload profile—whether powering core banking databases, hypervisor hosts, VDI pools, or branch edge services.',
      'Every server deployment includes dual redundant power supplies, out-of-band remote management hardening, structured rack thermal airflow planning, enterprise OS optimization, and single-contract Annual Maintenance coverage backed by our Kathmandu Quick Response Team.',
    ],
    challenge:
      'Aging, oversized, or poorly matched server hardware drains IT budgets on reactive repairs while causing thermal hotspots, unpredictable downtime, and sluggish application response.',
    architecture:
      'Multi-OEM enterprise rack and modular servers featuring high-efficiency redundant power supplies, NVMe/SAS storage tiers, dual-port 10/25GbE NICs, and hardened out-of-band lifecycle management.',
    integrationLayers: ['Rack & Blade Compute', 'Redundant Power & I/O', 'OS & Firmware Hardening'],
    outcomes: [
      'Deliver sustained peak throughput for virtualization, ERP, and core banking workloads',
      'Reduce rack heat and power waste with high-efficiency PSUs and right-sized multi-core CPUs',
      'Simplify lifecycle firmware patching and proactive hardware health alerts via out-of-band management',
    ],
    specs: [
      { label: 'Form Factors', value: '1U/2U Rack, Tower & Modular Blade' },
      { label: 'Redundancy', value: 'Dual Hot-Swap PSU, RAID & Multi-NIC' },
      { label: 'Management', value: 'Hardened Out-of-Band BMC Telemetry' },
    ],
    flowTitle: 'Enterprise Server Sizing & Lifecycle Telemetry Flow',
    flowSubtitle: 'Track how workloads map onto right-sized redundant server hardware with proactive health monitoring.',
    flowNodes: [
      {
        code: '01 · BENCHMARK',
        label: 'Workload Sizing',
        sublabel: 'CPU, RAM & I/O Profile',
        metric: 'Zero Over-Buying',
        signalLabel: 'TCO Modeling',
        detail: 'Engineers benchmark application compute, memory bandwidth, and expansion headroom to select the exact vendor-neutral platform.',
      },
      {
        code: '02 · HARDWARE',
        label: 'Redundant Compute',
        sublabel: 'Dual PSU & 10/25GbE',
        metric: 'High-Efficiency PUE',
        signalLabel: 'Rack Integration',
        detail: 'Enterprise rack and blade nodes deploy with hot-swap power supplies, ECC memory, fast NVMe tiers, and clean airflow cabling.',
      },
      {
        code: '03 · HARDEN',
        label: 'Firmware & OS',
        sublabel: 'Baseline Hardened Stack',
        metric: 'Audit Compliant',
        signalLabel: 'BMC Telemetry',
        detail: 'BIOS, RAID controllers, network firmware, and enterprise server OS layers are locked down and validated before handover.',
      },
      {
        code: '04 · PROTECT',
        label: 'Proactive AMS',
        sublabel: 'Predictive Fault Alerts',
        metric: '24/7 QRT Care',
        signalLabel: 'Hardware SLA',
        detail: 'Out-of-band health sensors flag thermal spikes, fan wear, or predictive disk faults early so our QRT replaces parts before failure.',
      },
    ],
    deploymentPhases: [
      { phase: 'Phase 01', title: 'Compute & Power Audit', detail: 'Verify rack U-space, UPS load budget, cooling capacity, and workload growth.' },
      { phase: 'Phase 02', title: 'Multi-OEM Procurement', detail: 'Source genuine enterprise hardware with verified local warranty and spares.' },
      { phase: 'Phase 03', title: 'Rack Burn-In & Hardening', detail: 'Execute 48-hour stress testing, firmware baselines, and dual-path networking.' },
      { phase: 'Phase 04', title: 'AMS & Telemetry Onboarding', detail: 'Connect out-of-band health alerts into our Kathmandu monitoring and QRT desk.' },
    ],
    faqs: [
      {
        question: 'How do you help us choose between different global server manufacturers?',
        answer: 'Because we are vendor-neutral across major global server ecosystems, we compare CPU density, power efficiency, warranty turnaround in Nepal, and 5-year TCO objectively.',
      },
      {
        question: 'Do you handle full rack installation, structured cabling, and OS setup?',
        answer: 'Yes. Every delivery is turnkey—covering physical racking, redundant power/network cabling, firmware hardening, OS or hypervisor setup, and full handover documentation.',
      },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'it-consultation',
    number: '01',
    title: 'IT Consultation (SWOT, TCO & ROI)',
    track: 'Advisory & Audits',
    icon: 'compass',
    shortDesc:
      'Vendor-neutral corporate advisory incorporating SWOT, Total Cost of Ownership (TCO), ROI, and Cost-Benefit (CB) ratio analysis.',
    detail:
      'Before you commit capital to hardware or software, our independent systems consultants evaluate business alignment using formal SWOT, TCO, ROI, and Cost-Benefit (CB) frameworks—delivering an unbiased, energy-efficient roadmap with transparent multi-year payback.',
    deliverables: [
      'Unbiased SWOT, TCO, ROI & Cost-Benefit (CB) financial modeling',
      'Right-sized virtualization, storage, directory & sovereign email blueprints',
      'Phased zero-disruption multi-vendor modernization roadmap',
    ],
    responseCommitment: 'Formal advisory report within 10 business days',
    faqs: [
      {
        question: 'Why start with a formal SWOT and TCO consultation before buying equipment?',
        answer: 'Independent financial and technical modeling prevents oversized hardware purchases, single-vendor lock-in, and hidden recurring licensing fees over a 3-to-5-year lifecycle.',
      },
      {
        question: 'Is your advisory tied to any single hardware brand?',
        answer: 'Never. Our recommendations are 100% vendor-neutral and built strictly around workload performance, interoperability, energy efficiency, and local serviceability.',
      },
    ],
  },
  {
    id: 'report-generation',
    number: '02',
    title: 'Baseline Survey & Scientific Reporting',
    track: 'Advisory & Audits',
    icon: 'fileBar',
    shortDesc:
      'Comprehensive baseline infrastructure surveys paired with logical, scientific uptime, capacity, and audit documentation.',
    detail:
      'Every engagement starts with a structured baseline survey of your existing IT environment—followed by recurring monthly and quarterly scientific reports covering server utilization, SLA uptime, energy reduction, backup verification, and compliance posture.',
    deliverables: [
      'Initial multi-vendor infrastructure baseline survey & risk register',
      'Monthly SLA uptime, incident triage & power-efficiency reports',
      'Capacity planning forecasts for compute, memory, and enterprise storage',
    ],
    responseCommitment: 'Baseline audit + monthly/quarterly executive reviews',
    faqs: [
      {
        question: 'Are your reports suitable for banking and institutional IT audits?',
        answer: 'Yes. Our documentation follows clear, evidence-backed templates detailing inventory baselines, patch history, backup restore drills, and SLA availability metrics.',
      },
      {
        question: 'What does an initial baseline survey inspect?',
        answer: 'We audit physical and virtual hosts, storage utilization, rack power/UPS load, LAN/WAN topology, firewall posture, and active backup recoverability.',
      },
    ],
  },
  {
    id: 'network-monitoring',
    number: '03',
    title: '24/7 Visible Network Monitoring',
    track: 'Operations & Care',
    icon: 'activity',
    shortDesc:
      'Proactive uptime/downtime tracking and visible diagnostic troubleshooting across headquarters LAN, branch WAN, and VPN links.',
    detail:
      'Failure to detect silent system faults or WAN bottlenecks early can bring business operations to a standstill. Our vendor-agnostic diagnostic telemetry continuously tracks packet loss, latency, bandwidth saturation, and security faults so issues are resolved before staff experience outages.',
    deliverables: [
      '24/7 LAN/WAN/VPN uptime tracking & intelligent threshold alerting',
      'Real-time bandwidth diagnostics & security fault detection',
      'Proactive root-cause escalation to our Kathmandu engineering desk',
    ],
    responseCommitment: 'Continuous telemetry polling & automated escalation',
    faqs: [
      {
        question: 'Can you monitor multi-branch offices and remote hydropower sites outside Kathmandu?',
        answer: 'Yes. Our monitoring spans headquarters core fabrics, nationwide branch routers, encrypted VPN tunnels, and remote site links from a unified visibility view.',
      },
      {
        question: 'Does visible monitoring work across mixed switch and firewall brands?',
        answer: 'Yes. Using open telemetry and SNMP protocols, we monitor heterogeneous enterprise networking and server gear cleanly without vendor lock-in.',
      },
    ],
  },
  {
    id: 'ams',
    number: '04',
    title: 'Annual Maintenance Services (AMS) & QRT',
    track: 'Operations & Care',
    icon: 'wrench',
    shortDesc:
      'Single-contract yearly upkeep across heterogeneous hardware and software, backed by our rapid-dispatch Quick Response Team (QRT).',
    detail:
      'Built for Nepal’s commercial banks, manufacturing houses, and national institutions, our unified AMS contracts deliver scheduled preventive maintenance, firmware and security governance, backup verification, and priority on-site dispatch via our 24/7 Quick Response Team (QRT).',
    deliverables: [
      'Scheduled quarterly preventive hardware, hypervisor & storage audits',
      'Priority Quick Response Team (QRT) remote & on-site Kathmandu dispatch',
      'Firmware governance, security patching & backup restore verification',
    ],
    responseCommitment: 'Contractual SLA with 24/7 QRT hotline (+977-9851034042)',
    faqs: [
      {
        question: 'Can one AMS contract cover our servers, storage, firewalls, and email together?',
        answer: 'Yes. Our vendor-neutral AMS eliminates juggling multiple separate maintenance vendors by placing your entire core IT stack under one accountable SLA.',
      },
      {
        question: 'How fast does the Quick Response Team respond to critical incidents?',
        answer: 'Critical incidents receive immediate remote triage (within 30 minutes on Mission-Critical SLAs) paired with rapid physical dispatch from our Naya Naikap, Kathmandu hub.',
      },
    ],
  },
  {
    id: 'corporate-training',
    number: '05',
    title: 'Enterprise IT & Staff Corporate Training',
    track: 'Enablement & Staffing',
    icon: 'graduation',
    shortDesc:
      'Specialized hands-on technical tracks for IT administrators alongside practical cyber-hygiene workshops for corporate staff.',
    detail:
      'Infrastructure yields maximum ROI only when your people master it. We conduct practical Kathmandu workshops covering virtualization, SAN/NAS storage, Active Directory, corporate messaging, and network security for IT administrators—plus phishing safety and productivity training for non-IT staff.',
    deliverables: [
      'Hands-on admin labs (virtualization, storage, directory, messaging & security)',
      'Non-technical corporate workshops on email safety & ransomware awareness',
      'Tailored operational runbooks and post-deployment handover coaching',
    ],
    responseCommitment: 'On-site Kathmandu workshops or scheduled cohorts',
    faqs: [
      {
        question: 'Do you customize training around our exact deployed environment?',
        answer: 'Yes. Rather than generic slides, our engineers build lab exercises and runbooks directly around your live cluster architecture, firewall policies, and backup workflows.',
      },
      {
        question: 'Do you run phishing and cyber-safety sessions for non-technical employees?',
        answer: 'Yes. Our staff workshops teach finance, HR, and branch teams how to spot spoofed emails, unsafe attachments, and social engineering attacks.',
      },
    ],
  },
  {
    id: 'outsourcing',
    number: '06',
    title: 'Resident Engineering & Technical Outsourcing',
    track: 'Enablement & Staffing',
    icon: 'users',
    shortDesc:
      'Vetted resident engineers and virtual operational teams deployed to run day-to-day enterprise IT reliably without hiring overhead.',
    detail:
      'Scale your technical operations without months of recruitment and training overhead. Green IT Solutions deploys certified resident system administrators, network specialists, and field technicians backed directly by our senior multi-domain Kathmandu systems integration bench.',
    deliverables: [
      'Dedicated resident engineers or shared virtual managed-operations pods',
      'Standardized ticketing, documentation & compliance handover workflows',
      'Direct escalation to senior compute, storage, network & security architects',
    ],
    responseCommitment: 'Flexible full-time, hybrid, or virtual deployment',
    faqs: [
      {
        question: 'What happens when a resident engineer takes leave or encounters a complex outage?',
        answer: 'Every resident engineer is backed by our Kathmandu QRT bench—guaranteeing seamless backup coverage and instant escalation to senior architects with zero operational gap.',
      },
      {
        question: 'Can we start with hybrid or virtual operational outsourcing before full-time staffing?',
        answer: 'Yes. We structure flexible part-time, virtual, or dedicated on-site deployments aligned with your ticket volume and office hours.',
      },
    ],
  },
];

export const SUPPORT_TIERS: SupportTier[] = [
  {
    id: 'standard-care',
    name: 'Essential Care AMS',
    audience: 'Growing businesses (25–100 users)',
    sla: 'Business-hour support · 4-hr response',
    highlights: [
      'Quarterly preventive infrastructure & network health audits',
      'Remote troubleshooting & scheduled security patch windows',
      'Monthly system uptime & backup verification report',
      'Direct access to certified Kathmandu systems engineers',
    ],
  },
  {
    id: 'enterprise-ams',
    name: 'Enterprise QRT AMS',
    audience: 'Corporate houses & multi-branch institutions',
    sla: 'Extended coverage · 2-hr on-site Kathmandu SLA',
    recommended: true,
    highlights: [
      'Everything in Essential Care plus continuous network monitoring',
      'Priority Quick Response Team (QRT) on-site dispatch',
      'Hypervisor cluster, enterprise mail & SAN/NAS storage health tuning',
      'Bi-annual corporate staff IT & cyber-hygiene refresher workshop',
    ],
  },
  {
    id: 'mission-critical',
    name: 'Mission-Critical 24/7',
    audience: 'Commercial banks, data centers & national agencies',
    sla: '24/7/365 QRT hotline · 30-min critical triage',
    highlights: [
      'Dedicated technical account lead & resident engineer option',
      'Continuous LAN/WAN/VPN telemetry & security fault alerting',
      'Automated DR failover drills & regulatory compliance report packs',
      'Single-point multi-OEM escalation across compute, storage & network',
    ],
  },
];

export const PARTNERS: PartnerItem[] = [
  {
    id: 'dell',
    name: 'Dell Technologies',
    category: 'Compute & Virtualization',
    role: 'Enterprise Compute & Infrastructure',
    focus: 'High-efficiency rack servers, modular compute nodes, and scalable enterprise data center systems.',
  },
  {
    id: 'lenovo',
    name: 'Lenovo',
    category: 'Compute & Virtualization',
    role: 'Data Center Systems',
    focus: 'Reliable enterprise compute platforms, edge servers, and commercial workplace hardware.',
  },
  {
    id: 'supermicro',
    name: 'Supermicro',
    category: 'Compute & Virtualization',
    role: 'Green Compute Architecture',
    focus: 'Resource-saving, energy-efficient multi-node server designs engineered for low PUE data centers.',
  },
  {
    id: 'nutanix',
    name: 'Nutanix',
    category: 'Compute & Virtualization',
    role: 'Hyperconverged Infrastructure',
    focus: 'Unified compute, virtualization, and software-defined storage clusters with simplified lifecycle management.',
  },
  {
    id: 'proxmox',
    name: 'Proxmox',
    category: 'Compute & Virtualization',
    role: 'Open Enterprise Virtualization',
    focus: 'Flexible, subscription-transparent hypervisor clustering, container hosting, and integrated backup workflows.',
  },
  {
    id: 'citrix',
    name: 'Citrix',
    category: 'Compute & Virtualization',
    role: 'Workspace & VDI Delivery',
    focus: 'Secure virtual application and desktop delivery across branch offices and zero-client endpoints.',
  },
  {
    id: 'veeam',
    name: 'Veeam',
    category: 'Storage & Continuity',
    role: 'Backup & Availability',
    focus: 'Agentless workload backup, immutable ransomware recovery vaults, and instant disaster recovery replication.',
  },
  {
    id: 'veritas',
    name: 'Veritas',
    category: 'Storage & Continuity',
    role: 'Enterprise Data Protection',
    focus: 'High-availability clustering and multi-site backup governance for regulated institutional environments.',
  },
  {
    id: 'synology',
    name: 'Synology',
    category: 'Storage & Continuity',
    role: 'Enterprise NAS & Backup Storage',
    focus: 'High-density rackmount NAS storage, snapshot replication, and private file collaboration arrays.',
  },
  {
    id: 'cisco',
    name: 'Cisco',
    category: 'Networking & Edge',
    role: 'Enterprise Core Networking',
    focus: 'High-availability core switching, multi-branch routing, wireless fabrics, and secure VPN backbones.',
  },
  {
    id: 'fortinet',
    name: 'Fortinet',
    category: 'Networking & Edge',
    role: 'Next-Gen Firewalls & SD-WAN',
    focus: 'Hardware-accelerated perimeter security, secure SD-WAN branch connectivity, and zero-trust access.',
  },
  {
    id: 'juniper',
    name: 'Juniper Networks',
    category: 'Networking & Edge',
    role: 'Carrier & Core Switching',
    focus: 'High-throughput campus switching, automated routing fabrics, and resilient wide-area networking.',
  },
  {
    id: 'ubiquiti',
    name: 'Ubiquiti',
    category: 'Networking & Edge',
    role: 'Campus Wireless & Access LAN',
    focus: 'License-free enterprise Wi-Fi deployments, PoE switching, and centralized multi-site access management.',
  },
  {
    id: 'paloalto',
    name: 'Palo Alto Networks',
    category: 'Cyber Security & OS',
    role: 'Zero-Trust Network Security',
    focus: 'Deep-inspection next-generation firewalls, threat prevention, and enterprise security operations.',
  },
  {
    id: 'trendmicro',
    name: 'Trend Micro',
    category: 'Cyber Security & OS',
    role: 'Hybrid Workload & Email Defense',
    focus: 'Anti-ransomware mail gateways, server workload security, and centralized enterprise threat defense.',
  },
  {
    id: 'bitdefender',
    name: 'Bitdefender',
    category: 'Cyber Security & OS',
    role: 'Endpoint & Virtualization Security',
    focus: 'Lightweight, virtualization-aware endpoint detection and response across physical and virtual hosts.',
  },
  {
    id: 'redhat',
    name: 'Red Hat',
    category: 'Cyber Security & OS',
    role: 'Enterprise Linux & Automation',
    focus: 'Hardened enterprise Linux operating systems, container platforms, and infrastructure automation.',
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    category: 'Cyber Security & OS',
    role: 'Enterprise OS, Directory & Messaging',
    focus: 'Enterprise server operating systems, centralized directory governance, databases, and collaborative messaging.',
  },
];

export const CLIENT_SECTORS: ClientSectorItem[] = [
  {
    id: 'banking-bfsi',
    name: 'Commercial & Development Banks',
    icon: 'landmark',
    organizationsServed: 'Core Banking & Head-Office Data Centers',
    flagshipStack: 'HA Virtualization · Redundant SAN · Automated BCP · 24/7 QRT',
    impactSummary:
      'High-availability virtualization, multi-database storage, and audit-ready disaster recovery built for Nepal’s regulated financial institutions.',
    deliverables: [
      'Server consolidation cutting data center power & UPS load',
      'Directory governance & encrypted institutional file transfer',
    ],
  },
  {
    id: 'energy-hydro',
    name: 'Hydropower & Energy Utilities',
    icon: 'zap',
    organizationsServed: 'Generation Projects & Kathmandu Corporate Offices',
    flagshipStack: 'Multi-Site SD-WAN/VPN · Sovereign Messaging · Telemetry',
    impactSummary:
      'Dependable multi-site WAN/VPN connectivity linking remote project sites with Kathmandu headquarters under proactive network monitoring.',
    deliverables: [
      'Uptime & bandwidth diagnostics across remote plant links',
      'Sovereign corporate messaging & anti-ransomware defense',
    ],
  },
  {
    id: 'manufacturing-industrial',
    name: 'Manufacturing & Industrial Groups',
    icon: 'factory',
    organizationsServed: 'Multi-Plant Enterprises & Trading Houses',
    flagshipStack: 'Zero-Client VDI · Clustered RDBMS · Enterprise QRT AMS',
    impactSummary:
      'Centralized VDI workstations and ERP database optimization lowering floor maintenance overhead and keeping distribution lines uninterrupted.',
    deliverables: [
      'Zero-client desktop rollouts across factory & branch offices',
      'Quarterly preventive AMS & rapid Kathmandu Valley dispatch',
    ],
  },
  {
    id: 'public-institutional',
    name: 'National Agencies & Public Sector',
    icon: 'building',
    organizationsServed: 'Regulatory Bodies & National Organizations',
    flagshipStack: 'Baseline Surveys · Enterprise Linux · Immutable Backups',
    impactSummary:
      'Standards-based, vendor-neutral infrastructure deployments compliant with local governance, backed by scientific reporting and staff training.',
    deliverables: [
      'Formal SWOT, TCO & Cost-Benefit advisory documentation',
      'Hands-on administration training for internal IT teams',
    ],
  },
  {
    id: 'healthcare-education',
    name: 'Healthcare & Academic Campuses',
    icon: 'heartPulse',
    organizationsServed: 'Hospitals, Labs & Higher Education Institutions',
    flagshipStack: 'VDI Labs · High-Density NAS/SAN · Endpoint Defense',
    impactSummary:
      'Silent, cool-running zero-client labs and resilient medical/student record storage engineered for long lifecycles and minimal electricity draw.',
    deliverables: [
      'Fast desktop provisioning for computer labs & clinical desks',
      'Encrypted storage arrays with automated daily snapshots',
    ],
  },
  {
    id: 'telecom-corporate',
    name: 'Corporate Conglomerates & Telecom',
    icon: 'radio',
    organizationsServed: 'High-Headcount Multi-Branch Enterprises',
    flagshipStack: 'HA Corporate Mail · Perimeter Security · Resident Engineers',
    impactSummary:
      'Predictable multi-year enterprise email TCO, perimeter threat management, and certified resident engineers supporting continuous expansion.',
    deliverables: [
      '300+ mailbox sovereign email migrations with LAN-speed access',
      'Dedicated resident engineers backed by senior QRT leads',
    ],
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'banking-virtualization',
    sector: 'Commercial Banking · Kathmandu',
    client: 'National Commercial Bank Infrastructure',
    headline: 'Consolidated 24 legacy physical servers into a 3-host HA virtual cluster with shared SAN storage',
    metric: '-68% Data Center Power Draw',
    metricContext: 'Measured over 12 months post-cutover across primary Kathmandu DC',
    before:
      'Individual banking utilities, reporting tools, and branch services ran on 24 aging physical servers operating at under 10% utilization with high cooling overhead.',
    solution:
      'Green IT Solutions integrated a vendor-neutral N+1 hypervisor cluster backed by dual-controller dynamic-pool SAN storage and automated replication across weekend cutover windows.',
    outcome:
      'Cut rack power consumption by 68%, eliminated unplanned single-host downtime, and reduced new server provisioning from 3 weeks to under 25 minutes.',
    quote:
      'Green IT Solutions consolidated our server room without a single missed banking cycle. Their Quick Response Team keeps our core infrastructure disciplined and audit-ready.',
    author: 'Prakash Shrestha',
    role: 'Head of IT Infrastructure, National Financial Institution',
  },
  {
    id: 'sovereign-mail-migration',
    sector: 'Corporate Group · Multi-Branch Nepal',
    client: '380-Seat Enterprise Messaging Migration',
    headline: 'Deployed multi-database on-premises enterprise mail cluster replacing escalating SaaS bills',
    metric: '54% 3-Year Email TCO Reduction',
    metricContext: 'Across 380 corporate mailboxes with dual-node HA resilience',
    before:
      'Rapid headcount growth caused annual foreign-currency email licensing bills to surge while branch offices experienced bandwidth delays on large attachments.',
    solution:
      'Integrated a redundant local messaging cluster with multi-database segmentation, directory access governance, gateway anti-ransomware filtering, and daily immutable snapshots.',
    outcome:
      'Reduced 3-year messaging expenditure by 54%, delivered LAN-speed mail access across Kathmandu offices, and established full internal control over corporate archives.',
    quote:
      'Moving to a properly architected local enterprise messaging platform gave us predictable costs and noticeably faster collaboration across all our departments.',
    author: 'Sunita Karki',
    role: 'Director of Operations, Kathmandu Corporate Group',
  },
  {
    id: 'network-ams-continuity',
    sector: 'Institutional & Multi-Branch · Nepal',
    client: 'Multi-Site Core Network & 24/7 AMS Governance',
    headline: 'Unified visible LAN/WAN/VPN monitoring and preventive AMS across 14 branches',
    metric: '99.94% Annual Network Uptime',
    metricContext: 'Audited via monthly scientific SLA performance reports',
    before:
      'Intermittent branch disconnects went undetected until staff reported outages, resulting in lost productivity and reactive troubleshooting.',
    solution:
      'Standardized multi-branch routing and redundant VPN links, deployed visible diagnostic network telemetry, and onboarded the organization onto our Enterprise QRT Annual Maintenance SLA.',
    outcome:
      'Achieved 99.94% verified uptime, cut mean-time-to-resolution under 45 minutes, and provided leadership with transparent monthly capacity and health reports.',
    quote:
      'The difference was immediate—instead of calling IT after systems go down, Green IT flags link issues proactively and documents every resolution clearly.',
    author: 'Bikram Adhikari',
    role: 'Chief Systems Administrator, National Enterprise Partner',
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'systems-integration-engineer',
    title: 'Systems Integration Engineer (Virtualization & Compute)',
    department: 'Engineering & Support',
    employmentType: 'Full-Time',
    location: 'Kathmandu, Nepal (On-site & Client Sites)',
    experience: '2+ years in enterprise systems integration',
    summary:
      'Deploy, integrate, and troubleshoot multi-OEM hypervisor clusters, dual-controller SAN/NAS storage, enterprise directory services, and on-premises messaging for banking and corporate clients.',
    requirements: [
      'Hands-on experience with enterprise Type-1 hypervisors and server OS administration',
      'Strong diagnostic skills across corporate mail systems, backup verification, and SAN/NAS storage',
      'Clear client communication skills and readiness for Quick Response Team (QRT) rotations',
    ],
  },
  {
    id: 'network-specialist',
    title: 'Network & Security Infrastructure Engineer',
    department: 'Engineering & Support',
    employmentType: 'Full-Time',
    location: 'Kathmandu, Nepal',
    experience: '2–4 years in enterprise networking',
    summary:
      'Design, secure, and monitor multi-branch LAN/WAN/SD-WAN networks, VLAN segmentation, and next-generation perimeter firewalls with visible diagnostic telemetry.',
    requirements: [
      'Solid command of enterprise routing, switching, firewall policies, and WAN troubleshooting',
      'Experience configuring uptime/SNMP monitoring tools and documenting multi-vendor topologies',
      'Recognized enterprise networking or security certification preferred',
    ],
  },
  {
    id: 'hardware-network-tech',
    title: 'Data Center & Field Systems Technician',
    department: 'Engineering & Support',
    employmentType: 'Full-Time / Part-Time',
    location: 'Kathmandu Valley, Nepal',
    experience: '1+ years field technical support',
    summary:
      'Execute rack installations, multi-OEM server setup, zero-client VDI rollouts, preventive AMS checks, and on-site endpoint troubleshooting across client offices.',
    requirements: [
      'Practical proficiency in enterprise server hardware, UPS systems, and structured LAN cabling',
      'Reliable field support attitude with structured preventive maintenance reporting',
      'Two-wheeler license for rapid Kathmandu Valley QRT site visits is a plus',
    ],
  },
  {
    id: 'business-development-sales',
    title: 'Business Development Manager / Solutions Advisor',
    department: 'Growth & Advisory',
    employmentType: 'Full-Time',
    location: 'Kathmandu, Nepal',
    experience: '2–5 years B2B ICT sales & enterprise advisory',
    summary:
      'Build lasting executive relationships across Nepal’s banking, hydropower, manufacturing, and public sectors—presenting vendor-neutral TCO/ROI value for systems integration and AMS.',
    requirements: [
      'Proven B2B account growth and technical proposal coordination in Nepal’s ICT industry',
      'Ability to communicate SWOT, TCO, and ROI advantages clearly to CIOs and procurement committees',
      'Strong presentation skills in English and Nepali',
    ],
  },
  {
    id: 'business-analyst-writer',
    title: 'Business Analyst & Technical Content Specialist',
    department: 'Growth & Advisory',
    employmentType: 'Full-Time / Part-Time',
    location: 'Kathmandu, Nepal (Hybrid)',
    experience: '1–3 years analysis or technical documentation',
    summary:
      'Support baseline client assessments, TCO/CB financial models, solution briefs, corporate training manuals, and scientific client documentation alongside senior systems architects.',
    requirements: [
      'Analytical mindset with crisp, accurate English technical and business writing',
      'Familiarity with enterprise IT concepts (virtualization, storage, email security, networking)',
      'Experience producing proposals, training guides, or operational documentation',
    ],
  },
];
