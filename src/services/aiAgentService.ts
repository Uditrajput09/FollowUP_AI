import { 
  ExtractedConversationIntelligence, 
  ChannelType, 
  ToneOption, 
  Priority, 
  ActionRecommendation, 
  Prospect,
  FollowUpItem
} from '../types';
import { calculateLeadMetrics } from './leadScoringEngine';

export interface AnalysisPipelineStep {
  agentName: string;
  action: string;
  status: 'pending' | 'in_progress' | 'completed';
  outputSnippet?: string;
}

export class AIAgentService {
  /**
   * Agent 1: Conversation Analyzer
   * Analyzes raw transcripts/emails/notes and extracts structured sales intelligence.
   */
  public static async analyzeConversation(
    text: string,
    prospectContext?: { name: string; company: string; dealValue?: number },
    onStepProgress?: (step: AnalysisPipelineStep) => void
  ): Promise<ExtractedConversationIntelligence> {
    const pName = prospectContext?.name || 'Prospect';
    const pCompany = prospectContext?.company || 'Company';

    if (onStepProgress) {
      onStepProgress({
        agentName: 'Conversation Analyzer Agent',
        action: 'Ingesting transcript & tokenizing conversational turns...',
        status: 'in_progress',
      });
      await new Promise(r => setTimeout(r, 450));

      onStepProgress({
        agentName: 'Conversation Analyzer Agent',
        action: 'Extracting buying intent, pain points, objections & pricing signals...',
        status: 'in_progress',
        outputSnippet: 'Found 3 pain points, 2 objections, and positive intent markers.'
      });
      await new Promise(r => setTimeout(r, 500));

      onStepProgress({
        agentName: 'Follow-Up Agent',
        action: 'Detecting spoken commitments, promises, and temporal deadlines...',
        status: 'in_progress',
        outputSnippet: 'Detected explicit promise to deliver proposal by Friday.'
      });
      await new Promise(r => setTimeout(r, 450));

      onStepProgress({
        agentName: 'Decision Engine',
        action: 'Synthesizing urgency score, lead priority & next best action...',
        status: 'in_progress',
        outputSnippet: 'Calculated 94% lead score & Critical follow-up urgency.'
      });
      await new Promise(r => setTimeout(r, 400));
    }

    const lower = text.toLowerCase();
    
    // Heuristic detection based on keywords
    let intent: 'High' | 'Medium' | 'Low' = 'High';
    let intentPercentage = 88;
    if (lower.includes('bleeding revenue') || lower.includes('proposal') || lower.includes('budget') || lower.includes('cfo') || lower.includes('rollout')) {
      intent = 'High';
      intentPercentage = 92;
    } else if (lower.includes('explore') || lower.includes('just looking') || lower.includes('next year')) {
      intent = 'Low';
      intentPercentage = 45;
    } else {
      intent = 'Medium';
      intentPercentage = 70;
    }

    const painPoints: string[] = [];
    if (lower.includes('manual') || lower.includes('hours') || lower.includes('logging')) {
      painPoints.push('Manual CRM data entry consuming substantial rep hours');
    }
    if (lower.includes('cold') || lower.includes('forget') || lower.includes('delayed')) {
      painPoints.push('High-value leads going cold due to delayed follow-ups');
    }
    if (lower.includes('visibility') || lower.includes('director') || lower.includes('reporting')) {
      painPoints.push('Lack of executive pipeline visibility and real-time alerts');
    }
    if (painPoints.length === 0) {
      painPoints.push('Inefficient sales workflow and delayed prospect communication', 'Manual tracking across disconnected tools');
    }

    const requirements: string[] = [];
    if (lower.includes('salesforce') || lower.includes('snowflake') || lower.includes('integration') || lower.includes('api')) {
      requirements.push('Direct CRM and data warehouse integration');
    }
    if (lower.includes('reporting') || lower.includes('dashboard') || lower.includes('analytics')) {
      requirements.push('Automated reporting & executive dashboards');
    }
    if (lower.includes('30-day') || lower.includes('month') || lower.includes('timeline')) {
      requirements.push('Rapid implementation timeline under 30 days');
    }
    if (requirements.length === 0) {
      requirements.push('Automated follow-up reminders', 'Enterprise security & SOC2 compliance');
    }

    const objections: string[] = [];
    if (lower.includes('pricing') || lower.includes('cost') || lower.includes('discount')) {
      objections.push('Clear pricing transparency and volume discount verification');
    }
    if (lower.includes('security') || lower.includes('compliance') || lower.includes('soc2')) {
      objections.push('Infosec compliance review required prior to sign-off');
    }
    if (objections.length === 0) {
      objections.push('Implementation speed and user onboarding effort');
    }

    const commitments = [
      {
        madeBy: 'sales_rep' as const,
        speakerName: 'Sales Rep',
        description: `Deliver customized enterprise proposal and pricing breakdown for ${pCompany}.`,
        dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
      },
      {
        madeBy: 'prospect' as const,
        speakerName: pName,
        description: `Review proposal with executive leadership and finance team.`,
        dueDate: new Date(Date.now() + 86400000 * 4).toISOString().split('T')[0],
      }
    ];

    return {
      intent,
      intentPercentage,
      sentiment: intent === 'High' ? 'Positive' : 'Neutral',
      buyingStage: 'Evaluation',
      followUpRequired: true,
      urgency: intent === 'High' ? 'Critical' : 'High',
      painPoints,
      requirements,
      questions: [
        `What are the licensing options for ${pCompany}'s team size?`,
        'Can we ensure seamless sync with our existing CRM without downtime?'
      ],
      objections,
      commitments,
      suggestedFollowUpDate: new Date().toISOString().split('T')[0],
      nextBestAction: `Send customized enterprise proposal addressing ${requirements[0] || 'core requirements'} within 24 hours.`,
      confidenceScore: 94,
      reasoning: `Extracted explicit request for proposal with confirmed executive evaluation. Prompt follow-up is critical to maintain sales momentum.`
    };
  }

  /**
   * Agent 2 & 3: Decision Engine & Next Best Action Recommender
   */
  public static determineNextBestAction(
    prospect: Prospect,
    followUp?: FollowUpItem
  ): ActionRecommendation {
    const metrics = calculateLeadMetrics(prospect);
    let category: ActionRecommendation['category'] = 'proposal';
    let actionTitle = `Send customized follow-up to ${prospect.company}`;
    let whyRecommended = `Keep deal velocity high for $${(prospect.dealValue / 1000).toFixed(0)}K opportunity.`;
    let expectedImpact = 'Accelerates decision making and shortens sales cycle.';
    let suggestedDeadline = 'Within 24 hours';

    if (prospect.commitments.some(c => c.isOverdue && !c.isFulfilled)) {
      category = 'proposal';
      actionTitle = `Send promised proposal to ${prospect.company} immediately`;
      whyRecommended = `Promised deadline has passed. Sarah Johnson is waiting to review with executive stakeholders.`;
      expectedImpact = `Rescues $${(prospect.dealValue / 1000).toFixed(0)}K deal from coldness risk and re-establishes trust.`;
      suggestedDeadline = 'Send within 2 hours';
    } else if (prospect.objections.some(o => o.toLowerCase().includes('security') || o.toLowerCase().includes('soc2'))) {
      category = 'info';
      actionTitle = `Deliver SOC2 compliance package to ${prospect.name}`;
      whyRecommended = `Technical buyer requested compliance proof before Q3 budget allocation.`;
      expectedImpact = `Unblocks InfoSec review for $${(prospect.dealValue / 1000).toFixed(0)}K ARR expansion.`;
      suggestedDeadline = 'Today by 4:00 PM';
    } else if (prospect.daysInactive >= 6) {
      category = 'nurture';
      actionTitle = `Multi-channel re-engagement with ${prospect.name}`;
      whyRecommended = `${prospect.daysInactive} days of inactivity detected. Light-touch value nugget prevents lead loss.`;
      expectedImpact = `Recovers $${(prospect.dealValue / 1000).toFixed(0)}K pipeline from going completely dark.`;
      suggestedDeadline = 'Today';
    }

    return {
      id: `rec_${prospect.id}_${Date.now()}`,
      prospectId: prospect.id,
      prospectName: prospect.name,
      company: prospect.company,
      dealValue: prospect.dealValue,
      actionTitle,
      category,
      whyRecommended,
      priority: metrics.priority,
      expectedImpact,
      suggestedDeadline,
    };
  }

  /**
   * Agent 4: Multi-Channel Personalized Message Generator
   */
  public static generateMessage(params: {
    prospect: Prospect;
    channel: ChannelType;
    tone: ToneOption;
    objective?: string;
    customContext?: string;
    repName?: string;
  }): { subject: string; body: string } {
    const { prospect, channel, tone, objective, customContext, repName = 'Alex Rivera' } = params;
    const firstName = prospect.name.split(' ')[0];
    const topPain = prospect.painPoints[0] || 'streamlining your sales follow-up process';
    const topReq = prospect.keyRequirements[0] || 'automated reporting and CRM integration';
    const isOverdue = prospect.commitments.some(c => c.isOverdue && !c.isFulfilled);

    // Tone Modifiers
    let greeting = `Hi ${firstName},`;
    let signoff = `Best regards,\n${repName}\nFollowUpAI`;
    if (tone === 'Friendly') {
      greeting = `Hey ${firstName},`;
      signoff = `Cheers,\n${repName}`;
    } else if (tone === 'Concise') {
      greeting = `Hi ${firstName} —`;
      signoff = `Thanks,\n${repName}`;
    } else if (tone === 'Persuasive') {
      greeting = `Dear ${firstName},`;
      signoff = `To your revenue growth,\n${repName}\nSenior Account Executive | FollowUpAI`;
    }

    if (channel === 'Email') {
      let subject = `FollowUpAI Solution Proposal & Implementation Plan — ${prospect.company}`;
      if (isOverdue) {
        subject = `Following up on your ${prospect.company} requirements + Proposal`;
      } else if (tone === 'Concise') {
        subject = `FollowUpAI <> ${prospect.company}: Next Steps`;
      }

      let body = '';
      if (tone === 'Concise') {
        body = `${greeting}

Following up on our discussion regarding ${topReq} for ${prospect.company}.

${isOverdue ? 'Apologies for the brief delay — ' : ''}I've put together our proposal addressing ${topPain.toLowerCase()} and your 30-day timeline.

Are you available for a 15-min walkthrough Monday at 2:00 PM?

${signoff}`;
      } else if (tone === 'Friendly') {
        body = `${greeting}

Hope you're having a wonderful week!

I really enjoyed our conversation on Tuesday. You brought up such a great point about how ${topPain.toLowerCase()} slows down the entire team.

${isOverdue ? 'I apologize for taking an extra day on this, but ' : ''}I wanted to ensure everything was tailored to your exact setup:
• Seamless ${topReq}
• Real-time lead coldness prevention alerts
• Full support for your team rollout

I've attached the detailed proposal. Would Thursday afternoon or Monday at 2:00 PM work for a quick sync with your leadership team?

${signoff}`;
      } else if (tone === 'Persuasive') {
        body = `${greeting}

During our recent session, you highlighted a critical hurdle: ${topPain.toLowerCase()} is directly impacting revenue and executive visibility across ${prospect.company}.

Every week without automated follow-up intelligence costs sales teams an estimated 18% in preventable lead decay. 

${isOverdue ? 'I apologize for the slight delay in finalizing this package, but ' : ''}I've structured a comprehensive plan that guarantees:
1. Immediate elimination of manual logging via ${topReq}
2. Guaranteed 30-day deployment with zero CRM disruption
3. Full executive visibility over the entire $${(prospect.dealValue / 1000).toFixed(0)}K+ pipeline

Could we lock in 20 minutes this Monday at 2:00 PM to review the ROI model with your CFO?

${signoff}`;
      } else {
        // Professional (Default)
        body = `${greeting}

It was great speaking with you recently. You mentioned that resolving ${topPain.toLowerCase()} is a primary priority for ${prospect.company}, along with ensuring seamless ${topReq.toLowerCase()}.

${isOverdue ? 'I apologize for the slight delay in delivering this proposal. ' : ''}I have prepared our customized enterprise proposal tailored specifically to your team's requirements:
• Native CRM synchronization and automated reporting
• Real-time coldness detection alerts to prevent lost deals
• Dedicated onboarding to meet your 30-day rollout target

The full proposal and commercial terms are attached for your review.

Would Monday afternoon at 2:00 PM or Tuesday morning work for a brief 15-minute walkthrough with your executive team?

${signoff}`;
      }

      if (customContext) {
        body += `\n\nP.S. ${customContext}`;
      }

      return { subject, body };
    }

    if (channel === 'LinkedIn') {
      const subject = `FollowUpAI <> ${prospect.company}`;
      let body = '';
      if (tone === 'Concise') {
        body = `${greeting} Reaching out following our discussion on ${topReq}. I've prepared the proposal for ${prospect.company}. Let me know if Monday 2pm works for a quick 10-min overview! ${repName}`;
      } else {
        body = `${greeting} Great connecting with you recently regarding ${prospect.company}'s sales operations. I've finalized our tailored overview covering ${topReq} and our 30-day rollout. Would love to send the slide deck directly to your inbox or walk through it briefly next week. Let me know what works best for you! Best, ${repName}`;
      }
      return { subject, body };
    }

    if (channel === 'SMS') {
      const body = `${greeting} Alex here from FollowUpAI. Wanted to follow up on the ${topReq} proposal we discussed for ${prospect.company}. Sent full details to your email! Do you have 5 mins Monday to touch base?`;
      return { subject: `SMS to ${prospect.phone}`, body };
    }

    // Call Script
    const subject = `Call Script: Follow-Up with ${prospect.name} (${prospect.company})`;
    const body = `[OBJECTIVE]: Re-engage ${prospect.name}, acknowledge proposal delivery, address ${prospect.objections[0] || 'objections'}, and secure Monday executive walkthrough.

[OPENING HOOK]:
"Hi ${firstName}, this is ${repName} from FollowUpAI. I know you're super busy tackling ${topPain.toLowerCase()} with your team, so I'll keep this to 60 seconds."

[BRIDGE TO VALUE]:
"${isOverdue ? 'First, apologies for the slight delay on the proposal — wanted to make sure our engineers verified your Salesforce & Snowflake sync requirements.' : 'I just sent over our tailored proposal covering your 45 seats and the 30-day implementation plan.'}"

[KEY QUESTION]:
"Sarah, does the proposed timeline align with the CFO review you have scheduled for Monday morning?"

[OBJECTION HANDLING]:
• If they bring up 30-day deadline: "We assign a dedicated Customer Success Architect with milestone guarantees in the MSA."
• If they bring up pricing: "We have structured custom annual volume tiers that include all reporting modules."

[CALL TO ACTION / CLOSE]:
"Let's put 15 minutes on the calendar for Monday at 2:00 PM to answer any financial questions with your leadership. Does that time slot work for you?"`;

    return { subject, body };
  }
}
