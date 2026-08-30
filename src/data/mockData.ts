import { 
  Prospect, 
  FollowUpItem, 
  ActionRecommendation, 
  Conversation, 
  SalesRep, 
  NotificationItem, 
  SalesInsight, 
  ActivityItem, 
  GeneratedMessage 
} from '../types';

export const CURRENT_SALES_REP: SalesRep = {
  id: 'rep_1',
  name: 'Alex Rivera',
  email: 'alex.rivera@followup.ai',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  role: 'Senior Account Executive',
  activeDealsCount: 28,
  pipelineValue: 1240000,
  followUpRate: 87,
};

export const SALES_REPS: SalesRep[] = [
  CURRENT_SALES_REP,
  {
    id: 'rep_2',
    name: 'Jordan Lee',
    email: 'jordan.lee@followup.ai',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'Enterprise Account Executive',
    activeDealsCount: 22,
    pipelineValue: 980000,
    followUpRate: 91,
  },
  {
    id: 'rep_3',
    name: 'Maria Santos',
    email: 'maria.santos@followup.ai',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    role: 'Strategic Accounts Director',
    activeDealsCount: 19,
    pipelineValue: 1650000,
    followUpRate: 94,
  },
  {
    id: 'rep_4',
    name: 'Devon Carter',
    email: 'devon.carter@followup.ai',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    role: 'Account Executive',
    activeDealsCount: 25,
    pipelineValue: 790000,
    followUpRate: 79,
  },
];

export const INITIAL_PROSPECTS: Prospect[] = [
  {
    id: 'prospect_sarah_acme',
    name: 'Sarah Johnson',
    company: 'Acme Corp',
    position: 'VP of Sales Operations',
    email: 'sarah.j@acmecorp.com',
    phone: '+1 (555) 234-8901',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    dealValue: 45000,
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    stage: 'Evaluation',
    leadScore: 94,
    intentScore: 92,
    engagementLevel: 'Strong',
    riskOfColdness: 88,
    riskLevel: 'Critical',
    lastContactDate: '2026-08-25', // 5 days ago
    daysInactive: 5,
    aiSummary: 'Sarah is highly interested in automating follow-up workflows and solving reporting latency across their 45-person sales force. In our last call, Alex promised a tailored enterprise proposal by Friday. Since Friday passed without sending it, the deal is now in critical jeopardy.',
    keyRequirements: [
      'Automated reporting & CRM pipeline sync',
      'Data integration with Salesforce and Snowflake',
      'Real-time executive performance dashboards',
      'Implementation completion within 30 days'
    ],
    painPoints: [
      'Sales reps lose 14+ hours per week on manual CRM entry',
      'Zero executive visibility into cold leads until deals are lost',
      'Delayed follow-up response times causing 22% deal drop-off'
    ],
    objections: [
      'Transparent licensing tiers for seasonal contract reps',
      'Security review required for customer data access'
    ],
    commitments: [
      {
        id: 'com_1',
        madeBy: 'sales_rep',
        speakerName: 'Alex Rivera',
        description: 'Sales rep promised to send customized proposal and pricing breakdown by Friday.',
        dueDate: '2026-08-28',
        isOverdue: true,
        isFulfilled: false,
      },
      {
        id: 'com_2',
        madeBy: 'prospect',
        speakerName: 'Sarah Johnson',
        description: 'Prospect agreed to review proposal with CFO and VP Revenue on Monday.',
        dueDate: '2026-08-31',
        isOverdue: false,
        isFulfilled: false,
      }
    ],
    tags: ['Hot Opportunity', 'Missed Commitment', 'Enterprise Tier', 'Decision Maker']
  },
  {
    id: 'prospect_marcus_technova',
    name: 'Marcus Vance',
    company: 'TechNova',
    position: 'Chief Technology Officer',
    email: 'm.vance@technova.io',
    phone: '+1 (555) 345-6789',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    dealValue: 75000,
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    stage: 'Evaluation',
    leadScore: 91,
    intentScore: 89,
    engagementLevel: 'Strong',
    riskOfColdness: 72,
    riskLevel: 'High',
    lastContactDate: '2026-08-27',
    daysInactive: 3,
    aiSummary: 'Marcus requested an architectural walkthrough regarding webhook latency and SSO governance. He mentioned budget is already approved for Q3 if security requirements are met.',
    keyRequirements: [
      'SOC2 Type II compliance report',
      'REST API webhooks with <200ms latency',
      'Okta SSO SAML 2.0 provisioning'
    ],
    painPoints: [
      'Current vendor lacks enterprise security compliance',
      'API rate limits bottlenecking automated lead ingestion'
    ],
    objections: [
      'Need proof of SOC2 compliance before IT sign-off'
    ],
    commitments: [
      {
        id: 'com_3',
        madeBy: 'sales_rep',
        speakerName: 'Alex Rivera',
        description: 'Send SOC2 compliance pack and schedule 30-minute security deep dive.',
        dueDate: '2026-08-30',
        isOverdue: false,
        isFulfilled: false,
      }
    ],
    tags: ['Budget Approved', 'Technical Buyer', 'Q3 Target']
  },
  {
    id: 'prospect_elena_cloudscale',
    name: 'Elena Rostova',
    company: 'CloudScale Systems',
    position: 'VP of Global Sales',
    email: 'elena.rostova@cloudscalesys.com',
    phone: '+1 (555) 456-7890',
    avatarUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80',
    dealValue: 120000,
    ownerId: 'rep_3',
    ownerName: 'Maria Santos',
    stage: 'Proposal',
    leadScore: 96,
    intentScore: 95,
    engagementLevel: 'Strong',
    riskOfColdness: 25,
    riskLevel: 'Low',
    lastContactDate: '2026-08-29',
    daysInactive: 1,
    aiSummary: 'Elena loved the automated follow-up trigger engine. Currently calculating ROI for rolling out to 120 reps. Requested executive quote with multi-year discount.',
    keyRequirements: [
      '120 enterprise user seats',
      'Dedicated Customer Success Manager',
      'Bi-weekly custom model fine-tuning'
    ],
    painPoints: [
      'Reps missing 35% of post-demo follow-ups',
      'No unified playbook across US and EMEA sales teams'
    ],
    objections: [
      'Multi-year commitment requires 15% enterprise volume discount'
    ],
    commitments: [
      {
        id: 'com_4',
        madeBy: 'sales_rep',
        speakerName: 'Maria Santos',
        description: 'Deliver updated 3-year enterprise quote with tier volume discounts.',
        dueDate: '2026-08-30',
        isOverdue: false,
        isFulfilled: false,
      }
    ],
    tags: ['Mega Deal', 'Champion Buyer', 'Executive Sponsor']
  },
  {
    id: 'prospect_david_fintrust',
    name: 'David Miller',
    company: 'FinTrust Capital',
    position: 'Head of Digital Strategy',
    email: 'dmiller@fintrustcap.com',
    phone: '+1 (555) 567-8901',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    dealValue: 95000,
    ownerId: 'rep_2',
    ownerName: 'Jordan Lee',
    stage: 'Negotiation',
    leadScore: 84,
    intentScore: 81,
    engagementLevel: 'Moderate',
    riskOfColdness: 78,
    riskLevel: 'High',
    lastContactDate: '2026-08-24',
    daysInactive: 6,
    aiSummary: 'FinTrust is comparing FollowUpAI with an internal build. David expressed concern about banking compliance and data residency in AWS US-East.',
    keyRequirements: ['Data encryption in transit & at rest', 'HIPAA/FINRA compliance', 'Dedicated tenant option'],
    painPoints: ['Strict compliance audit requirements', 'Advisors failing to record follow-up promises in CRM'],
    objections: ['Internal engineering team considering building custom AI wrapper'],
    commitments: [
      {
        id: 'com_5',
        madeBy: 'sales_rep',
        speakerName: 'Jordan Lee',
        description: 'Provide Build vs Buy ROI financial model and FinServ whitepaper.',
        dueDate: '2026-08-27',
        isOverdue: true,
        isFulfilled: false,
      }
    ],
    tags: ['FinServ', 'Security Sensitive', 'Overdue Follow-up']
  },
  {
    id: 'prospect_samantha_biohealth',
    name: 'Samantha Reed',
    company: 'BioHealth Solutions',
    position: 'Chief Commercial Officer',
    email: 'sreed@biohealthsolutions.org',
    phone: '+1 (555) 678-9012',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    dealValue: 60000,
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    stage: 'Evaluation',
    leadScore: 88,
    intentScore: 85,
    engagementLevel: 'Strong',
    riskOfColdness: 40,
    riskLevel: 'Medium',
    lastContactDate: '2026-08-28',
    daysInactive: 2,
    aiSummary: 'Samantha confirmed budget is greenlit. Needs an approval deck tailored for their medical device sales division.',
    keyRequirements: ['Mobile app speech-to-text follow-up generation', 'Offline sync for field reps'],
    painPoints: ['Field reps forget call details while traveling between hospital visits'],
    objections: ['Ease of mobile adoption for non-technical field reps'],
    commitments: [
      {
        id: 'com_6',
        madeBy: 'sales_rep',
        speakerName: 'Alex Rivera',
        description: 'Schedule mobile speech-to-text live demo with field sales leadership.',
        dueDate: '2026-08-31',
        isOverdue: false,
        isFulfilled: false,
      }
    ],
    tags: ['MedTech', 'High Value', 'Demo Follow-up']
  },
  {
    id: 'prospect_michael_retailpulse',
    name: 'Michael Chang',
    company: 'RetailPulse',
    position: 'Director of Merchant Growth',
    email: 'mchang@retailpulse.com',
    phone: '+1 (555) 789-0123',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    dealValue: 35000,
    ownerId: 'rep_4',
    ownerName: 'Devon Carter',
    stage: 'Discovery',
    leadScore: 72,
    intentScore: 68,
    engagementLevel: 'Moderate',
    riskOfColdness: 65,
    riskLevel: 'Medium',
    lastContactDate: '2026-08-26',
    daysInactive: 4,
    aiSummary: 'Prospect wants customer case studies from retail/e-commerce brands showing measurable lead conversion lifts.',
    keyRequirements: ['Shopify Plus and HubSpot integration', 'Quick 14-day setup'],
    painPoints: ['High merchant inbound volume with slow 48h lead response times'],
    objections: ['Want to see ROI proof from similar e-commerce SaaS platforms'],
    commitments: [
      {
        id: 'com_7',
        madeBy: 'sales_rep',
        speakerName: 'Devon Carter',
        description: 'Send Retail eCommerce Case Study & benchmark metrics.',
        dueDate: '2026-08-29',
        isOverdue: true,
        isFulfilled: false,
      }
    ],
    tags: ['E-Commerce', 'Case Study Request']
  },
  {
    id: 'prospect_rachel_omni',
    name: 'Rachel Adams',
    company: 'OmniLogistics',
    position: 'Chief Operating Officer',
    email: 'radams@omnilogistics.net',
    phone: '+1 (555) 890-1234',
    avatarUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80',
    dealValue: 82000,
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    stage: 'Proposal',
    leadScore: 89,
    intentScore: 87,
    engagementLevel: 'Strong',
    riskOfColdness: 45,
    riskLevel: 'Medium',
    lastContactDate: '2026-08-29',
    daysInactive: 1,
    aiSummary: 'Proposal submitted. Legal counsel is reviewing standard Master Services Agreement (MSA). Sent question regarding data retention policy.',
    keyRequirements: ['Custom SLA 99.95%', 'Automatic SLA penalty credits', 'Data purge on contract termination'],
    painPoints: ['Supply chain sales cycles dragging out over 90 days due to delayed contract follow-ups'],
    objections: ['Standard indemnification clause in contract'],
    commitments: [
      {
        id: 'com_8',
        madeBy: 'sales_rep',
        speakerName: 'Alex Rivera',
        description: 'Answer legal question on data retention and redline clause 4.2.',
        dueDate: '2026-08-30',
        isOverdue: false,
        isFulfilled: false,
      }
    ],
    tags: ['Legal Review', 'Late Stage', 'High Value']
  },
  {
    id: 'prospect_kevin_datasphere',
    name: 'Kevin Peterson',
    company: 'DataSphere AI',
    position: 'VP of Platform Engineering',
    email: 'kpeterson@datasphere.ai',
    phone: '+1 (555) 901-2345',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    dealValue: 50000,
    ownerId: 'rep_2',
    ownerName: 'Jordan Lee',
    stage: 'Evaluation',
    leadScore: 86,
    intentScore: 84,
    engagementLevel: 'Strong',
    riskOfColdness: 30,
    riskLevel: 'Low',
    lastContactDate: '2026-08-29',
    daysInactive: 1,
    aiSummary: 'Kevin tested sandbox API and gave positive feedback. Wants to review pricing for 500,000 monthly API event calls.',
    keyRequirements: ['High throughput rate limit', 'Developer sandbox keys', 'Python & Go SDKs'],
    painPoints: ['Manual pipeline updates causing discrepancy between GitHub issues and CRM'],
    objections: ['Overages pricing predictability'],
    commitments: [
      {
        id: 'com_9',
        madeBy: 'sales_rep',
        speakerName: 'Jordan Lee',
        description: 'Provide developer API documentation and custom tiered usage model.',
        dueDate: '2026-08-31',
        isOverdue: false,
        isFulfilled: false,
      }
    ],
    tags: ['Developer Focus', 'High Intent', 'Sandbox Active']
  },
  {
    id: 'prospect_laura_apex',
    name: 'Laura Bennett',
    company: 'Apex Global Holdings',
    position: 'Chief Revenue Officer',
    email: 'laura.b@apexholdings.com',
    phone: '+1 (555) 012-3456',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    dealValue: 140000,
    ownerId: 'rep_3',
    ownerName: 'Maria Santos',
    stage: 'Contracting',
    leadScore: 98,
    intentScore: 97,
    engagementLevel: 'Strong',
    riskOfColdness: 15,
    riskLevel: 'Low',
    lastContactDate: '2026-08-29',
    daysInactive: 1,
    aiSummary: 'Executive sign-off obtained from board. Final procurement verification in progress. Target go-live October 1st.',
    keyRequirements: ['Enterprise SSO', 'Custom executive reporting rollup', 'Dedicated success architect'],
    painPoints: ['Board criticizing lack of predictive sales follow-up metrics'],
    objections: ['None pending — contract in signature queue'],
    commitments: [
      {
        id: 'com_10',
        madeBy: 'sales_rep',
        speakerName: 'Maria Santos',
        description: 'Send DocuSign contract and schedule onboarding kick-off call.',
        dueDate: '2026-08-30',
        isOverdue: false,
        isFulfilled: false,
      }
    ],
    tags: ['Enterprise Deal', 'Final Stage', 'High Urgency']
  },
  {
    id: 'prospect_brian_mobility',
    name: 'Brian Hayes',
    company: 'NextGen Mobility',
    position: 'Head of Fleet Sales',
    email: 'bhayes@nextgenmobility.co',
    phone: '+1 (555) 123-4567',
    avatarUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80',
    dealValue: 28000,
    ownerId: 'rep_4',
    ownerName: 'Devon Carter',
    stage: 'Discovery',
    leadScore: 61,
    intentScore: 58,
    engagementLevel: 'Low',
    riskOfColdness: 82,
    riskLevel: 'High',
    lastContactDate: '2026-08-22',
    daysInactive: 8,
    aiSummary: 'Prospect has not replied to last 2 emails. Last expressed interest in Q4 budget cycle. High risk of lead going completely cold.',
    keyRequirements: ['Automated outbound SMS reminders', 'Dispatch system integration'],
    painPoints: ['Missed phone calls from fleet managers losing deals to local competitors'],
    objections: ['Timing — busy with quarterly fleet audit'],
    commitments: [],
    tags: ['At Risk', 'Stalled', 'Nurture Needed']
  },
  {
    id: 'prospect_chloe_horizon',
    name: 'Chloe Simmons',
    company: 'Horizon Financial',
    position: 'VP of Wealth Analytics',
    email: 'csimmons@horizonfin.com',
    phone: '+1 (555) 234-5678',
    avatarUrl: 'https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=150&auto=format&fit=crop&q=80',
    dealValue: 110000,
    ownerId: 'rep_3',
    ownerName: 'Maria Santos',
    stage: 'Evaluation',
    leadScore: 92,
    intentScore: 90,
    engagementLevel: 'Strong',
    riskOfColdness: 35,
    riskLevel: 'Medium',
    lastContactDate: '2026-08-28',
    daysInactive: 2,
    aiSummary: 'Evaluating FollowUpAI against Salesforce Einstein. Impressed by conversational intent parsing precision.',
    keyRequirements: ['Wealth management CRM connector', 'Compliance audit logs', 'Custom prompt tuning'],
    painPoints: ['Advisors taking 3+ days to follow up after high-net-worth portfolio consultations'],
    objections: ['Needs assurance on zero data training by external LLM models'],
    commitments: [
      {
        id: 'com_11',
        madeBy: 'sales_rep',
        speakerName: 'Maria Santos',
        description: 'Provide privacy architecture paper confirming zero LLM data retention.',
        dueDate: '2026-08-30',
        isOverdue: false,
        isFulfilled: false,
      }
    ],
    tags: ['Wealth Mgmt', 'High Value', 'Competitive Deal']
  },
  {
    id: 'prospect_trevor_cyberguard',
    name: 'Trevor Hughes',
    company: 'CyberGuard Security',
    position: 'Chief Information Security Officer',
    email: 'thughes@cyberguard.security',
    phone: '+1 (555) 345-0987',
    avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
    dealValue: 65000,
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    stage: 'Evaluation',
    leadScore: 83,
    intentScore: 80,
    engagementLevel: 'Moderate',
    riskOfColdness: 60,
    riskLevel: 'Medium',
    lastContactDate: '2026-08-26',
    daysInactive: 4,
    aiSummary: 'Security review questionnaire submitted. Waiting for FollowUpAI SecOps team answers to 12 cloud architecture questions.',
    keyRequirements: ['Zero trust architecture', 'Role based access control (RBAC)', 'Detailed audit logs'],
    painPoints: ['Sales engineers failing to follow up with security patch notes to clients'],
    objections: ['Questionnaire response turnaround time'],
    commitments: [
      {
        id: 'com_12',
        madeBy: 'sales_rep',
        speakerName: 'Alex Rivera',
        description: 'Return completed vendor security assessment questionnaire.',
        dueDate: '2026-08-29',
        isOverdue: true,
        isFulfilled: false,
      }
    ],
    tags: ['Cybersecurity', 'Security Questionnaire', 'Action Required']
  },
  {
    id: 'prospect_amanda_swiftpay',
    name: 'Amanda Torres',
    company: 'SwiftPay Global',
    position: 'VP of Business Development',
    email: 'atorres@swiftpayglobal.io',
    phone: '+1 (555) 456-1234',
    avatarUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80',
    dealValue: 42000,
    ownerId: 'rep_4',
    ownerName: 'Devon Carter',
    stage: 'Discovery',
    leadScore: 68,
    intentScore: 64,
    engagementLevel: 'Low',
    riskOfColdness: 85,
    riskLevel: 'High',
    lastContactDate: '2026-08-23',
    daysInactive: 7,
    aiSummary: 'Amanda showed keen interest during initial discovery call 7 days ago. Rep Devon failed to send promised integration slide deck. Prospect has not initiated contact.',
    keyRequirements: ['Payment gateway partner follow-up automation', 'Multi-currency invoicing'],
    painPoints: ['High merchant churn due to slow partner integration support'],
    objections: ['Unsure if solution fits both outbound sales and partner onboarding'],
    commitments: [
      {
        id: 'com_13',
        madeBy: 'sales_rep',
        speakerName: 'Devon Carter',
        description: 'Send Partner Onboarding playbook and technical presentation.',
        dueDate: '2026-08-25',
        isOverdue: true,
        isFulfilled: false,
      }
    ],
    tags: ['At Risk', 'Missed Deadline', 'Partner Channel']
  },
  {
    id: 'prospect_gregory_nexus',
    name: 'Gregory Hall',
    company: 'Nexus Dynamics',
    position: 'VP of Global Operations',
    email: 'ghall@nexusdynamics.com',
    phone: '+1 (555) 567-2345',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    dealValue: 130000,
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    stage: 'Proposal',
    leadScore: 95,
    intentScore: 94,
    engagementLevel: 'Strong',
    riskOfColdness: 20,
    riskLevel: 'Low',
    lastContactDate: '2026-08-29',
    daysInactive: 1,
    aiSummary: 'Gregory approved the custom enterprise tier proposal. Scheduled legal call for Monday to finalize contract terms.',
    keyRequirements: ['Global 24/7 dedicated support', 'Custom AI agent tone configuration', 'Active Directory sync'],
    painPoints: ['Regional reps operating in silos with zero standardized follow-up cadence'],
    objections: ['None currently — positive momentum'],
    commitments: [
      {
        id: 'com_14',
        madeBy: 'sales_rep',
        speakerName: 'Alex Rivera',
        description: 'Host alignment call with Legal & Procurement on Monday 10am.',
        dueDate: '2026-08-31',
        isOverdue: false,
        isFulfilled: false,
      }
    ],
    tags: ['High Value', 'Closing Soon', 'Executive Priority']
  },
  {
    id: 'prospect_jessica_stellar',
    name: 'Jessica Wu',
    company: 'Stellar Media Group',
    position: 'Director of Ad Sales Ops',
    email: 'jessica.wu@stellarmedia.com',
    phone: '+1 (555) 678-3456',
    avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    dealValue: 38000,
    ownerId: 'rep_2',
    ownerName: 'Jordan Lee',
    stage: 'Discovery',
    leadScore: 70,
    intentScore: 66,
    engagementLevel: 'Moderate',
    riskOfColdness: 55,
    riskLevel: 'Medium',
    lastContactDate: '2026-08-27',
    daysInactive: 3,
    aiSummary: 'Jessica is looking for a way to follow up with media agency media planners who ghost after receiving RFP rate cards.',
    keyRequirements: ['Media agency follow-up cadence templates', 'Gmail plugin'],
    painPoints: ['Agency buyers ignore 70% of standard follow-up emails without personalized hooks'],
    objections: ['Need reassurance on Gmail / Google Workspace integration stability'],
    commitments: [
      {
        id: 'com_15',
        madeBy: 'sales_rep',
        speakerName: 'Jordan Lee',
        description: 'Share 3 agency-specific email follow-up templates and Chrome extension video demo.',
        dueDate: '2026-08-30',
        isOverdue: false,
        isFulfilled: false,
      }
    ],
    tags: ['Media & AdTech', 'Agency Sales', 'Due Soon']
  },
  {
    id: 'prospect_daniel_urbanedge',
    name: 'Daniel Foster',
    company: 'UrbanEdge Logistics',
    position: 'General Manager',
    email: 'dfoster@urbanedge.com',
    phone: '+1 (555) 789-4567',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    dealValue: 55000,
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    stage: 'Evaluation',
    leadScore: 87,
    intentScore: 84,
    engagementLevel: 'Strong',
    riskOfColdness: 35,
    riskLevel: 'Medium',
    lastContactDate: '2026-08-28',
    daysInactive: 2,
    aiSummary: 'Daniel is evaluating FollowUpAI for their 30 regional account managers. High intent; requested pricing breakdown for annual billing.',
    keyRequirements: ['Annual invoicing discount', 'Multi-location team hierarchy', 'Weekly rep leaderboard'],
    painPoints: ['Branch managers unable to inspect whether reps followed up on quotes'],
    objections: ['Wants 60-day money-back guarantee in order form'],
    commitments: [
      {
        id: 'com_16',
        madeBy: 'sales_rep',
        speakerName: 'Alex Rivera',
        description: 'Send revised commercial terms with 60-day satisfaction clause.',
        dueDate: '2026-08-30', // Due today
        isOverdue: false,
        isFulfilled: false,
      }
    ],
    tags: ['Due Today', 'High Intent', 'Logistics']
  }
];

export const INITIAL_FOLLOW_UPS: FollowUpItem[] = [
  {
    id: 'fu_sarah_acme',
    prospectId: 'prospect_sarah_acme',
    prospectName: 'Sarah Johnson',
    company: 'Acme Corp',
    position: 'VP of Sales Operations',
    dealValue: 45000,
    priority: 'Critical',
    status: 'Overdue',
    dueDate: '2026-08-28', // Overdue by 2 days
    suggestedDeadline: 'Send within 2 hours',
    intentScore: 92,
    riskScore: 88,
    recommendedAction: 'Send customized enterprise proposal and apology for slight delay',
    whyRecommended: 'High-intent $45K deal with a missed Friday proposal commitment. Lead coldness risk increased by 38% in the last 48 hours.',
    expectedImpact: 'Prevents deal abandonment and secures planned Monday executive review with CFO.',
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    lastContactDate: '2026-08-25',
    channelSuggested: 'Email',
  },
  {
    id: 'fu_marcus_technova',
    prospectId: 'prospect_marcus_technova',
    prospectName: 'Marcus Vance',
    company: 'TechNova',
    position: 'CTO',
    dealValue: 75000,
    priority: 'High',
    status: 'Due Today',
    dueDate: '2026-08-30',
    suggestedDeadline: 'Today by 4:00 PM',
    intentScore: 89,
    riskScore: 72,
    recommendedAction: 'Send SOC2 compliance pack and confirm 30-min technical review',
    whyRecommended: 'Budget is approved for Q3. Technical objection regarding API latency & SOC2 must be addressed to unblock procurement.',
    expectedImpact: 'Moves deal from Evaluation to Proposal stage ($75K pipeline velocity).',
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    lastContactDate: '2026-08-27',
    channelSuggested: 'Email',
  },
  {
    id: 'fu_trevor_cyberguard',
    prospectId: 'prospect_trevor_cyberguard',
    prospectName: 'Trevor Hughes',
    company: 'CyberGuard Security',
    position: 'CISO',
    dealValue: 65000,
    priority: 'High',
    status: 'Overdue',
    dueDate: '2026-08-29',
    suggestedDeadline: 'Immediate',
    intentScore: 80,
    riskScore: 60,
    recommendedAction: 'Return completed vendor security assessment questionnaire',
    whyRecommended: 'Security questionnaire is 24 hours overdue. Security buyers are sensitive to compliance response times.',
    expectedImpact: 'Clears mandatory infosec gate for $65K subscription.',
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    lastContactDate: '2026-08-26',
    channelSuggested: 'Email',
  },
  {
    id: 'fu_daniel_urbanedge',
    prospectId: 'prospect_daniel_urbanedge',
    prospectName: 'Daniel Foster',
    company: 'UrbanEdge Logistics',
    position: 'General Manager',
    dealValue: 55000,
    priority: 'High',
    status: 'Due Today',
    dueDate: '2026-08-30',
    suggestedDeadline: 'Today by 5:00 PM',
    intentScore: 84,
    riskScore: 35,
    recommendedAction: 'Send revised commercial terms with 60-day satisfaction clause',
    whyRecommended: 'Prospect is ready to buy if satisfaction guarantee clause is included in order form.',
    expectedImpact: 'High probability of closing $55K contract before month end.',
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    lastContactDate: '2026-08-28',
    channelSuggested: 'Email',
  },
  {
    id: 'fu_amanda_swiftpay',
    prospectId: 'prospect_amanda_swiftpay',
    prospectName: 'Amanda Torres',
    company: 'SwiftPay Global',
    position: 'VP of Business Development',
    dealValue: 42000,
    priority: 'Critical',
    status: 'Overdue',
    dueDate: '2026-08-25',
    suggestedDeadline: 'Immediate Re-engagement',
    intentScore: 64,
    riskScore: 85,
    recommendedAction: 'Send multi-channel re-engagement (LinkedIn InMail + Email with Partner Playbook)',
    whyRecommended: '7 days of inactivity after strong initial discovery call. Promised partner deck was never sent.',
    expectedImpact: 'Resurrects $42K opportunity before lead goes permanently dark.',
    ownerId: 'rep_4',
    ownerName: 'Devon Carter',
    lastContactDate: '2026-08-23',
    channelSuggested: 'LinkedIn',
  },
  {
    id: 'fu_david_fintrust',
    prospectId: 'prospect_david_fintrust',
    prospectName: 'David Miller',
    company: 'FinTrust Capital',
    position: 'Head of Digital Strategy',
    dealValue: 95000,
    priority: 'Critical',
    status: 'Overdue',
    dueDate: '2026-08-27',
    suggestedDeadline: 'Immediate',
    intentScore: 81,
    riskScore: 78,
    recommendedAction: 'Deliver Build vs Buy ROI model and FINRA compliance whitepaper',
    whyRecommended: 'Internal build risk. Competitor in-house discussion happening this week.',
    expectedImpact: 'Protects $95K high-margin deal against internal build cancellation.',
    ownerId: 'rep_2',
    ownerName: 'Jordan Lee',
    lastContactDate: '2026-08-24',
    channelSuggested: 'Email',
  },
  {
    id: 'fu_michael_retailpulse',
    prospectId: 'prospect_michael_retailpulse',
    prospectName: 'Michael Chang',
    company: 'RetailPulse',
    position: 'Director of Merchant Growth',
    dealValue: 35000,
    priority: 'Medium',
    status: 'Overdue',
    dueDate: '2026-08-29',
    suggestedDeadline: 'Within 4 hours',
    intentScore: 68,
    riskScore: 65,
    recommendedAction: 'Send Retail eCommerce Case Study with conversion metrics',
    whyRecommended: 'Michael requested case studies demonstrating 20%+ lead recovery in retail ecommerce.',
    expectedImpact: 'Builds stakeholder consensus for scheduled discovery demo.',
    ownerId: 'rep_4',
    ownerName: 'Devon Carter',
    lastContactDate: '2026-08-26',
    channelSuggested: 'Email',
  },
  {
    id: 'fu_elena_cloudscale',
    prospectId: 'prospect_elena_cloudscale',
    prospectName: 'Elena Rostova',
    company: 'CloudScale Systems',
    position: 'VP of Global Sales',
    dealValue: 120000,
    priority: 'High',
    status: 'Due Today',
    dueDate: '2026-08-30',
    suggestedDeadline: 'Today by 3:00 PM',
    intentScore: 95,
    riskScore: 25,
    recommendedAction: 'Deliver updated 3-year enterprise quote with tier volume discounts',
    whyRecommended: 'Elena is presenting business case to executive committee on Tuesday.',
    expectedImpact: 'Secures $120K ARR multi-year contract.',
    ownerId: 'rep_3',
    ownerName: 'Maria Santos',
    lastContactDate: '2026-08-29',
    channelSuggested: 'Email',
  },
  {
    id: 'fu_rachel_omni',
    prospectId: 'prospect_rachel_omni',
    prospectName: 'Rachel Adams',
    company: 'OmniLogistics',
    position: 'COO',
    dealValue: 82000,
    priority: 'Medium',
    status: 'Due Today',
    dueDate: '2026-08-30',
    suggestedDeadline: 'Today by 6:00 PM',
    intentScore: 87,
    riskScore: 45,
    recommendedAction: 'Answer legal question on data retention and redline clause 4.2',
    whyRecommended: 'Legal redlines received yesterday; quick turnaround demonstrates enterprise support quality.',
    expectedImpact: 'Accelerates MSA execution.',
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    lastContactDate: '2026-08-29',
    channelSuggested: 'Email',
  },
  {
    id: 'fu_brian_mobility',
    prospectId: 'prospect_brian_mobility',
    prospectName: 'Brian Hayes',
    company: 'NextGen Mobility',
    position: 'Head of Fleet Sales',
    dealValue: 28000,
    priority: 'Medium',
    status: 'Waiting for Reply',
    dueDate: '2026-09-02',
    suggestedDeadline: 'Check back Sept 2',
    intentScore: 58,
    riskScore: 82,
    recommendedAction: 'Send light touch value-add insight regarding mobile dispatch automation',
    whyRecommended: 'Prospect has been quiet for 8 days; aggressive pitch will backfire, gentle value nugget works best.',
    expectedImpact: 'Re-ignites stalled conversation without appearing desperate.',
    ownerId: 'rep_4',
    ownerName: 'Devon Carter',
    lastContactDate: '2026-08-22',
    channelSuggested: 'SMS',
  },
  {
    id: 'fu_samantha_biohealth',
    prospectId: 'prospect_samantha_biohealth',
    prospectName: 'Samantha Reed',
    company: 'BioHealth Solutions',
    position: 'CCO',
    dealValue: 60000,
    priority: 'High',
    status: 'Upcoming',
    dueDate: '2026-08-31',
    suggestedDeadline: 'Monday morning',
    intentScore: 85,
    riskScore: 40,
    recommendedAction: 'Confirm mobile voice-to-text live demo for Tuesday 2:00 PM',
    whyRecommended: 'Field sales leadership demo needs calendar invite and agenda confirmed ahead of time.',
    expectedImpact: 'Key milestone for $60K commercial agreement.',
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    lastContactDate: '2026-08-28',
    channelSuggested: 'Email',
  },
  {
    id: 'fu_gregory_nexus',
    prospectId: 'prospect_gregory_nexus',
    prospectName: 'Gregory Hall',
    company: 'Nexus Dynamics',
    position: 'VP Global Operations',
    dealValue: 130000,
    priority: 'High',
    status: 'Upcoming',
    dueDate: '2026-08-31',
    suggestedDeadline: 'Monday 9:00 AM',
    intentScore: 94,
    riskScore: 20,
    recommendedAction: 'Send meeting agenda for Legal & Procurement alignment call',
    whyRecommended: 'Keep deal velocity high during final contract finalization.',
    expectedImpact: 'Ensures on-time closing of $130K enterprise pipeline.',
    ownerId: 'rep_1',
    ownerName: 'Alex Rivera',
    lastContactDate: '2026-08-29',
    channelSuggested: 'Email',
  }
];

export const INITIAL_ACTION_RECOMMENDATIONS: ActionRecommendation[] = [
  {
    id: 'rec_1',
    prospectId: 'prospect_sarah_acme',
    prospectName: 'Sarah Johnson',
    company: 'Acme Corp',
    dealValue: 45000,
    actionTitle: 'Send proposal & pricing to Acme Corp',
    category: 'proposal',
    whyRecommended: 'Promised proposal is 2 days overdue. Sarah is ready to review with her CFO on Monday.',
    priority: 'Critical',
    expectedImpact: 'Prevents losing $45K deal to inactivity and recovers executive confidence.',
    suggestedDeadline: 'Send within 2 hours',
  },
  {
    id: 'rec_2',
    prospectId: 'prospect_marcus_technova',
    prospectName: 'Marcus Vance',
    company: 'TechNova',
    dealValue: 75000,
    actionTitle: 'Schedule technical deep-dive with TechNova',
    category: 'meeting',
    whyRecommended: 'Marcus requested SOC2 documentation and API latency benchmarks before releasing Q3 budget.',
    priority: 'High',
    expectedImpact: 'Clears technical barrier for $75K ARR expansion.',
    suggestedDeadline: 'Today by 4:00 PM',
  },
  {
    id: 'rec_3',
    prospectId: 'prospect_david_fintrust',
    prospectName: 'David Miller',
    company: 'FinTrust Capital',
    dealValue: 95000,
    actionTitle: 'Handle internal build objection with FinTrust',
    category: 'objection',
    whyRecommended: 'Prospect engineering team exploring custom internal tool. Send Build vs Buy TCO calculation.',
    priority: 'Critical',
    expectedImpact: 'Proves 4x cost efficiency of FollowUpAI vs in-house maintenance.',
    suggestedDeadline: 'Send today',
  },
  {
    id: 'rec_4',
    prospectId: 'prospect_samantha_biohealth',
    prospectName: 'Samantha Reed',
    company: 'BioHealth Solutions',
    dealValue: 60000,
    actionTitle: 'Call Sarah & confirm mobile demo attendees',
    category: 'call',
    whyRecommended: 'Ensure medical field sales directors are briefed before Tuesday live walkthrough.',
    priority: 'High',
    expectedImpact: 'Increases demo conversion rate by 35% with stakeholder pre-alignment.',
    suggestedDeadline: 'Monday by 11:00 AM',
  },
  {
    id: 'rec_5',
    prospectId: 'prospect_michael_retailpulse',
    prospectName: 'Michael Chang',
    company: 'RetailPulse',
    dealValue: 35000,
    actionTitle: 'Send eCommerce customer proof case study',
    category: 'info',
    whyRecommended: 'Prospect specifically asked for verified metric proof in high-volume retail environments.',
    priority: 'Medium',
    expectedImpact: 'Builds validation and accelerates initial contract sizing.',
    suggestedDeadline: 'Today by 5:00 PM',
  },
  {
    id: 'rec_6',
    prospectId: 'prospect_amanda_swiftpay',
    prospectName: 'Amanda Torres',
    company: 'SwiftPay Global',
    dealValue: 42000,
    actionTitle: 'Re-engage Amanda via LinkedIn InMail & voicemail',
    category: 'nurture',
    whyRecommended: '7 days since last touchpoint with high initial interest. Quick re-engagement recovers 60% of stalled leads.',
    priority: 'Critical',
    expectedImpact: 'Revives $42K opportunity before competitor captures interest.',
    suggestedDeadline: 'Immediate',
  },
  {
    id: 'rec_7',
    prospectId: 'prospect_brian_mobility',
    prospectName: 'Brian Hayes',
    company: 'NextGen Mobility',
    dealValue: 28000,
    actionTitle: 'Escalate stalled lead to Sales Manager for executive intro',
    category: 'escalate',
    whyRecommended: 'Lead inactive for 8 days. Executive peer-to-peer outreach achieves 3x higher response rate.',
    priority: 'Medium',
    expectedImpact: 'Secures high-level re-engagement with Head of Fleet Sales.',
    suggestedDeadline: 'Next 48 hours',
  }
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv_sarah_acme_call',
    prospectId: 'prospect_sarah_acme',
    prospectName: 'Sarah Johnson',
    company: 'Acme Corp',
    title: 'Sales Operations Discovery & Solution Architecture Call',
    type: 'call',
    date: '2026-08-25',
    durationOrLength: '28 minutes',
    isProcessed: true,
    rawTranscript: `[00:00] Alex Rivera (FollowUpAI): Hi Sarah, great connecting with you today. Thanks for taking the time.
[00:45] Sarah Johnson (Acme Corp): Thanks Alex. As I mentioned in my email, we have 45 sales reps across North America and we are bleeding revenue because reps simply forget to follow up with leads after sending initial pricing.
[02:15] Alex Rivera: That is actually the #1 challenge we solve. What does your current follow-up cadence look like?
[03:30] Sarah Johnson: Honestly? It is chaotic. Reps spend about 14 hours every single week manually logging notes and setting calendar reminders in Salesforce. But when things get busy, cold leads get ignored. Our executive team has zero visibility into which deals are going cold until the end of the quarter.
[07:10] Alex Rivera: Understood. How important is automated reporting and pipeline sync with Salesforce and Snowflake?
[08:20] Sarah Johnson: It is critical. If your AI agent can automatically analyze conversations, extract commitments, and calculate a real-time lead score directly inside our pipeline, that would transform our team. We need real-time dashboards for our sales directors.
[12:45] Alex Rivera: We provide native bi-directional sync with Salesforce and custom Snowflake data exports. How quickly are you looking to implement this?
[14:00] Sarah Johnson: We want to begin rollout next month. But I need pricing details and a formal proposal breakdown tailored to 45 user seats.
[18:30] Sarah Johnson: Also, our IT team will require a quick security review, and we need to understand the implementation timeline. We must have everything live within 30 days.
[23:15] Alex Rivera: Absolutely. I promise I will prepare a customized proposal covering the 45 seats, automated reporting, and the 30-day onboarding plan, and I will send it over to you by Friday.
[24:50] Sarah Johnson: Perfect! If you send it by Friday, I will review it with our CFO and VP of Revenue on Monday morning so we can get budget sign-off.
[27:10] Alex Rivera: Sounds like a plan Sarah! Looking forward to working together.`,
    extractedData: {
      intent: 'High',
      intentPercentage: 92,
      sentiment: 'Positive',
      buyingStage: 'Evaluation',
      followUpRequired: true,
      urgency: 'Critical',
      painPoints: [
        'Reps spend 14 hrs/week on manual CRM logging',
        'Leads going cold due to forgotten follow-ups',
        'Zero executive visibility into stalled pipeline'
      ],
      requirements: [
        'Automated reporting and CRM pipeline sync',
        'Salesforce and Snowflake data integration',
        'Real-time executive performance dashboards',
        '30-day implementation timeline'
      ],
      questions: [
        'What are the pricing tiers for 45 user seats?',
        'How does the security review process work?'
      ],
      objections: [
        'Implementation must be strictly under 30 days'
      ],
      commitments: [
        {
          madeBy: 'sales_rep',
          speakerName: 'Alex Rivera',
          description: 'Sales rep promised to send customized proposal and pricing breakdown by Friday.',
          dueDate: '2026-08-28'
        },
        {
          madeBy: 'prospect',
          speakerName: 'Sarah Johnson',
          description: 'Prospect agreed to review proposal with CFO and VP Revenue on Monday.',
          dueDate: '2026-08-31'
        }
      ],
      suggestedFollowUpDate: '2026-08-28',
      nextBestAction: 'Send customized enterprise proposal with 45-seat pricing and 30-day rollout roadmap immediately.',
      confidenceScore: 96,
      reasoning: 'Strong buying signals present. Budget authority confirmed with upcoming CFO review on Monday. Missed Friday delivery commitment increases deal cancellation risk.'
    }
  },
  {
    id: 'conv_technova_email',
    prospectId: 'prospect_marcus_technova',
    prospectName: 'Marcus Vance',
    company: 'TechNova',
    title: 'Inbound Email: Architecture & SOC2 Compliance Query',
    type: 'email',
    date: '2026-08-27',
    durationOrLength: 'Email Thread',
    isProcessed: true,
    rawTranscript: `From: Marcus Vance <m.vance@technova.io>
To: Alex Rivera <alex.rivera@followup.ai>
Subject: Re: TechNova <> FollowUpAI Integration Architecture

Hi Alex,

Our engineering team reviewed the API overview you sent. The automated webhook capabilities look solid. 

Before we can release Q3 budget for the $75k annual contract, our InfoSec lead requires your latest SOC2 Type II audit report and confirmation that webhook latency stays under 200ms during peak load.

Can you send the compliance package and schedule a quick 30-minute sync with our security architect?

Best,
Marcus Vance
CTO, TechNova`,
    extractedData: {
      intent: 'High',
      intentPercentage: 89,
      sentiment: 'Positive',
      buyingStage: 'Evaluation',
      followUpRequired: true,
      urgency: 'High',
      painPoints: [
        'Need enterprise-grade SOC2 compliance for IT approval',
        'Previous tools suffered from latency bottlenecks'
      ],
      requirements: [
        'SOC2 Type II compliance audit documentation',
        'Webhook latency under 200ms',
        '30-minute technical security walkthrough'
      ],
      questions: [
        'Can you provide SOC2 Type II report?',
        'Can we schedule a 30-minute security architecture review?'
      ],
      objections: [
        'IT security sign-off required prior to contract execution'
      ],
      commitments: [
        {
          madeBy: 'sales_rep',
          speakerName: 'Alex Rivera',
          description: 'Deliver SOC2 compliance package and offer 2 calendar slots for security sync.',
          dueDate: '2026-08-30'
        }
      ],
      suggestedFollowUpDate: '2026-08-30',
      nextBestAction: 'Send SOC2 compliance pack and proposed meeting slots for technical architecture review.',
      confidenceScore: 94,
      reasoning: 'Technical buyer has confirmed budget for Q3. Fulfilling security documentation clears the only obstacle to closing.'
    }
  },
  {
    id: 'conv_cloudscale_meeting',
    prospectId: 'prospect_elena_cloudscale',
    prospectName: 'Elena Rostova',
    company: 'CloudScale Systems',
    title: 'Enterprise Executive Alignment Meeting',
    type: 'meeting',
    date: '2026-08-29',
    durationOrLength: '45 minutes',
    isProcessed: true,
    rawTranscript: `Executive Notes — Maria Santos & Elena Rostova:
- Elena reviewed FollowUpAI trial metrics across 15 beta reps: Follow-up response time improved by 64%, zero missed customer commitments over 14 days.
- Elena wants to roll out across all 120 global reps.
- Deal value: $120,000 ARR with 3-year term commitment.
- Elena requested updated formal quote with multi-year tier discount by Saturday 3pm for Tuesday Executive Committee presentation.
- Maria promised to deliver custom proposal and order form.`,
    extractedData: {
      intent: 'High',
      intentPercentage: 95,
      sentiment: 'Positive',
      buyingStage: 'Proposal',
      followUpRequired: true,
      urgency: 'High',
      painPoints: [
        'Global reps lacking consistent follow-up discipline',
        'Long sales cycles due to delayed response times'
      ],
      requirements: [
        '120 enterprise user seats',
        'Multi-year agreement with volume discount',
        'Dedicated Customer Success Manager'
      ],
      questions: [
        'What discount is available for a 3-year upfront commitment?'
      ],
      objections: [
        'Executive committee will require volume justification'
      ],
      commitments: [
        {
          madeBy: 'sales_rep',
          speakerName: 'Maria Santos',
          description: 'Deliver updated 3-year enterprise quote with tier volume discounts.',
          dueDate: '2026-08-30'
        }
      ],
      suggestedFollowUpDate: '2026-08-30',
      nextBestAction: 'Send customized 3-year enterprise proposal with 15% tier volume discount.',
      confidenceScore: 98,
      reasoning: 'Champion buyer with validated pilot ROI. Fast execution directly enables Tuesday board approval.'
    }
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_1',
    title: 'Critical Commitment Overdue',
    message: 'Alex Rivera promised a proposal to Sarah Johnson (Acme Corp) by Friday. Deal coldness risk is now 88%.',
    type: 'overdue',
    timestamp: '10 minutes ago',
    read: false,
    linkToView: 'queue',
    prospectId: 'prospect_sarah_acme',
    dealValue: 45000,
  },
  {
    id: 'notif_2',
    title: 'High-Intent Technical Lead',
    message: 'Marcus Vance at TechNova requested SOC2 compliance info with $75K Q3 budget approved.',
    type: 'high_intent',
    timestamp: '45 minutes ago',
    read: false,
    linkToView: 'queue',
    prospectId: 'prospect_marcus_technova',
    dealValue: 75000,
  },
  {
    id: 'notif_3',
    title: 'Lead Inactivity Alert',
    message: 'Amanda Torres (SwiftPay Global, $42K) has had zero contact for 7 days. AI recommends re-engagement.',
    type: 'at_risk',
    timestamp: '2 hours ago',
    read: false,
    linkToView: 'queue',
    prospectId: 'prospect_amanda_swiftpay',
    dealValue: 42000,
  },
  {
    id: 'notif_4',
    title: 'New AI Next Best Action',
    message: 'AI generated a tailored objection handling strategy for David Miller (FinTrust Capital, $95K).',
    type: 'recommendation',
    timestamp: '3 hours ago',
    read: true,
    linkToView: 'next-action',
    prospectId: 'prospect_david_fintrust',
    dealValue: 95000,
  },
  {
    id: 'notif_5',
    title: 'Follow-Up Completed',
    message: 'Maria Santos completed follow-up with Elena Rostova ($120K) — multi-year proposal sent.',
    type: 'success',
    timestamp: '5 hours ago',
    read: true,
    linkToView: 'dashboard',
    prospectId: 'prospect_elena_cloudscale',
    dealValue: 120000,
  }
];

export const INITIAL_INSIGHTS: SalesInsight[] = [
  {
    id: 'ins_1',
    iconType: 'urgent',
    title: 'Critical Overdue Alert',
    text: '8 high-value leads ($420K pipeline) have overdue follow-ups, with Sarah Johnson (Acme Corp) at highest immediate risk.',
    metricHighlight: '8 Overdue Leads',
    actionLabel: 'View Overdue Queue',
    actionTarget: 'queue'
  },
  {
    id: 'ins_2',
    iconType: 'trend',
    title: 'Speed-to-Follow-Up Velocity',
    text: 'Leads contacted within 24 hours of discovery show 3.4x higher conversion and 40% shorter sales cycles.',
    metricHighlight: '+340% Conversion',
    actionLabel: 'Analyze Speed Metrics',
    actionTarget: 'analytics'
  },
  {
    id: 'ins_3',
    iconType: 'warning',
    title: 'Unscheduled High Intent',
    text: '5 prospects with >85% buying intent have no future touchpoints scheduled beyond this week.',
    metricHighlight: '$310K Pipeline',
    actionLabel: 'Review Next Best Actions',
    actionTarget: 'next-action'
  },
  {
    id: 'ins_4',
    iconType: 'revenue',
    title: 'Pipeline at Risk Reduction',
    text: 'Promptly completing the top 3 overdue follow-ups today will protect $215K in active evaluation-stage pipeline.',
    metricHighlight: '$215K Protected',
    actionLabel: 'Launch Action Studio',
    actionTarget: 'generator'
  }
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act_1',
    type: 'call_analyzed',
    title: 'Sales Call Analyzed',
    description: 'Extracted 4 requirements, 2 pain points, and flagged 1 overdue proposal commitment.',
    prospectName: 'Sarah Johnson',
    company: 'Acme Corp',
    timestamp: '15 minutes ago',
    actor: 'FollowUpAI Intelligence'
  },
  {
    id: 'act_2',
    type: 'recommendation_generated',
    title: 'AI Next Best Action Generated',
    description: 'Calculated urgency score 94/100 and drafted personalized email proposal.',
    prospectName: 'Marcus Vance',
    company: 'TechNova',
    timestamp: '1 hour ago',
    actor: 'Decision Engine'
  },
  {
    id: 'act_3',
    type: 'email_analyzed',
    title: 'Inbound Email Analyzed',
    description: 'Parsed SOC2 requirements and extracted commitment deadline of Aug 30.',
    prospectName: 'Marcus Vance',
    company: 'TechNova',
    timestamp: '2 hours ago',
    actor: 'FollowUpAI Agent'
  },
  {
    id: 'act_4',
    type: 'message_sent',
    title: 'Personalized Follow-Up Sent',
    description: 'Delivered custom enterprise tier pricing sheet with 3-year term calculation.',
    prospectName: 'Elena Rostova',
    company: 'CloudScale Systems',
    timestamp: '4 hours ago',
    actor: 'Maria Santos'
  },
  {
    id: 'act_5',
    type: 'follow_up_completed',
    title: 'Follow-Up Completed',
    description: 'Completed discovery demo follow-up and logged meeting outcome in CRM.',
    prospectName: 'Daniel Foster',
    company: 'UrbanEdge Logistics',
    timestamp: '6 hours ago',
    actor: 'Alex Rivera'
  }
];

export const INITIAL_DRAFTS: GeneratedMessage[] = [
  {
    id: 'draft_sarah_acme',
    prospectId: 'prospect_sarah_acme',
    prospectName: 'Sarah Johnson',
    company: 'Acme Corp',
    channel: 'Email',
    tone: 'Professional',
    subject: 'FollowUpAI Enterprise Proposal & Implementation Plan — Acme Corp',
    body: `Hi Sarah,

It was great speaking with you on Tuesday. You mentioned that reducing the 14+ hours your sales reps spend on manual reporting is a critical priority for your 45-person team, as well as giving your leadership real-time visibility into stalled leads.

I apologize for the slight delay in getting this over to you. I've prepared our tailored enterprise proposal, specifically incorporating:
• Automated reporting & bi-directional Salesforce / Snowflake pipeline synchronization
• Real-time executive dashboards to prevent leads from going cold
• Our guaranteed 30-day onboarding and deployment roadmap

I've attached the full breakdown and pricing proposal for your 45 seats.

Would Monday afternoon at 2:00 PM work for a quick 15-minute walkthrough with your CFO and VP of Revenue?

Best regards,
Alex Rivera
Senior Account Executive | FollowUpAI
+1 (555) 234-8901`,
    objective: 'Send promised proposal, handle 30-day implementation objection, and confirm Monday executive walkthrough',
    contextUsed: 'Conversation on Aug 25: 45 reps, 14h manual reporting, Salesforce/Snowflake sync, 30-day timeline requirement, promised proposal for CFO review.',
    generatedAt: '2026-08-30 09:30',
    status: 'draft'
  }
];
