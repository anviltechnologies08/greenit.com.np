export type PageKey = 'home' | 'about' | 'solutions' | 'services' | 'careers' | 'contact';

export type SolutionIconName =
  | 'server'
  | 'monitor'
  | 'hardDrive'
  | 'mail'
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

export interface SolutionItem {
  id: string;
  number: string;
  title: string;
  icon: SolutionIconName;
  category:
    | 'Virtualization & VDI'
    | 'Storage & Continuity'
    | 'Email & Messaging'
    | 'Networking & Security'
    | 'Servers & Databases';
  summary: string;
  challenge: string;
  architecture: string;
  vendors: string[];
  outcomes: string[];
  specs: { label: string; value: string }[];
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  icon: ServiceIconName;
  shortDesc: string;
  detail: string;
  deliverables: string[];
  responseCommitment: string;
}

export type PartnerId =
  | 'vmware'
  | 'netapp'
  | 'microsoft'
  | 'cisco'
  | 'veeam'
  | 'redhat'
  | 'trendmicro'
  | 'symantec'
  | 'bitdefender'
  | 'panologic'
  | 'globalscape'
  | 'neverfail';

export interface PartnerItem {
  id: PartnerId;
  name: string;
  category: 'Virtualization & Cloud' | 'Storage & Continuity' | 'Security & Backup' | 'Networking & Systems';
  role: string;
  focus: string;
}

export interface EnterpriseEcosystemBrand {
  name: string;
  domain: string;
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

export const IMAGES = {
  heroDatacenter: '/src/assets/images/hero_green_datacenter_1798539787670.jpg',
  kathmanduStudio: '/src/assets/images/about_kathmandu_studio_1798539792539.jpg',
  virtualizationInfra: '/src/assets/images/solution_virtualization_infra_1798539787725.jpg',
  networkOperations: '/src/assets/images/service_network_operations_1798539791207.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'Green IT Solutions Pvt. Ltd.',
  shortName: 'Green IT Solutions',
  slogan: 'Make your thoughts greener',
  mission: 'Shaping your creativity and job with an appropriate technology is our mission.',
  philosophy: 'Less input and huge output — stronger, faster, eco-friendly IT infrastructure with a negligible carbon footprint.',
  tagline: 'Pioneering sustainable enterprise IT infrastructure, virtualization, NetApp storage, and 24/7 QRT support in Nepal.',
  address: 'Adarsha Nagar, Naya Naikap-14, Kathmandu, Nepal',
  poBox: 'GPO Box: 3433',
  phones: ['+977-1-5234472', '+977-1-5234756'],
  fax: '+977-1-5234894',
  qrtMobile: '+977-9851034042',
  email: 'info@greenit.com.np',
  careersEmail: 'jobs@greenit.com.np',
  website: 'greenit.com.np',
  officeHours: 'Sunday – Friday, 9:30 AM – 5:30 PM NPT (QRT 24/7 for AMS clients)',
};

export const HERO_METRICS = [
  {
    value: 'Up to 95%',
    label: 'Hardware utilization',
    context: 'Up from 5–10% on legacy single-app servers',
  },
  {
    value: '12 Global',
    label: 'Authorized tech partners',
    context: 'VMware, NetApp, Microsoft, Cisco, Veeam & more',
  },
  {
    value: '24/7 QRT',
    label: 'Quick Response Team',
    context: 'Rapid troubleshooting across Kathmandu Valley',
  },
  {
    value: 'Up to 70%',
    label: 'Power & cooling reduction',
    context: 'Lower electricity & UPS/generator fuel load',
  },
];

export const GREEN_COMPUTING_COMPARISON: GreenComparisonItem[] = [
  {
    metric: 'Server Compute Utilization',
    traditional: '5% – 10% (one app per physical server)',
    greenIt: 'Up to 95% via VMware hypervisor consolidation',
  },
  {
    metric: 'Desktop Endpoint Energy Draw',
    traditional: '120W – 200W per bulky tower PC',
    greenIt: '< 5W with PanoLogic zero-client VDI',
  },
  {
    metric: 'Storage Management & Rebuild',
    traditional: 'Manual RAID hot spares & long degraded arrays',
    greenIt: 'NetApp Dynamic Disk Pools (DDP) auto-healing',
  },
  {
    metric: 'Workload Provisioning & Recovery',
    traditional: 'Weeks of procurement & slow cold restores',
    greenIt: 'Minutes via VM encapsulation & Veeam/Neverfail HA',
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
      'We inspect existing servers, SAN/NAS storage, LAN/WAN topology, power draw, and licensing overhead to establish an exact technical baseline.',
    outputs: 'Baseline infrastructure inventory & energy audit',
  },
  {
    step: '02',
    title: 'SWOT, TCO & ROI Blueprint',
    summary:
      'Our consultants run formal SWOT, Total Cost of Ownership (TCO), Return on Investment (ROI), and Cost-Benefit (CB) modeling before procurement.',
    outputs: 'Vendor-backed architecture & financial business case',
  },
  {
    step: '03',
    title: 'Clean Implementation',
    summary:
      'Certified engineers deploy VMware clusters, NetApp E-Series storage, local MS Exchange, Cisco security, and VDI with zero-disruption cutover windows.',
    outputs: 'Production cutover, failover verification & admin training',
  },
  {
    step: '04',
    title: '24/7 QRT & Scientific AMS',
    summary:
      'Continuous network monitoring, monthly analytical SLA reports, and priority Quick Response Team troubleshooting protect uptime year-round.',
    outputs: 'Monthly SLA reports & contractual QRT hotline',
  },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'virtualization',
    number: '01',
    title: 'Server Virtualization',
    icon: 'server',
    category: 'Virtualization & VDI',
    featured: true,
    summary:
      'Move beyond the outdated "one application – one physical server" model using VMware hypervisors to boost hardware utilization from 5–10% up to 95%.',
    challenge:
      'Traditional single-purpose physical servers waste 85% to 95% of CPU and memory while multiplying electricity bills, rack heat, cooling capacity, and hardware renewal costs.',
    architecture:
      'We deploy hypervisor-based VMware vSphere clusters that abstract compute, memory, and storage into isolated, encapsulated virtual machines—running Windows, Linux, Ubuntu, and Unix side-by-side with live migration.',
    vendors: ['VMware', 'RedHat', 'Citrix'],
    outcomes: [
      'Raise physical server utilization from 5–10% up to 95%',
      'Cut data center power consumption, UPS load, and cooling costs by up to 70%',
      'Migrate and provision business applications, databases, and e-commerce workloads in minutes',
    ],
    specs: [
      { label: 'Target Utilization', value: 'Up to 95% host efficiency' },
      { label: 'Guest OS Support', value: 'Windows, Linux, Ubuntu, Unix' },
      { label: 'Availability Design', value: 'N+1 HA & live vMotion failover' },
    ],
  },
  {
    id: 'vdi-zero-client',
    number: '02',
    title: 'Virtual Desktop Infrastructure (VDI)',
    icon: 'monitor',
    category: 'Virtualization & VDI',
    summary:
      'Centralized corporate desktops powered by server-side virtualization and PanoLogic zero-client endpoints for personalized, secure access from any workstation.',
    challenge:
      'Managing hundreds of distributed desktop PCs creates endless patching overhead, hardware failures, data leakage risk, and high office electricity consumption.',
    architecture:
      'We implement VDI environments hosted on centralized data center servers paired with ultra-low-power PanoLogic zero-client devices—giving employees their personalized desktop from any terminal while centralizing security and updates.',
    vendors: ['PanoLogic', 'VMware', 'Microsoft'],
    outcomes: [
      'Eliminate noisy, power-hungry desktop towers with <5W zero-client endpoints',
      'Simplify OS patching, application rollouts, and endpoint security from one console',
      'Enable secure login to personalized desktops across branches and workstations',
    ],
    specs: [
      { label: 'Endpoint Power', value: '< 5W zero-client hardware' },
      { label: 'Moving Parts', value: 'Zero local fans, drives, or OS' },
      { label: 'Administration', value: 'Centralized golden-image updates' },
    ],
  },
  {
    id: 'netapp-storage',
    number: '03',
    title: 'Enterprise Storage (NetApp E-Series)',
    icon: 'hardDrive',
    category: 'Storage & Continuity',
    featured: true,
    summary:
      'High-density NetApp E2700 and E5600 storage arrays with Dynamic Disk Pools (DDP), SANtricity Remote Mirroring, and full-disk encryption.',
    challenge:
      'Traditional RAID arrays suffer from idle hot spares, complex manual reconfiguration during expansion, and severe performance degradation whenever a drive fails.',
    architecture:
      'Green IT Solutions deploys NetApp E-Series SAN/NAS storage featuring ultradense 60-drive 4U enclosures and Dynamic Disk Pools (DDP) to deliver sustained throughput for virtual servers, Oracle, and MS SQL databases.',
    vendors: ['NetApp', 'Veeam', 'VMware'],
    outcomes: [
      'Eliminate manual RAID reconfiguration and idle spare drives with NetApp DDP',
      'Maximize capacity per rack unit with ultradense 60-drive 4U shelf architecture',
      'Protect critical data via SANtricity Remote Mirroring and full-disk encryption',
    ],
    specs: [
      { label: 'Flagship Systems', value: 'NetApp E2700 & E5600 Series' },
      { label: 'Rack Density', value: 'Up to 60 drives in 4U shelf' },
      { label: 'Data Protection', value: 'DDP, Remote Mirroring & FDE' },
    ],
  },
  {
    id: 'microsoft-exchange',
    number: '04',
    title: 'Microsoft Exchange & Email Security',
    icon: 'mail',
    category: 'Email & Messaging',
    summary:
      'Scalable local Microsoft Exchange Server with multi-database segmentation, Active Directory governance, and dedicated anti-ransomware email security.',
    challenge:
      'Per-user recurring foreign-currency email plans escalate rapidly as enterprises grow, while unguarded corporate inboxes remain the primary vector for ransomware and phishing.',
    architecture:
      'We build resilient on-premise and hybrid Microsoft Exchange Server clusters using Database Availability Groups (DAG), multi-database segmentation to avoid single points of failure, and Trend Micro / Symantec security gateways.',
    vendors: ['Microsoft', 'Trend Micro', 'Symantec'],
    outcomes: [
      'Avoid runaway per-seat cloud costs with predictable multi-year local TCO',
      'Eliminate single-point-of-failure risks through multi-database Exchange architecture',
      'Block ransomware, phishing, and malware with Active Directory & gateway email defense',
    ],
    specs: [
      { label: 'Resilience Model', value: 'Multi-database Exchange DAG' },
      { label: 'Access Control', value: 'Active Directory policy governance' },
      { label: 'Threat Defense', value: 'Anti-ransomware, SPF/DKIM/DMARC' },
    ],
  },
  {
    id: 'bcp-disaster-recovery',
    number: '05',
    title: 'Business Continuity Plan (BCP) & DR',
    icon: 'refresh',
    category: 'Storage & Continuity',
    summary:
      'Zero-downtime business continuity and disaster recovery combining Neverfail high-availability failover, VMware HA, and Veeam automated replication.',
    challenge:
      'Power disruptions, hardware failures, ransomware, or regional events can halt banking and corporate operations for days without tested replication and automated failover.',
    architecture:
      'We architect end-to-end Business Continuity Plans uniting Neverfail continuous availability clustering, Veeam agentless VM replication, and offsite Kathmandu Valley DR synchronization for rapid recovery.',
    vendors: ['Neverfail', 'Veeam', 'VMware'],
    outcomes: [
      'Maintain continuous uptime for mission-critical applications with automatic failover',
      'Achieve rapid Recovery Point (RPO) and Recovery Time (RTO) objectives during incidents',
      'Validate backup integrity automatically with audit-ready DR drill documentation',
    ],
    specs: [
      { label: 'Continuity Engine', value: 'Neverfail HA & Veeam Replication' },
      { label: 'Recovery Targets', value: 'RPO < 15 min / RTO < 30 min' },
      { label: 'Compliance', value: 'Scheduled DR drills & verification' },
    ],
  },
  {
    id: 'networking-security',
    number: '06',
    title: 'Enterprise Networking & Cyber Security',
    icon: 'shield',
    category: 'Networking & Security',
    featured: true,
    summary:
      'Dependable Cisco LAN/WAN/VPN backbones fortified with Trend Micro, Symantec, BitDefender endpoint protection, and GlobalScape encrypted file transfer.',
    challenge:
      'Multi-branch organizations face sophisticated ransomware, lateral intrusion, unsecured file transfers, and intermittent WAN bottlenecks that slow down daily work.',
    architecture:
      'Redundant Cisco core switching, routing, and branch VPN tunnels paired with centralized endpoint security suites, Active Directory information-flow controls, and GlobalScape Managed File Transfer.',
    vendors: ['Cisco', 'Trend Micro', 'Symantec', 'BitDefender', 'GlobalScape'],
    outcomes: [
      'Eliminate single points of failure across headquarters and multi-branch VPN links',
      'Defend servers and endpoints with virtualization-aware anti-malware and firewall rules',
      'Enforce encrypted, audited corporate file exchanges via GlobalScape MFT',
    ],
    specs: [
      { label: 'Core Fabric', value: 'Redundant Cisco L2/L3 & VPN' },
      { label: 'Security Suite', value: 'Trend Micro / BitDefender / Symantec' },
      { label: 'File Governance', value: 'GlobalScape encrypted MFT' },
    ],
  },
  {
    id: 'servers-databases',
    number: '07',
    title: 'Enterprise Servers & Database Management',
    icon: 'database',
    category: 'Servers & Databases',
    summary:
      'High-performance enterprise server hardware from Dell, HPE, and IBM paired with structured Oracle, MS SQL, and Linux database administration.',
    challenge:
      'Undersized hardware, unindexed schemas, and storage IOPS bottlenecks degrade core banking, ERP, and institutional applications during peak workloads.',
    architecture:
      'We supply and configure enterprise rack/blade servers tailored to organizational workloads alongside clustered Oracle, Microsoft SQL Server, and Red Hat Linux databases tuned for reliability and low administrative overhead.',
    vendors: ['Microsoft', 'RedHat', 'Dell', 'HPE', 'IBM', 'Oracle'],
    outcomes: [
      'Right-sized server hardware engineered for sustained peak throughput',
      'Lower database latency during end-of-day processing and fiscal-year closing',
      'Automated integrity verification, patching, and point-in-time log recovery',
    ],
    specs: [
      { label: 'Server Hardware', value: 'Dell, HPE & IBM Enterprise Servers' },
      { label: 'Database Engines', value: 'MS SQL Server, Oracle, Linux RDBMS' },
      { label: 'Optimization', value: 'HA clustering & scheduled IOPS tuning' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'it-consultation',
    number: '01',
    title: 'IT Consultation (SWOT, TCO & ROI)',
    icon: 'compass',
    shortDesc:
      'Strategic corporate advisory incorporating SWOT, Total Cost of Ownership (TCO), ROI, and Cost-Benefit (CB) ratio analysis.',
    detail:
      'Before you invest in hardware or software, our senior consultants evaluate business alignment using formal SWOT, TCO, ROI, and Cost-Benefit (CB) frameworks—designing an eco-friendly IT roadmap with clear financial payback.',
    deliverables: [
      'Business-aligned SWOT, TCO, ROI & Cost-Benefit (CB) ratio evaluation',
      'Virtualization, NetApp storage, and local Exchange sizing blueprints',
      'Phased zero-disruption enterprise migration roadmap',
    ],
    responseCommitment: 'Formal advisory report within 10 business days',
  },
  {
    id: 'report-generation',
    number: '02',
    title: 'Baseline Survey & Report Generation',
    icon: 'fileBar',
    shortDesc:
      'Initial baseline infrastructure surveys paired with logical, scientific uptime, capacity, and audit documentation.',
    detail:
      'We begin engagements with comprehensive baseline surveys and continue with structured monthly and quarterly reports detailing server utilization, uptime SLAs, power savings, backup verification, and compliance posture.',
    deliverables: [
      'Initial infrastructure baseline survey & risk register',
      'Monthly SLA uptime, incident triage & power-efficiency reports',
      'Capacity planning forecasts for compute, RAM, and NetApp storage',
    ],
    responseCommitment: 'Baseline audit + monthly/quarterly executive reviews',
  },
  {
    id: 'network-monitoring',
    number: '03',
    title: 'Network Monitoring',
    icon: 'activity',
    shortDesc:
      'Proactive uptime/downtime tracking and visible diagnostic troubleshooting across LAN, WAN, and VPN links.',
    detail:
      'Eliminate blind spots across core switches, branch VPN tunnels, and mission-critical servers. Our diagnostic monitoring tracks packet loss, latency, and security faults continuously so bottlenecks are resolved before outages occur.',
    deliverables: [
      '24/7 LAN/WAN/VPN uptime tracking & threshold alerting',
      'Real-time bandwidth diagnostics & security fault detection',
      'Proactive root-cause escalation to our Kathmandu engineering desk',
    ],
    responseCommitment: 'Continuous telemetry polling & automated escalation',
  },
  {
    id: 'ams',
    number: '04',
    title: 'Annual Maintenance Services (AMS)',
    icon: 'wrench',
    shortDesc:
      'Contractual yearly hardware/software upkeep backed by our rapid-dispatch Quick Response Team (QRT).',
    detail:
      'Designed for Nepal’s banks, manufacturing houses, and national institutions, our AMS contracts cover preventive maintenance, firmware & security updates, backup audits, and priority troubleshooting via our Quick Response Team (QRT).',
    deliverables: [
      'Scheduled quarterly preventive hardware, hypervisor & storage audits',
      'Priority Quick Response Team (QRT) remote & on-site dispatch',
      'Firmware governance, security patching & backup restore verification',
    ],
    responseCommitment: 'Contractual SLA with 24/7 QRT hotline (+977-9851034042)',
  },
  {
    id: 'corporate-training',
    number: '05',
    title: 'Corporate Training',
    icon: 'graduation',
    shortDesc:
      'Specialized technical programs for IT administrators alongside practical digital & security workshops for non-IT staff.',
    detail:
      'Infrastructure yields maximum ROI when your people master it. We run customized Kathmandu workshops covering VMware, Microsoft Exchange, and NetApp administration for IT departments, plus cyber hygiene and workflow training for non-IT teams.',
    deliverables: [
      'Technical admin tracks (VMware, Exchange, Cisco, NetApp & security)',
      'Non-technical corporate staff workshops on email safety & productivity',
      'Hands-on lab exercises and tailored operational runbooks',
    ],
    responseCommitment: 'On-site Kathmandu workshops or scheduled cohorts',
  },
  {
    id: 'outsourcing',
    number: '06',
    title: 'Technical & Virtual Outsourcing',
    icon: 'users',
    shortDesc:
      'Certified resident engineers and virtual operational teams deployed to run day-to-day enterprise IT reliably.',
    detail:
      'Expand your technical capacity without long hiring overhead. Green IT deploys vetted system administrators, network specialists, and field technicians backed by our senior advisory bench and structured ITIL workflows.',
    deliverables: [
      'Dedicated resident engineers or shared managed-operations pods',
      'Standardized ticketing, documentation & compliance handover protocols',
      'Direct escalation to senior VMware, NetApp, Cisco & Microsoft architects',
    ],
    responseCommitment: 'Flexible full-time, hybrid, or virtual deployment',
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
      'Direct access to certified Kathmandu support engineers',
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
      'VMware cluster, MS Exchange & NetApp storage health tuning',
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
      'Neverfail/Veeam DR drills & regulatory compliance report packs',
      'Direct vendor escalation across VMware, NetApp, Cisco & Microsoft',
    ],
  },
];

export const PARTNERS: PartnerItem[] = [
  {
    id: 'vmware',
    name: 'VMware',
    category: 'Virtualization & Cloud',
    role: 'Authorized Virtualization Partner',
    focus: 'Enterprise server consolidation, vSphere HA clusters, and private cloud foundations lifting hardware utilization up to 95%.',
  },
  {
    id: 'netapp',
    name: 'NetApp',
    category: 'Storage & Continuity',
    role: 'Flagship Enterprise Storage Partner',
    focus: 'NetApp E-Series (E2700 / E5600) arrays with Dynamic Disk Pools (DDP), 60-drive 4U density, and SANtricity Remote Mirroring.',
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    category: 'Virtualization & Cloud',
    role: 'Enterprise Software & Exchange Partner',
    focus: 'Local Microsoft Exchange Server DAG, Active Directory information governance, Windows Server, and MS SQL Server.',
  },
  {
    id: 'cisco',
    name: 'Cisco',
    category: 'Networking & Systems',
    role: 'Networking & Security Partner',
    focus: 'Core enterprise switching, multi-branch LAN/WAN/VPN routing, wireless architecture, and perimeter security firewalls.',
  },
  {
    id: 'veeam',
    name: 'Veeam',
    category: 'Security & Backup',
    role: 'Backup & Availability Partner',
    focus: 'Agentless VM backup, instant virtual machine recovery, and offsite disaster recovery replication.',
  },
  {
    id: 'neverfail',
    name: 'Neverfail',
    category: 'Storage & Continuity',
    role: 'Business Continuity Partner',
    focus: 'Continuous availability clustering and automated failover ensuring zero downtime for mission-critical enterprise apps.',
  },
  {
    id: 'panologic',
    name: 'PanoLogic',
    category: 'Virtualization & Cloud',
    role: 'Zero-Client VDI Partner',
    focus: 'Ultra-low-power (<5W) desktop virtualization endpoints with zero local moving parts, heat, or endpoint patching.',
  },
  {
    id: 'redhat',
    name: 'RedHat',
    category: 'Networking & Systems',
    role: 'Enterprise Linux Partner',
    focus: 'Mission-critical Red Hat Enterprise Linux server platforms, database hosts, and open enterprise infrastructure.',
  },
  {
    id: 'trendmicro',
    name: 'Trend Micro',
    category: 'Security & Backup',
    role: 'Cyber Security Partner',
    focus: 'Anti-ransomware email gateways, hybrid server protection, and centralized enterprise endpoint threat defense.',
  },
  {
    id: 'symantec',
    name: 'Symantec',
    category: 'Security & Backup',
    role: 'Information Security Partner',
    focus: 'Endpoint protection, data loss prevention, and regulated enterprise information security governance.',
  },
  {
    id: 'bitdefender',
    name: 'BitDefender',
    category: 'Security & Backup',
    role: 'Endpoint Security Partner',
    focus: 'Lightweight virtualization-aware GravityZone endpoint security protecting physical and virtual workloads.',
  },
  {
    id: 'globalscape',
    name: 'GlobalScape',
    category: 'Networking & Systems',
    role: 'Managed File Transfer Partner',
    focus: 'Encrypted, audited enterprise file exchange built for financial, institutional, and regulated corporate workflows.',
  },
];

export const ENTERPRISE_ECOSYSTEM_BRANDS: EnterpriseEcosystemBrand[] = [
  { name: 'Dell Technologies', domain: 'Enterprise Servers & Hardware' },
  { name: 'HPE', domain: 'Rack & Blade Compute' },
  { name: 'IBM Systems', domain: 'Mission-Critical Infrastructure' },
  { name: 'Oracle', domain: 'Enterprise Database Integration' },
  { name: 'Citrix', domain: 'Virtualization & Workspace Delivery' },
];

export const CLIENT_SECTORS: ClientSectorItem[] = [
  {
    id: 'banking-bfsi',
    name: 'Commercial & Development Banks',
    icon: 'landmark',
    organizationsServed: 'Core Banking & Head-Office Data Centers',
    flagshipStack: 'VMware HA · NetApp E-Series · Neverfail BCP · 24/7 QRT',
    impactSummary:
      'High-availability virtualization, multi-database storage, and audit-ready disaster recovery built for Nepal’s regulated financial institutions.',
    deliverables: [
      'Server consolidation cutting data center power & UPS load',
      'Active Directory & GlobalScape secure financial data transfer',
    ],
  },
  {
    id: 'energy-hydro',
    name: 'Hydropower & Energy Utilities',
    icon: 'zap',
    organizationsServed: 'Generation Projects & Kathmandu Corporate Offices',
    flagshipStack: 'Cisco VPN · Local MS Exchange · Network Monitoring',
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
    flagshipStack: 'PanoLogic VDI · MS SQL · Enterprise QRT AMS',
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
    flagshipStack: 'Baseline Surveys · RedHat Linux · Veeam Backup',
    impactSummary:
      'Vendor-certified infrastructure deployments compliant with local governance, backed by transparent scientific reporting and staff training.',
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
    flagshipStack: 'VDI Labs · NetApp DDP Storage · BitDefender Security',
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
    flagshipStack: 'MS Exchange DAG · Trend Micro · Technical Outsourcing',
    impactSummary:
      'Predictable multi-year enterprise email TCO, perimeter threat management, and certified resident engineers supporting continuous expansion.',
    deliverables: [
      '300+ mailbox local Exchange migrations with LAN-speed access',
      'Dedicated resident engineers backed by senior QRT leads',
    ],
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'banking-virtualization',
    sector: 'Commercial Banking · Kathmandu',
    client: 'National Commercial Bank Infrastructure',
    headline: 'Consolidated 24 legacy physical servers into a 3-host VMware HA cluster with NetApp storage',
    metric: '-68% Data Center Power Draw',
    metricContext: 'Measured over 12 months post-cutover across primary Kathmandu DC',
    before:
      'Individual banking utilities, reporting tools, and branch services ran on 24 aging physical servers operating at under 10% utilization with high cooling overhead.',
    solution:
      'Green IT Solutions designed an N+1 VMware vSphere cluster backed by NetApp E-Series Dynamic Disk Pools and Veeam automated replication across weekend cutover windows.',
    outcome:
      'Cut rack power consumption by 68%, eliminated unplanned single-host downtime, and reduced new server provisioning from 3 weeks to under 25 minutes.',
    quote:
      'Green IT Solutions consolidated our server room without a single missed banking cycle. Their Quick Response Team keeps our core infrastructure disciplined and audit-ready.',
    author: 'Prakash Shrestha',
    role: 'Head of IT Infrastructure, National Financial Institution',
  },
  {
    id: 'exchange-sovereign-mail',
    sector: 'Corporate Group · Multi-Branch Nepal',
    client: '380-Seat Enterprise Messaging Migration',
    headline: 'Deployed multi-database local Microsoft Exchange Server replacing escalating SaaS bills',
    metric: '54% 3-Year Email TCO Reduction',
    metricContext: 'Across 380 corporate mailboxes with dual-node DAG resilience',
    before:
      'Rapid headcount growth caused annual foreign-currency email licensing bills to surge while branch offices experienced bandwidth delays on large attachments.',
    solution:
      'Configured a redundant local Microsoft Exchange Server cluster with multi-database segmentation, Active Directory governance, Trend Micro email security, and daily Veeam snapshots.',
    outcome:
      'Reduced 3-year messaging expenditure by 54%, delivered LAN-speed mail access across Kathmandu offices, and established full internal control over corporate archives.',
    quote:
      'Moving to a properly architected local Microsoft Exchange environment gave us predictable costs and noticeably faster collaboration across all our departments.',
    author: 'Sunita Karki',
    role: 'Director of Operations, Kathmandu Corporate Group',
  },
  {
    id: 'network-ams-continuity',
    sector: 'Institutional & Multi-Branch · Nepal',
    client: 'Multi-Site Cisco Network & 24/7 AMS Governance',
    headline: 'Unified visible LAN/WAN/VPN monitoring and preventive AMS across 14 branches',
    metric: '99.94% Annual Network Uptime',
    metricContext: 'Audited via monthly scientific SLA performance reports',
    before:
      'Intermittent branch disconnects went undetected until staff reported outages, resulting in lost productivity and reactive troubleshooting.',
    solution:
      'Standardized branch routing on Cisco hardware, deployed visible diagnostic network monitoring, and onboarded the organization onto our Enterprise QRT Annual Maintenance SLA.',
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
    id: 'support-engineer-vmware',
    title: 'Support Engineer (VMware & Microsoft)',
    department: 'Engineering & Support',
    employmentType: 'Full-Time',
    location: 'Kathmandu, Nepal (On-site & Client Sites)',
    experience: '2+ years in enterprise systems',
    summary:
      'Deploy, configure, and troubleshoot VMware vSphere clusters, NetApp E-Series storage, Windows Server, Active Directory, and Microsoft Exchange for banking and corporate clients.',
    requirements: [
      'Hands-on experience with VMware ESXi/vCenter and Windows Server administration',
      'Strong diagnostic approach for Exchange Server, Veeam backup verification, and SAN storage',
      'Clear client communication skills and readiness for Quick Response Team (QRT) rotations',
    ],
  },
  {
    id: 'network-specialist',
    title: 'Network Specialist & Support Engineer',
    department: 'Engineering & Support',
    employmentType: 'Full-Time',
    location: 'Kathmandu, Nepal',
    experience: '2–4 years in enterprise networking',
    summary:
      'Design, secure, and monitor multi-branch Cisco LAN/WAN/VPN networks, VLAN segmentation, and perimeter firewalls with visible diagnostic telemetry.',
    requirements: [
      'Solid command of Cisco routing, switching, firewall policies, and WAN troubleshooting',
      'Experience configuring uptime/SNMP monitoring tools and documenting topologies',
      'CCNA or equivalent enterprise networking certification preferred',
    ],
  },
  {
    id: 'hardware-network-tech',
    title: 'Hardware & Network Technician',
    department: 'Engineering & Support',
    employmentType: 'Full-Time / Part-Time',
    location: 'Kathmandu Valley, Nepal',
    experience: '1+ years field technical support',
    summary:
      'Execute rack installations, Dell/HPE server setup, PanoLogic VDI rollouts, preventive AMS checks, and on-site endpoint troubleshooting across client offices.',
    requirements: [
      'Practical proficiency in enterprise server hardware, UPS systems, and structured LAN cabling',
      'Reliable field support attitude with structured preventive maintenance reporting',
      'Two-wheeler license for rapid Kathmandu Valley QRT site visits is a plus',
    ],
  },
  {
    id: 'business-development-sales',
    title: 'Business Development Manager / Technical Sales Engineer',
    department: 'Growth & Advisory',
    employmentType: 'Full-Time',
    location: 'Kathmandu, Nepal',
    experience: '2–5 years B2B ICT sales & enterprise advisory',
    summary:
      'Build lasting executive relationships across Nepal’s banking, hydropower, manufacturing, and public sectors—presenting TCO/ROI value for virtualization, NetApp storage, and AMS.',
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
      'Support baseline client assessments, TCO/CB financial models, solution briefs, corporate training manuals, and scientific client documentation alongside senior engineers.',
    requirements: [
      'Analytical mindset with crisp, accurate English technical and business writing',
      'Familiarity with enterprise IT concepts (virtualization, storage, email security, networking)',
      'Experience producing proposals, training guides, or operational documentation',
    ],
  },
];
