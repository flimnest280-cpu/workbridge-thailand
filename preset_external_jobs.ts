export interface ApprovedFeed {
  id: string;
  name: string;
  url: string;
  type: 'rss' | 'api';
  status: 'active' | 'pending';
  lastSynced?: string;
  jobCount: number;
}

export interface ExternalJob {
  id: string;
  title: string;
  company: string;
  salary: string;
  location: string;
  sourceName: string;
  sourceUrl: string;
  description: string;
  category: string;
  languageRequired: string;
  dateAdded: string;
}

export const PRESET_FEEDS: ApprovedFeed[] = [
  {
    id: 'feed-mol-thailand',
    name: 'MOL Thailand Migrant Livelihoods API',
    url: 'https://api.mol.go.th/v1/jobs/migrants-integrated.json',
    type: 'api',
    status: 'active',
    jobCount: 5
  },
  {
    id: 'feed-indeed-border',
    name: 'Indeed TH Cross-Border Partner Feed',
    url: 'https://th.indeed.com/rss/cross-border-partner-v2.xml',
    type: 'rss',
    status: 'active',
    jobCount: 4
  },
  {
    id: 'feed-jobsdb-seaboard',
    name: 'JobsDB Eastern Seaboard Industrial Feed',
    url: 'https://th.jobsdb.com/api/v2/feeds/eastern-seaboard.xml',
    type: 'rss',
    status: 'active',
    jobCount: 4
  },
  {
    id: 'feed-unhcr-migrant',
    name: 'UNHCR Migrant Livelihood Support Feed',
    url: 'https://unhcr.org/th/livelihoods/migrant-jobs-rss.xml',
    type: 'rss',
    status: 'active',
    jobCount: 3
  }
];

export const PRESET_JOBS: Record<string, ExternalJob[]> = {
  'feed-mol-thailand': [
    {
      id: 'ext-mol-1',
      title: 'Construction Mason & Helper (Border Visa Welcome)',
      company: 'Thai Rung Construction Co., Ltd.',
      salary: '฿14,500 - ฿17,000',
      location: 'Bangkok (Min Buri)',
      sourceName: 'MOL Thailand Migrant Livelihoods API',
      sourceUrl: 'https://www.mol.go.th/en/migrant-services-jobs/ext-mol-1',
      description: 'Responsible for bricklaying, mixing mortar, and assisting senior carpenters. Full support provided for Lao/Burmese border pass or LA working visa processing.',
      category: 'Construction',
      languageRequired: 'Basic Thai, Myanmar welcome',
      dateAdded: '2026-06-28'
    },
    {
      id: 'ext-mol-2',
      title: 'Seafood Processing Technician',
      company: 'Samut Seafood Products Public Co.',
      salary: '฿15,000 - ฿18,500',
      location: 'Samut Prakan',
      sourceName: 'MOL Thailand Migrant Livelihoods API',
      sourceUrl: 'https://www.mol.go.th/en/migrant-services-jobs/ext-mol-2',
      description: 'Oversee and operate food washing, scaling, and freezing machinery. Uniforms, clean dormitory, and subsidized meals provided. Burmese language coordinator on-site.',
      category: 'Manufacturing',
      languageRequired: 'Burmese, Cambodian, Basic Thai',
      dateAdded: '2026-06-29'
    },
    {
      id: 'ext-mol-3',
      title: 'Agricultural Crop Picker & Packer',
      company: 'Chanthaburi Fruit Orchards Ltd.',
      salary: '฿13,800 - ฿16,000',
      location: 'Chanthaburi',
      sourceName: 'MOL Thailand Migrant Livelihoods API',
      sourceUrl: 'https://www.mol.go.th/en/migrant-services-jobs/ext-mol-3',
      description: 'Seasonal crop harvesting (durian, mangosteen, rubber tapping). Free accommodation provided on orchard site. Weekly payroll options and border card renewals handled.',
      category: 'Agriculture',
      languageRequired: 'Cambodian or Laotian helpful',
      dateAdded: '2026-06-30'
    },
    {
      id: 'ext-mol-4',
      title: 'Garment Thread Cutter & Sewer',
      company: 'Mae Sot Apparel Factory',
      salary: '฿12,000 - ฿14,500',
      location: 'Mae Sot, Tak',
      sourceName: 'MOL Thailand Migrant Livelihoods API',
      sourceUrl: 'https://www.mol.go.th/en/migrant-services-jobs/ext-mol-4',
      description: 'Stitch clothing articles and cut loose threads according to designs. Clean, safe environment under the Mae Sot Special Economic Zone program. Accommodates daily cross-border workers.',
      category: 'Textile',
      languageRequired: 'Burmese preferred',
      dateAdded: '2026-06-25'
    },
    {
      id: 'ext-mol-5',
      title: 'Warehouse Load Handlers (15 positions)',
      company: 'Inter-Logistics Siam Ltd.',
      salary: '฿15,500 - ฿19,000',
      location: 'Pathum Thani',
      sourceName: 'MOL Thailand Migrant Livelihoods API',
      sourceUrl: 'https://www.mol.go.th/en/migrant-services-jobs/ext-mol-5',
      description: 'Unloading incoming freight shipments, packing containers, sorting boxes using handheld scanners. Overtime bonus paid daily.',
      category: 'Logistics',
      languageRequired: 'Any, training provided with visual manuals',
      dateAdded: '2026-06-27'
    }
  ],
  'feed-indeed-border': [
    {
      id: 'ext-ind-1',
      title: 'English & Burmese Secondary Translator',
      company: 'Borderland Education Network',
      salary: '฿18,000 - ฿24,000',
      location: 'Mae Sot, Tak',
      sourceName: 'Indeed TH Cross-Border Partner Feed',
      sourceUrl: 'https://th.indeed.com/viewjob/ext-ind-1',
      description: 'Translate curriculum and facilitate communication between Thai educators and Burmese migrant children. Hybrid remote/on-site flexible model.',
      category: 'Translation',
      languageRequired: 'Burmese (Fluent), Thai (Intermediate), English (Conversational)',
      dateAdded: '2026-06-29'
    },
    {
      id: 'ext-ind-2',
      title: 'Sourcing Assistant (Laotian Commerce Link)',
      company: 'Mekong Regional Trade Group',
      salary: '฿19,000 - ฿25,500',
      location: 'Nong Khai',
      sourceName: 'Indeed TH Cross-Border Partner Feed',
      sourceUrl: 'https://th.indeed.com/viewjob/ext-ind-2',
      description: 'Liaise with agricultural suppliers in Vientiane and manage cross-border shipping documents. High potential for travel. Phone allowance and travel expense reimbursement.',
      category: 'Supply Chain',
      languageRequired: 'Lao and Thai required',
      dateAdded: '2026-06-30'
    },
    {
      id: 'ext-ind-3',
      title: 'Hotel Front Office Night Host',
      company: 'Rattanakosin Riverside Inn',
      salary: '฿16,000 - ฿20,000',
      location: 'Bangkok',
      sourceName: 'Indeed TH Cross-Border Partner Feed',
      sourceUrl: 'https://th.indeed.com/viewjob/ext-ind-3',
      description: 'Check-in international backpackers, handle evening queries, and keep log of front desk. Work permit extension assistance after 3 months trial.',
      category: 'Hospitality',
      languageRequired: 'English, basic Thai. ASEAN nationals encouraged.',
      dateAdded: '2026-06-26'
    },
    {
      id: 'ext-ind-4',
      title: 'Automotive Component Assembler',
      company: 'Siam Precision Motors',
      salary: '฿17,500 - ฿21,000',
      location: 'Chonburi',
      sourceName: 'Indeed TH Cross-Border Partner Feed',
      sourceUrl: 'https://th.indeed.com/viewjob/ext-ind-4',
      description: 'Manual assembly of starter motors in a modern climate-controlled industrial line. Medical insurance, air-conditioned bus shuttle, and productivity incentives included.',
      category: 'Manufacturing',
      languageRequired: 'Basic Thai',
      dateAdded: '2026-06-27'
    }
  ],
  'feed-jobsdb-seaboard': [
    {
      id: 'ext-jdb-1',
      title: 'Heavy Machine Operator (Press & Injection)',
      company: 'APEX Plastics Thailand',
      salary: '฿16,500 - ฿22,000',
      location: 'Chonburi (Amata City)',
      sourceName: 'JobsDB Eastern Seaboard Industrial Feed',
      sourceUrl: 'https://th.jobsdb.com/job/ext-jdb-1',
      description: 'Operate industrial blow-molding and injection machinery. Ensure strict adherence to safety protocol. 3-shift rotation system. Health card and social security provided.',
      category: 'Manufacturing',
      languageRequired: 'Basic Thai, Myanmar language trainers available',
      dateAdded: '2026-06-28'
    },
    {
      id: 'ext-jdb-2',
      title: 'Logistics Packer & Scanner Coordinator',
      company: 'Kerry Express Hub Sriracha',
      salary: '฿15,000 - ฿18,000',
      location: 'Sriracha, Chonburi',
      sourceName: 'JobsDB Eastern Seaboard Industrial Feed',
      sourceUrl: 'https://th.jobsdb.com/job/ext-jdb-2',
      description: 'Sort and packet-scan incoming regional shipments. Requires stamina for lifting up to 20kg. Double overtime rate for weekend assignments.',
      category: 'Logistics',
      languageRequired: 'Any, simple digital screen interface available in 4 languages',
      dateAdded: '2026-06-29'
    },
    {
      id: 'ext-jdb-3',
      title: 'Industrial Quality Control Inspector',
      company: 'Thai Toyo Electronic Components',
      salary: '฿18,000 - ฿23,000',
      location: 'Rayong',
      sourceName: 'JobsDB Eastern Seaboard Industrial Feed',
      sourceUrl: 'https://th.jobsdb.com/job/ext-jdb-3',
      description: 'Inspect microchips under microscopic visual aids to identify defects. Hand-eye coordination is highly critical. Daily food stipend of 100 Baht.',
      category: 'Electronics',
      languageRequired: 'Basic Thai or basic English',
      dateAdded: '2026-06-25'
    },
    {
      id: 'ext-jdb-4',
      title: 'Welder Assistant (Steel Pipe Prefab)',
      company: 'Marine Engineering Rayong Co.',
      salary: '฿17,000 - ฿20,500',
      location: 'Rayong Port',
      sourceName: 'JobsDB Eastern Seaboard Industrial Feed',
      sourceUrl: 'https://th.jobsdb.com/job/ext-jdb-4',
      description: 'Assist structural welders in prepping and grinding metal joints for offshore pipelines. Hazardous work allowance and premium medical coverage included.',
      category: 'Industrial',
      languageRequired: 'Basic Thai or basic Cambodian',
      dateAdded: '2026-06-24'
    }
  ],
  'feed-unhcr-migrant': [
    {
      id: 'ext-un-1',
      title: 'Community Hygiene Facilitator',
      company: 'Global Health Action Network',
      salary: '฿15,000 - ฿18,000',
      location: 'Ranong',
      sourceName: 'UNHCR Migrant Livelihood Support Feed',
      sourceUrl: 'https://www.unhcr.org/th/livelihoods/ext-un-1',
      description: 'Distribute sanitation materials and deliver health education sessions to refugee and migrant fishing communities. Must have strong social service interest.',
      category: 'NGO / Health',
      languageRequired: 'Burmese required, basic Thai',
      dateAdded: '2026-06-30'
    },
    {
      id: 'ext-un-2',
      title: 'Livelihoods Center Assistant Co-coordinator',
      company: 'UN Association for Vocational Integration',
      salary: '฿20,000 - ฿26,000',
      location: 'Chiang Mai',
      sourceName: 'UNHCR Migrant Livelihood Support Feed',
      sourceUrl: 'https://www.unhcr.org/th/livelihoods/ext-un-2',
      description: 'Coordinate craft production, computer literacy courses, and local marketing workshops. Keep attendance rolls and submit monthly funding statistics.',
      category: 'NGO / Administration',
      languageRequired: 'English and Thai. Burmese or Lao is a big plus.',
      dateAdded: '2026-06-29'
    },
    {
      id: 'ext-un-3',
      title: 'Rubber Agriculture Cooperative Trainer',
      company: 'Eco-Agriculture South Project',
      salary: '฿17,000 - ฿22,000',
      location: 'Ranong',
      sourceName: 'UNHCR Migrant Livelihood Support Feed',
      sourceUrl: 'https://www.unhcr.org/th/livelihoods/ext-un-3',
      description: 'Train local farmer cooperatives on organic fertilization and high-yield tapping techniques. Standard mileage allowance paid for farm visits.',
      category: 'Agriculture',
      languageRequired: 'Burmese, Thai',
      dateAdded: '2026-06-28'
    }
  ]
};
