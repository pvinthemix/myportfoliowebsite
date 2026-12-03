export interface CaseStudyDetail {
  context: string;
  role: string[];
  agenticArchitecture?: string[];
  howBuilt?: string[];
  outcomes: string[];
  link: string;
  linkText: string;
}

export interface CaseStudy {
  title: string;
  displayTitle?: string;
  company: string;
  status?: string;
  dates?: string;
  description: string;
  impact?: string;
  image?: string;
  alt?: string;
  detail?: CaseStudyDetail;
}

export interface Role {
  title: string;
  bullets: string[];
}

export interface Job {
  slug: string;
  company: string;
  short: string;
  domains: string[];
  start: string; // YYYY-MM
  end?: string; // YYYY-MM, leave off for the current job
  dates: string;
  location: string;
  roles: Role[];
  caseStudies: CaseStudy[];
}

const studies: CaseStudy[] = [
  {
    title: 'ShelfTalk',
    displayTitle: 'ShelfTalk \u2014 AI Book-to-Podcast Platform',
    company: 'AI Product Development',
    description:
      'Book cover to podcast \u2014 built on the Gemini API with AI agents, Claude Code, and Codex. A PM who ships.',
    impact: 'Agentic AI pipeline from image to audio',
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
    detail: {
      context:
        'ShelfTalk turns a book cover photo into a full podcast episode with zero manual production. Built end-to-end to develop real fluency with the modern AI toolchain.',
      role: [
        'Multi-model pipeline on Google Cloud: Gemini API for vision, LLM generation, and TTS',
        'Podcast host engine with 5 AI personas, mood injection, and prompt engineering',
        'Monetization via Stripe with Vercel Feature Flags for device-based free tier tracking',
      ],
      agenticArchitecture: [
        'Source Agent \u2014 scores fetched content for relevance, depth, and copyright compliance',
        'Script Agent \u2014 generates and self-refines podcast scripts in an autonomous loop',
        'Audio Agent \u2014 measures duration, detects silent gaps, and corrects output quality',
      ],
      howBuilt: [
        'Built with Claude Code and OpenAI Codex as AI-assisted dev tools',
        'Google Books API and Open Library API for book resolution and source discovery',
        'Shipped on Next.js, Supabase, and Vercel',
      ],
      outcomes: [
        'Idea to deployed, monetization-ready product with autonomous quality control',
        'Hands-on fluency across Google Cloud AI, agentic workflows, and prompt engineering',
      ],
      link: 'https://shelftalk-nu.vercel.app/',
      linkText: 'ShelfTalk Live Product',
    },
  },
  {
    title: 'ShareSecure Replatform',
    displayTitle: 'ShareSecure — Platform Modernization',
    company: 'SaaS Fintech Platform',
    description:
      'Drove the full replatform of ShareSecure, replacing a slow, feature-blocked stack with a modern React frontend, new database, and AWS EventBridge event architecture.',
    impact: '15-second load times to milliseconds — unlocking Landing Pages and Workspaces, key drivers of retention and revenue',
    image: '/images/sharesecure-vdr.png',
    alt: 'ShareSecure VDR Portal Activity Feed',
    detail: {
      context:
        'ShareSecure was running on a legacy stack that had become a bottleneck: 15-second page load times, an unreliable CRM connection, and an architecture that made new feature development impractical. A full replatform was needed to restore product velocity and deliver the modern investor experience the market expected.',
      role: [
        'Defined the replatform scope and prioritization strategy alongside engineering leadership',
        'Partnered with engineering on the migration to a new database, AWS EventBridge event architecture, React frontend, and Material UI component library',
        'Translated architectural improvements into a product roadmap that capitalized on the new foundation immediately',
      ],
      howBuilt: [
        'React frontend with Material UI component library for a consistent, modern design system',
        'AWS EventBridge for event-driven integrations, replacing the brittle CRM connection with a reliable, decoupled event bus',
      ],
      outcomes: [
        'Page load times dropped from 15 seconds to milliseconds',
        'Landing Pages and Workspaces — both previously blocked by the old stack — shipped within weeks of the replatform completing',
        'Modernized platform directly led to signing the largest enterprise contract in company history',
      ],
      link: 'https://altvia.com/vdr-portal/',
      linkText: 'ShareSecure Platform',
    },
  },
  {
    title: 'Landing Pages',
    company: 'SaaS Fintech Platform',
    description:
      'Led development of customized investor portals for investor relations teams, transforming fundraising and reporting workflows with enhanced engagement features.',
    impact: '25% increase in investor engagement',
    image: '/images/landingpage-ss.png',
    detail: {
      context:
        'Led research and market validation with Investor Relations & Fundraising teams to identify gaps in investor onboarding and engagement. Defined and delivered MVP for customized, branded investor portals with embedded fund materials, reporting dashboards, and targeted communications.',
      role: [
        'Led research and market validation with Investor Relations & Fundraising teams',
        'Defined MVP for customized, branded investor portals',
        'Spearheaded go-to-market strategy for rapid adoption',
        'Delivered ongoing enhancements based on customer analytics',
      ],
      outcomes: [
        '25% increase in investor engagement',
        'Reduced LP onboarding time from weeks to days',
        'Expanded market reach with tailored investor experiences',
      ],
      link: 'https://altvia.com/sharesecure-landing-pages-and-workspaces/',
      linkText: 'Landing Pages Blog Post',
    },
  },
  {
    title: 'Workspaces',
    company: 'SaaS Fintech Platform',
    description:
      'Recognized a market gap in private equity and venture capital for structured, secure collaboration spaces to replace fragmented document-sharing workflows.',
    impact: '30% increase in adoption',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    detail: {
      context:
        'Identified market need for structured, secure collaboration spaces to replace fragmented document-sharing workflows. Designed and implemented permission-controlled workspace environment with pre-configured templates for fundraising, due diligence, and portfolio monitoring.',
      role: [
        'Designed permission-controlled workspace environment',
        'Developed pre-configured workspace templates',
        'Aligned product with broader SaaS ecosystem',
        'Drove cross-sell of complementary investor management tools',
      ],
      outcomes: [
        '30% increase in adoption',
        'Improved customer retention through essential collaboration tools',
        'Higher revenue per customer through up-sell strategy',
      ],
      link: 'https://www.prweb.com/releases/altvia-elevates-investor-engagement-and-strengthens-digital-brand-with-innovative-sharesecure-features-landing-pages-and-workspaces-302243994.html',
      linkText: 'Workspaces Blog Post',
    },
  },
  {
    title: 'AI Powered Investor Relations Operations',
    company: 'SaaS Fintech Platform',
    description:
      'Led product development of AI driven workflows for investor relations operations with secure LP communications and document distribution.',
    impact:
      'Automated investor communications with secure, permission based document distribution',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
    detail: {
      context:
        'Led product development of AI driven workflows for investor relations operations, enabling secure distribution of capital calls, K 1s, and investor reports. Focused on automating LP communications while improving permission control, engagement visibility, and operational efficiency across investor communications.',
      role: [
        'Defined the MVP for AI enabled investor communications and secure LP document distribution',
        'Partnered with engineering to implement LLM driven workflow automation using Claude, GPT, and LangChain',
        'Designed automated workflows for capital calls, investor reporting, and fund communications',
        'Developed engagement tracking to measure LP interaction with distributed materials',
      ],
      outcomes: [
        'Reduced manual investor communication and fundraising operations through automated workflows',
        'Enabled secure, permission based distribution of sensitive fund documents across LPs and funds',
        'Introduced engagement visibility into investor communications and document access',
        'Positioned AI driven investor relations operations as a differentiated capability within the platform',
      ],
      link: 'https://altvia.com/ir-operations/',
      linkText: 'IR Operations',
    },
  },
  {
    title: 'Online Courses',
    company: 'LMS platform',
    description:
      'Product Owner for Capillary LMS and the Deployed Medicine app, focused on Online Courses and CMS improvements, partnering with the Defense Health Agency (part of the Department of Defense) as our largest customer.',
    impact: 'Delivered Online Courses and CMS improvements for the Department of Defense',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    detail: {
      context:
        'Product Owner for Capillary LMS and the Deployed Medicine app, delivering online learning for military medical training in partnership with the Defense Health Agency (part of the Department of Defense), our largest customer. Focused primarily on the Online Courses feature and CMS improvements.',
      role: [
        'Product Owner driving the extension of the CMS into a full LMS through the Online Courses feature',
        'Defined course authoring, enrollment, and progress tracking capabilities on top of existing CMS content workflows',
        'Prioritized CMS improvements to support structured learning content and reuse across courses',
        'Coordinated cross-functional collaboration with design and engineering to deliver the LMS experience',
      ],
      outcomes: [
        'Launched Online Courses for the Department of Defense (Defense Health Agency)',
        'Deployed Medicine adopted as a training resource for military medical personnel',
      ],
      link: 'https://deployedmedicine.com/',
      linkText: 'Online Courses Platform Case Study',
    },
  },
  {
    title: 'B2C to B2B Pivot & 3PL Solution',
    company: 'Series B Startup',
    description:
      'Partnered with the founder to pivot from B2C to B2B, leading cross-functional collaboration with product and engineering to launch a 3PL/Inventory Management solution integrated with Shopify.',
    impact: 'Successful market transition and increased B2B adoption',
    image:
      'https://images.unsplash.com/photo-1586880244406-556ebe35f282?auto=format&fit=crop&w=800&q=80',
    detail: {
      context:
        'Successfully led the strategic pivot from B2C to B2B model, developing and launching an integrated 3PL solution.',
      role: [
        'Developed integrated 3PL solution architecture',
        'Led cross-functional team collaboration',
        'Implemented Shopify integration strategy',
      ],
      outcomes: [
        'Successful market transition to B2B',
        'Expanded market reach by 30%',
      ],
      link: 'https://sg.finance.yahoo.com/news/shyp-seamless-outsourced-fulfillment-shopify-130000140.html',
      linkText: 'B2B Pivot Success Story',
    },
  },
  {
    title: 'Mobile Age Verification Compliance',
    company: 'Mobile Platform Compliance',
    description:
      'Led cross platform age verification workflows across iOS and Android to enforce app store regulatory requirements with minimal user disruption.',
    impact: 'Enabled compliant mobile age gating with low-friction user experience',
    image:
      'https://images.unsplash.com/vector-1761385079498-69fa4adce7dc?q=80&w=1744&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'Smartphone fingerprint security image',
    detail: {
      context:
        'Led product development for mobile age verification across iOS and Android to meet new app store regulatory requirements. Designed a cross platform compliance framework using Apple and Google age signal APIs to enforce regulatory rules while minimizing disruption to existing users.',
      role: [
        'Defined product requirements and business rules for age verification workflows across iOS and Android',
        'Partnered with engineering to integrate Apple Declared Age Range APIs and Google Age Signals',
        'Designed approval, rejection, and parental consent flows based on regulatory requirements',
        'Structured a scalable framework to support jurisdiction specific compliance rules in the future',
      ],
      outcomes: [
        'Enabled platform compliance with emerging mobile age verification requirements',
        'Reduced legal and platform risk through automated regulatory gating in the mobile apps',
        'Established a reusable compliance framework for future regional regulations',
      ],
      link: '',
      linkText: '',
    },
  },
  {
    title: 'RE2000 Hardware Platform Launch',
    company: 'Biometric Workforce Platform',
    description:
      'Led product development for the RE2000 biometric time clock across hardware, firmware, and SaaS integrations to modernize workforce clock in workflows.',
    impact:
      'Delivered next-generation biometric hardware integrated with the uAttend platform',
    image:
      'https://images.unsplash.com/vector-1761645174671-7f6468282430?q=80&w=1800&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'Modern access control hardware terminal',
    detail: {
      context:
        'Led product development for the RE2000 biometric workforce time clock, a next generation hardware device designed to improve reliability, authentication accuracy, and workforce clock in workflows. The initiative required coordination across hardware manufacturing, firmware, and SaaS platform integrations.',
      role: [
        'Defined product requirements and feature scope for the RE2000 hardware release',
        'Partnered with offshore manufacturing and engineering teams on device capabilities, firmware requirements, and platform compatibility',
        'Coordinated cross functional delivery across hardware vendors, firmware teams, and the cloud platform',
      ],
      outcomes: [
        'Delivered a workforce time clock integrated with the uAttend platform',
        'Expanded the product platform with a modern hardware offering',
      ],
      link: '',
      linkText: '',
    },
  },
];

function study(title: string, extra: Partial<CaseStudy> = {}): CaseStudy {
  const found = studies.find((s) => s.title === title);
  if (!found) throw new Error(`Unknown case study: ${title}`);
  return { ...found, ...extra };
}

// Work history, newest first. Mirrors the resume.
export const jobs: Job[] = [
  {
    slug: 'workwell',
    domains: ['Workforce management', 'Payroll'],
    company: 'Workwell Technologies',
    short: 'Workwell',
    start: '2025-09',
    dates: 'Sep 2025 to present',
    location: 'San Anselmo, CA (remote)',
    roles: [
      {
        title: 'Product Manager',
        bullets: [
          "Leading development of uAttend's AI offering: AI agents that resolve missed punches over text and flag timecard errors before payroll export, saving businesses hours of manual timecard cleanup every pay period.",
          'Launched the QuickBooks payroll integration, defining API requirements, authentication, data mapping, and sync workflows, reducing customer churn to QuickBooks by 40%.',
          'Defined API requirements for mobile age verification across Android and iOS, delivering compliant implementations across six products.',
        ],
      },
    ],
    caseStudies: [
      {
        title: 'uAttend AI Agents',
        company: 'AI Workforce Automation',
        status: 'currently in development',
        description:
          'AI agents that resolve missed punches over text and flag timecard errors before payroll export.',
        impact: 'Built to save businesses hours of manual timecard cleanup every pay period',
        image: '/images/uattend-ai-agents.svg',
        alt: 'A text conversation fixing a missed punch on a timecard',
      },
      study('Mobile Age Verification Compliance'),
      study('RE2000 Hardware Platform Launch'),
    ],
  },
  {
    slug: 'altvia',
    domains: ['Private markets', 'Investor relations'],
    company: 'Altvia',
    short: 'Altvia',
    start: '2021-03',
    end: '2025-05',
    dates: 'Mar 2021 to May 2025',
    location: 'Denver, CO',
    roles: [
      {
        title: 'Product Manager',
        bullets: [
          "Defined product strategy for ShareSecure, Altvia's enterprise VDR for investor relations teams, delivering workspace architecture, permissions, and secure document workflows for the company's largest enterprise customer.",
          'Drove a full stack replatform that reduced technical debt, improved developer velocity, and shortened release cycles by 67%.',
          'Architected an AI powered document intelligence workflow using OCR to automate investor document discovery and distribution.',
        ],
      },
    ],
    caseStudies: [
      study('ShareSecure Replatform'),
      study('Landing Pages'),
      study('Workspaces'),
      study('AI Powered Investor Relations Operations'),
    ],
  },
  {
    slug: 'allogy',
    domains: ['Enterprise learning', 'Healthcare'],
    company: 'Allogy',
    short: 'Allogy',
    start: '2019-03',
    end: '2021-03',
    dates: 'Mar 2019 to Mar 2021',
    location: 'Denver, CO (remote)',
    roles: [
      {
        title: 'Product Owner',
        bullets: [
          'Led the product development lifecycle for Capillary LMS and the Deployed Medicine app, partnering with the Defense Health Agency (part of the Department of Defense) as our largest customer.',
          'Partnered with major healthcare systems, including Jackson Memorial and New York Presbyterian, to gather mobile app feedback and identify platform improvements.',
        ],
      },
      {
        title: 'Software Engineer',
        bullets: [
          'Engineered the Deployed Medicine iOS app serving 100,000+ users, fixing accessibility bugs and shipping new features.',
        ],
      },
    ],
    caseStudies: [study('Online Courses')],
  },
  {
    slug: 'shyp',
    domains: ['Logistics'],
    company: 'Shyp',
    short: 'Shyp',
    start: '2014-12',
    end: '2018-04',
    dates: 'Dec 2014 to Apr 2018',
    location: 'San Francisco, CA and Miami, FL',
    roles: [
      {
        title: 'General Manager',
        bullets: [
          "Launched a Shopify integrated B2B inventory platform that supported the company's enterprise logistics strategy.",
          'Owned P&L and scaled logistics operations, leading a B2B product launch that helped secure a $50M Series B.',
        ],
      },
      {
        title: 'Field Operations Manager',
        bullets: [
          'Ran the go to market rollout of an on site shipping kiosk at eBay headquarters, coordinating operations and driving customer adoption.',
        ],
      },
    ],
    caseStudies: [study('B2C to B2B Pivot & 3PL Solution')],
  },
];

// Personal projects, newest first.
export const projects: CaseStudy[] = [
  {
    title: 'PlacementScout.ai',
    displayTitle: 'PlacementScout.ai — AI Location Intelligence Platform',
    company: 'AI Product Development',
    dates: 'May 2026 to present',
    description:
      'Built and monetized an AI powered SaaS platform that uses public data and AI driven scoring to recommend high potential business locations.',
  },
  study('ShelfTalk', { dates: 'Mar 2026 to present' }),
];

export const stats = [
  { value: 12, suffix: '', label: 'years in tech, from operations to engineering to product' },
  { value: 200, suffix: '%+', label: 'ARR growth I helped drive at Altvia' },
  { value: 67, suffix: '%', label: 'shorter release cycles after the ShareSecure replatform' },
  { value: 40, suffix: '%', label: 'less customer churn to QuickBooks at Workwell' },
  { value: 100, suffix: 'k+', label: 'users on the Deployed Medicine iOS app' },
];

export const skills = [
  {
    name: 'Product',
    items: [
      'Product Strategy', 'Product Discovery', 'Product Roadmapping', 'Platform Strategy',
      'Feature Prioritization', 'Technical Requirements', 'User Research',
      'Data Driven Decision Making', 'Go to Market Strategy', 'Release Management',
      'Cross Functional Leadership', 'Agile/Scrum',
    ],
  },
  {
    name: 'AI',
    items: [
      'AI Product Strategy', 'AI Agent Workflows', 'AI Assisted Development', 'LLMs',
      'Model Context Protocol (MCP)', 'Prompt Engineering', 'Retrieval Augmented Generation (RAG)',
    ],
  },
  {
    name: 'Technical',
    items: [
      'API Architecture', 'REST APIs', 'JavaScript', 'React', 'Front End Engineering',
      'Mobile Development', 'SQL', 'AWS', 'S3', 'Cloud Infrastructure', 'Salesforce', 'Wireframing',
    ],
  },
  {
    name: 'Tools',
    items: [
      'Claude', 'Claude Code', 'ChatGPT', 'Codex', 'Gemini', 'Copilot', 'Bolt.new', 'Rovo',
      'Jira', 'Confluence', 'Aha', 'Asana', 'ClickUp', 'Figma', 'Supabase', 'Databricks',
      'Datadog', 'AWS QuickSight', 'Looker', 'Google Analytics', 'UserPilot', 'Zendesk', 'VS Code',
    ],
  },
];

export const education = [
  {
    school: 'Turing School of Software & Design',
    program: 'Software Engineering in Front End Technologies',
    where: 'Denver, CO',
    when: 'Aug 2018',
  },
  {
    school: 'University of Central Florida',
    program: "Bachelor's in Economics",
    where: 'Orlando, FL',
    when: 'Jun 2011',
  },
];

export const certifications = [
  { name: 'Google AI Essentials', issuer: 'Google' },
  { name: 'AI for Product Managers', issuer: 'Pendo.io' },
  { name: 'Product Management Cert, Level I: Strategic Planning', issuer: 'Pragmatic Institute' },
  { name: 'Product Management Cert, Level II: Product Launch', issuer: 'Pragmatic Institute' },
  { name: 'Agile Planning for Software Products', issuer: 'Coursera, University of Alberta' },
  { name: 'Reviews and Metrics of Software Improvements', issuer: 'Coursera, University of Alberta' },
  { name: 'Certified Scrum Product Owner (CSPO)', issuer: 'Scrum Alliance' },
];
