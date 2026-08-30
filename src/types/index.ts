export type Priority = 'Critical' | 'High' | 'Medium' | 'Low';

export type FollowUpStatus = 
  | 'Due Today' 
  | 'Upcoming' 
  | 'Overdue' 
  | 'Waiting for Reply' 
  | 'Completed' 
  | 'Snoozed';

export type LeadStage = 
  | 'Discovery' 
  | 'Evaluation' 
  | 'Proposal' 
  | 'Negotiation' 
  | 'Contracting' 
  | 'Closed Won' 
  | 'Closed Lost';

export type ChannelType = 'Email' | 'LinkedIn' | 'SMS' | 'Call Script';

export type ToneOption = 'Professional' | 'Friendly' | 'Concise' | 'Persuasive';

export type InteractionType = 'call' | 'email' | 'meeting' | 'note';

export type SentimentType = 'Positive' | 'Neutral' | 'Hesitant' | 'Negative';

export type RiskLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export interface Commitment {
  id: string;
  madeBy: 'sales_rep' | 'prospect';
  speakerName: string;
  description: string;
  dueDate: string;
  isOverdue: boolean;
  isFulfilled: boolean;
  fulfilledAt?: string;
}

export interface Prospect {
  id: string;
  name: string;
  company: string;
  position: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  dealValue: number;
  ownerId: string;
  ownerName: string;
  stage: LeadStage;
  leadScore: number; // 0-100
  intentScore: number; // 0-100
  engagementLevel: 'Strong' | 'Moderate' | 'Low';
  riskOfColdness: number; // 0-100
  riskLevel: RiskLevel;
  lastContactDate: string;
  daysInactive: number;
  aiSummary: string;
  keyRequirements: string[];
  painPoints: string[];
  objections: string[];
  commitments: Commitment[];
  tags: string[];
}

export interface ExtractedConversationIntelligence {
  intent: 'High' | 'Medium' | 'Low';
  intentPercentage: number;
  sentiment: SentimentType;
  buyingStage: LeadStage;
  followUpRequired: boolean;
  urgency: 'Critical' | 'High' | 'Medium' | 'Low';
  painPoints: string[];
  requirements: string[];
  questions: string[];
  objections: string[];
  commitments: {
    madeBy: 'sales_rep' | 'prospect';
    speakerName: string;
    description: string;
    dueDate: string;
  }[];
  suggestedFollowUpDate: string;
  nextBestAction: string;
  confidenceScore: number; // 0-100
  reasoning: string;
}

export interface Conversation {
  id: string;
  prospectId: string;
  prospectName: string;
  company: string;
  title: string;
  type: InteractionType;
  date: string;
  durationOrLength: string;
  rawTranscript: string;
  extractedData: ExtractedConversationIntelligence;
  isProcessed: boolean;
}

export interface FollowUpItem {
  id: string;
  prospectId: string;
  prospectName: string;
  company: string;
  position: string;
  dealValue: number;
  priority: Priority;
  status: FollowUpStatus;
  dueDate: string;
  suggestedDeadline: string;
  intentScore: number;
  riskScore: number;
  recommendedAction: string;
  whyRecommended: string;
  expectedImpact: string;
  ownerId: string;
  ownerName: string;
  lastContactDate: string;
  completedAt?: string;
  snoozedUntil?: string;
  channelSuggested: ChannelType;
}

export interface ActionRecommendation {
  id: string;
  prospectId: string;
  prospectName: string;
  company: string;
  dealValue: number;
  actionTitle: string;
  category: 'proposal' | 'meeting' | 'call' | 'info' | 'objection' | 'nurture' | 'escalate';
  whyRecommended: string;
  priority: Priority;
  expectedImpact: string;
  suggestedDeadline: string;
  isExecuted?: boolean;
}

export interface GeneratedMessage {
  id: string;
  prospectId: string;
  prospectName: string;
  company: string;
  channel: ChannelType;
  tone: ToneOption;
  subject: string;
  body: string;
  objective: string;
  contextUsed: string;
  generatedAt: string;
  status: 'draft' | 'scheduled' | 'sent';
  sentAt?: string;
}

export interface SalesRep {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  activeDealsCount: number;
  pipelineValue: number;
  followUpRate: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'overdue' | 'due_today' | 'high_intent' | 'at_risk' | 'recommendation' | 'reply_received' | 'success';
  timestamp: string;
  read: boolean;
  linkToView: string;
  prospectId?: string;
  dealValue?: number;
}

export interface SalesInsight {
  id: string;
  iconType: 'warning' | 'trend' | 'urgent' | 'revenue' | 'positive';
  title: string;
  text: string;
  metricHighlight?: string;
  actionLabel?: string;
  actionTarget?: string;
}

export interface ActivityItem {
  id: string;
  type: 'email_analyzed' | 'call_analyzed' | 'meeting_analyzed' | 'follow_up_completed' | 'recommendation_generated' | 'message_sent';
  title: string;
  description: string;
  prospectName: string;
  company: string;
  timestamp: string;
  actor: string;
}

export type ActiveView = 
  | 'dashboard'
  | 'queue'
  | 'prospects'
  | 'prospect-detail'
  | 'conversations'
  | 'next-action'
  | 'generator'
  | 'analytics'
  | 'messages'
  | 'settings';
