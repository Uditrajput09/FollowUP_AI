import { Prospect, Priority, RiskLevel } from '../types';

export interface ScoreBreakdown {
  leadScore: number;
  intentScore: number;
  riskOfColdness: number;
  riskLevel: RiskLevel;
  priority: Priority;
  urgencyExplanation: string;
}

export function calculateLeadMetrics(prospect: Partial<Prospect>): ScoreBreakdown {
  const intent = prospect.intentScore ?? 70;
  const dealValue = prospect.dealValue ?? 30000;
  const daysInactive = prospect.daysInactive ?? 1;
  const engagement = prospect.engagementLevel ?? 'Moderate';
  const commitments = prospect.commitments ?? [];

  // Check for overdue commitments
  const hasOverdueRepCommitment = commitments.some(c => c.madeBy === 'sales_rep' && c.isOverdue && !c.isFulfilled);
  const overdueCount = commitments.filter(c => c.isOverdue && !c.isFulfilled).length;

  // 1. Calculate Intent & Value Component (0 - 50 pts)
  const intentComponent = (intent / 100) * 30; // up to 30 pts
  const dealComponent = Math.min(20, (dealValue / 100000) * 20); // up to 20 pts

  // 2. Engagement Component (0 - 25 pts)
  let engagementComponent = 15;
  if (engagement === 'Strong') engagementComponent = 25;
  if (engagement === 'Low') engagementComponent = 5;

  // 3. Stage & Momentum Component (0 - 25 pts)
  let stageComponent = 15;
  if (prospect.stage === 'Contracting' || prospect.stage === 'Proposal') stageComponent = 25;
  if (prospect.stage === 'Evaluation') stageComponent = 20;
  if (prospect.stage === 'Discovery') stageComponent = 12;

  // Raw Lead Score
  let rawLeadScore = intentComponent + dealComponent + engagementComponent + stageComponent;
  // Penalty for long inactivity
  if (daysInactive > 5) rawLeadScore -= Math.min(15, (daysInactive - 5) * 3);
  const leadScore = Math.min(99, Math.max(20, Math.round(rawLeadScore)));

  // Calculate Risk of Going Cold (0 - 100)
  let baseRisk = 10;
  baseRisk += daysInactive * 8; // Inactivity adds 8% per day
  if (hasOverdueRepCommitment) baseRisk += 35; // Missed rep commitment dramatically increases risk
  if (overdueCount > 1) baseRisk += 15;
  if (engagement === 'Low') baseRisk += 20;
  if (engagement === 'Strong') baseRisk -= 15;
  if (intent > 85) baseRisk -= 10; // high intent buffers slightly, but missed commitment still hurts

  const riskOfColdness = Math.min(98, Math.max(5, Math.round(baseRisk)));

  // Risk Level
  let riskLevel: RiskLevel = 'Low';
  if (riskOfColdness >= 75) riskLevel = 'Critical';
  else if (riskOfColdness >= 55) riskLevel = 'High';
  else if (riskOfColdness >= 30) riskLevel = 'Medium';

  // Priority determination
  let priority: Priority = 'Low';
  if ((hasOverdueRepCommitment && dealValue >= 40000) || riskOfColdness >= 80 || leadScore >= 90) {
    priority = 'Critical';
  } else if (dealValue >= 60000 || riskOfColdness >= 55 || leadScore >= 80) {
    priority = 'High';
  } else if (leadScore >= 65 || riskOfColdness >= 35) {
    priority = 'Medium';
  }

  // AI Urgency Explanation
  let urgencyExplanation = '';
  if (hasOverdueRepCommitment) {
    urgencyExplanation = `Critical priority because prospect requested next steps on a $${(dealValue / 1000).toFixed(0)}K opportunity, and promised follow-up is overdue by ${daysInactive > 1 ? `${daysInactive - 2} days` : 'recent deadline'}. Immediate action required to prevent churn.`;
  } else if (riskLevel === 'Critical' || riskLevel === 'High') {
    urgencyExplanation = `High risk of deal going cold due to ${daysInactive} days of inactivity on a $${(dealValue / 1000).toFixed(0)}K pipeline opportunity.`;
  } else if (leadScore >= 90) {
    urgencyExplanation = `High buying intent (${intent}%) with strong engagement and direct executive interest. Momentum is optimal for closing.`;
  } else {
    urgencyExplanation = `Standard follow-up cadence active. Lead shows steady engagement in ${prospect.stage ?? 'Evaluation'} stage.`;
  }

  return {
    leadScore,
    intentScore: intent,
    riskOfColdness,
    riskLevel,
    priority,
    urgencyExplanation,
  };
}
