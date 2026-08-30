import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Prospect, 
  FollowUpItem, 
  ActionRecommendation, 
  Conversation, 
  NotificationItem, 
  SalesInsight, 
  ActivityItem, 
  GeneratedMessage, 
  SalesRep, 
  ActiveView 
} from '../types';
import { 
  INITIAL_PROSPECTS, 
  INITIAL_FOLLOW_UPS, 
  INITIAL_ACTION_RECOMMENDATIONS, 
  INITIAL_CONVERSATIONS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_INSIGHTS, 
  INITIAL_ACTIVITIES, 
  INITIAL_DRAFTS, 
  CURRENT_SALES_REP,
  SALES_REPS
} from '../data/mockData';

interface AppContextType {
  activeView: ActiveView;
  selectedProspectId: string | null;
  prospects: Prospect[];
  followUps: FollowUpItem[];
  recommendations: ActionRecommendation[];
  conversations: Conversation[];
  notifications: NotificationItem[];
  drafts: GeneratedMessage[];
  activities: ActivityItem[];
  insights: SalesInsight[];
  currentRep: SalesRep;
  searchQuery: string;
  demoScenarioActive: boolean;
  demoStep: number;
  quickSendModalOpen: boolean;
  quickSendTarget: FollowUpItem | null;
  
  // Navigation & Selection
  navigate: (view: ActiveView, prospectId?: string) => void;
  setSelectedProspectId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  switchRep: (repId: string) => void;

  // Actions
  markFollowUpComplete: (id: string) => void;
  snoozeFollowUp: (id: string, days?: number) => void;
  rescheduleFollowUp: (id: string, newDate: string) => void;
  saveDraft: (draft: GeneratedMessage) => void;
  sendMessage: (draft: GeneratedMessage) => void;
  addConversation: (conv: Conversation) => void;
  updateProspect: (prospect: Prospect) => void;
  executeRecommendation: (recId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  openQuickSend: (item: FollowUpItem) => void;
  closeQuickSend: () => void;

  // Guided Demo Scenario
  startDemoScenario: () => void;
  nextDemoStep: () => void;
  resetDemoScenario: () => void;
  resetToDefaultData: () => void;

  // Computed KPI Metrics
  kpis: {
    activeProspects: number;
    followUpsDueToday: number;
    overdueCount: number;
    highIntentCount: number;
    pipelineAtRisk: number;
    completionRate: number;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'followup_ai_state_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [selectedProspectId, setSelectedProspectId] = useState<string | null>('prospect_sarah_acme');
  const [prospects, setProspects] = useState<Prospect[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_prospects');
    return saved ? JSON.parse(saved) : INITIAL_PROSPECTS;
  });
  const [followUps, setFollowUps] = useState<FollowUpItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_followups');
    return saved ? JSON.parse(saved) : INITIAL_FOLLOW_UPS;
  });
  const [recommendations, setRecommendations] = useState<ActionRecommendation[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_recommendations');
    return saved ? JSON.parse(saved) : INITIAL_ACTION_RECOMMENDATIONS;
  });
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_conversations');
    return saved ? JSON.parse(saved) : INITIAL_CONVERSATIONS;
  });
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });
  const [drafts, setDrafts] = useState<GeneratedMessage[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_drafts');
    return saved ? JSON.parse(saved) : INITIAL_DRAFTS;
  });
  const [activities, setActivities] = useState<ActivityItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY + '_activities');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
  });
  const [insights, setInsights] = useState<SalesInsight[]>(INITIAL_INSIGHTS);
  const [currentRep, setCurrentRep] = useState<SalesRep>(CURRENT_SALES_REP);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Quick Send Modal State
  const [quickSendModalOpen, setQuickSendModalOpen] = useState(false);
  const [quickSendTarget, setQuickSendTarget] = useState<FollowUpItem | null>(null);

  // Demo Walkthrough Mode
  const [demoScenarioActive, setDemoScenarioActive] = useState<boolean>(false);
  const [demoStep, setDemoStep] = useState<number>(0);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY + '_prospects', JSON.stringify(prospects));
    localStorage.setItem(STORAGE_KEY + '_followups', JSON.stringify(followUps));
    localStorage.setItem(STORAGE_KEY + '_recommendations', JSON.stringify(recommendations));
    localStorage.setItem(STORAGE_KEY + '_conversations', JSON.stringify(conversations));
    localStorage.setItem(STORAGE_KEY + '_notifications', JSON.stringify(notifications));
    localStorage.setItem(STORAGE_KEY + '_drafts', JSON.stringify(drafts));
    localStorage.setItem(STORAGE_KEY + '_activities', JSON.stringify(activities));
  }, [prospects, followUps, recommendations, conversations, notifications, drafts, activities]);

  // Navigate helper
  const navigate = (view: ActiveView, prospectId?: string) => {
    if (prospectId) {
      setSelectedProspectId(prospectId);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchRep = (repId: string) => {
    const found = SALES_REPS.find(r => r.id === repId);
    if (found) {
      setCurrentRep(found);
    }
  };

  const openQuickSend = (item: FollowUpItem) => {
    setQuickSendTarget(item);
    setQuickSendModalOpen(true);
  };

  const closeQuickSend = () => {
    setQuickSendModalOpen(false);
    setQuickSendTarget(null);
  };

  const markFollowUpComplete = (id: string) => {
    const item = followUps.find(f => f.id === id);
    if (!item) return;

    // Trigger celebratory confetti for positive action
    confetti({
      particleCount: 75,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#0c8ee9', '#10b981', '#6366f1', '#f59e0b']
    });

    setFollowUps(prev => prev.map(f => {
      if (f.id === id) {
        return {
          ...f,
          status: 'Completed',
          completedAt: new Date().toISOString(),
        };
      }
      return f;
    }));

    // Update prospect risk & fulfilled commitments
    setProspects(prev => prev.map(p => {
      if (p.id === item.prospectId) {
        return {
          ...p,
          riskOfColdness: Math.max(15, p.riskOfColdness - 50),
          riskLevel: 'Low',
          lastContactDate: new Date().toISOString().split('T')[0],
          daysInactive: 0,
          commitments: p.commitments.map(c => ({
            ...c,
            isFulfilled: true,
            isOverdue: false,
            fulfilledAt: new Date().toISOString()
          }))
        };
      }
      return p;
    }));

    // Log Activity
    const newActivity: ActivityItem = {
      id: `act_${Date.now()}`,
      type: 'follow_up_completed',
      title: 'Follow-Up Completed',
      description: `Follow-up marked complete for ${item.prospectName} (${item.company}) — pipeline risk lowered.`,
      prospectName: item.prospectName,
      company: item.company,
      timestamp: 'Just now',
      actor: currentRep.name
    };
    setActivities(prev => [newActivity, ...prev]);

    // Add success notification
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: 'Follow-Up Completed',
      message: `Great job! You followed up with ${item.prospectName} at ${item.company} ($${(item.dealValue / 1000).toFixed(0)}K).`,
      type: 'success',
      timestamp: 'Just now',
      read: false,
      linkToView: 'dashboard',
      prospectId: item.prospectId,
      dealValue: item.dealValue
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const snoozeFollowUp = (id: string, days: number = 2) => {
    const futureDate = new Date(Date.now() + days * 86400000).toISOString().split('T')[0];
    setFollowUps(prev => prev.map(f => {
      if (f.id === id) {
        return {
          ...f,
          status: 'Snoozed',
          snoozedUntil: futureDate,
          dueDate: futureDate
        };
      }
      return f;
    }));
  };

  const rescheduleFollowUp = (id: string, newDate: string) => {
    setFollowUps(prev => prev.map(f => {
      if (f.id === id) {
        return {
          ...f,
          status: 'Upcoming',
          dueDate: newDate,
        };
      }
      return f;
    }));
  };

  const saveDraft = (draft: GeneratedMessage) => {
    setDrafts(prev => {
      const existing = prev.findIndex(d => d.id === draft.id);
      if (existing >= 0) {
        const copy = [...prev];
        copy[existing] = draft;
        return copy;
      }
      return [draft, ...prev];
    });
  };

  const sendMessage = (draft: GeneratedMessage) => {
    // Save draft as sent
    const updatedDraft: GeneratedMessage = {
      ...draft,
      status: 'sent',
      sentAt: new Date().toISOString()
    };
    saveDraft(updatedDraft);

    // If there's an active follow-up for this prospect, mark it complete
    const relatedFollowUp = followUps.find(f => f.prospectId === draft.prospectId && f.status !== 'Completed');
    if (relatedFollowUp) {
      markFollowUpComplete(relatedFollowUp.id);
    }

    // Log Activity
    const newActivity: ActivityItem = {
      id: `act_${Date.now()}`,
      type: 'message_sent',
      title: `${draft.channel} Delivered`,
      description: `Sent personalized ${draft.tone.toLowerCase()} ${draft.channel.toLowerCase()} to ${draft.prospectName} (${draft.company}).`,
      prospectName: draft.prospectName,
      company: draft.company,
      timestamp: 'Just now',
      actor: currentRep.name
    };
    setActivities(prev => [newActivity, ...prev]);

    closeQuickSend();
  };

  const addConversation = (conv: Conversation) => {
    setConversations(prev => [conv, ...prev]);

    // Check if prospect exists, otherwise create
    let existingProspect = prospects.find(p => p.id === conv.prospectId);
    if (existingProspect) {
      setProspects(prev => prev.map(p => {
        if (p.id === conv.prospectId) {
          return {
            ...p,
            lastContactDate: conv.date,
            daysInactive: 0,
            intentScore: conv.extractedData.intentPercentage,
            aiSummary: conv.extractedData.reasoning,
            keyRequirements: Array.from(new Set([...p.keyRequirements, ...conv.extractedData.requirements])),
            painPoints: Array.from(new Set([...p.painPoints, ...conv.extractedData.painPoints])),
            objections: Array.from(new Set([...p.objections, ...conv.extractedData.objections])),
          };
        }
        return p;
      }));
    }

    // Add new follow-up item to queue
    const newFollowUp: FollowUpItem = {
      id: `fu_${Date.now()}`,
      prospectId: conv.prospectId,
      prospectName: conv.prospectName,
      company: conv.company,
      position: 'Decision Maker',
      dealValue: existingProspect?.dealValue || 50000,
      priority: conv.extractedData.urgency,
      status: 'Due Today',
      dueDate: conv.extractedData.suggestedFollowUpDate,
      suggestedDeadline: 'Send within 24 hours',
      intentScore: conv.extractedData.intentPercentage,
      riskScore: conv.extractedData.intentPercentage > 80 ? 40 : 65,
      recommendedAction: conv.extractedData.nextBestAction,
      whyRecommended: conv.extractedData.reasoning,
      expectedImpact: 'Maintains sales momentum and executes requested next steps.',
      ownerId: currentRep.id,
      ownerName: currentRep.name,
      lastContactDate: conv.date,
      channelSuggested: 'Email'
    };
    setFollowUps(prev => [newFollowUp, ...prev]);

    // Log Activity
    const newAct: ActivityItem = {
      id: `act_${Date.now()}`,
      type: conv.type === 'call' ? 'call_analyzed' : conv.type === 'email' ? 'email_analyzed' : 'meeting_analyzed',
      title: `${conv.type.toUpperCase()} Analyzed by AI Agent`,
      description: `Extracted intent score ${conv.extractedData.intentPercentage}% and scheduled follow-up for ${conv.prospectName}.`,
      prospectName: conv.prospectName,
      company: conv.company,
      timestamp: 'Just now',
      actor: 'FollowUpAI Intelligence'
    };
    setActivities(prev => [newAct, ...prev]);
  };

  const updateProspect = (updated: Prospect) => {
    setProspects(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const executeRecommendation = (recId: string) => {
    const rec = recommendations.find(r => r.id === recId);
    if (!rec) return;

    setRecommendations(prev => prev.map(r => r.id === recId ? { ...r, isExecuted: true } : r));

    // Navigate to message generator with prospect context
    navigate('generator', rec.prospectId);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Demo Walkthrough Controls
  const startDemoScenario = () => {
    setDemoScenarioActive(true);
    setDemoStep(1);
    setSelectedProspectId('prospect_sarah_acme');
    navigate('dashboard');
  };

  const nextDemoStep = () => {
    if (demoStep === 1) {
      // Step 2: Open Prospect 360
      setDemoStep(2);
      navigate('prospect-detail', 'prospect_sarah_acme');
    } else if (demoStep === 2) {
      // Step 3: Open Conversation Intelligence
      setDemoStep(3);
      navigate('conversations', 'prospect_sarah_acme');
    } else if (demoStep === 3) {
      // Step 4: Open Message Generator
      setDemoStep(4);
      navigate('generator', 'prospect_sarah_acme');
    } else if (demoStep === 4) {
      // Step 5: Complete & Resolve
      const sarahFollowUp = followUps.find(f => f.prospectId === 'prospect_sarah_acme');
      if (sarahFollowUp) {
        markFollowUpComplete(sarahFollowUp.id);
      }
      setDemoStep(5);
      navigate('dashboard');
    } else {
      setDemoScenarioActive(false);
      setDemoStep(0);
    }
  };

  const resetDemoScenario = () => {
    setDemoScenarioActive(false);
    setDemoStep(0);
  };

  const resetToDefaultData = () => {
    setProspects(INITIAL_PROSPECTS);
    setFollowUps(INITIAL_FOLLOW_UPS);
    setRecommendations(INITIAL_ACTION_RECOMMENDATIONS);
    setConversations(INITIAL_CONVERSATIONS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setDrafts(INITIAL_DRAFTS);
    setActivities(INITIAL_ACTIVITIES);
    setInsights(INITIAL_INSIGHTS);
    setSelectedProspectId('prospect_sarah_acme');
    setDemoScenarioActive(false);
    setDemoStep(0);
    localStorage.clear();
  };

  // Calculated KPIs
  const activeProspects = prospects.length;
  const followUpsDueToday = followUps.filter(f => f.status === 'Due Today').length;
  const overdueCount = followUps.filter(f => f.status === 'Overdue').length;
  const highIntentCount = prospects.filter(p => p.intentScore >= 85).length;
  const pipelineAtRisk = prospects
    .filter(p => p.riskLevel === 'Critical' || p.riskLevel === 'High')
    .reduce((sum, p) => sum + p.dealValue, 0);
  const completedFollowUps = followUps.filter(f => f.status === 'Completed').length;
  const totalFollowUps = followUps.length;
  const completionRate = totalFollowUps > 0 ? Math.round((completedFollowUps / totalFollowUps) * 100) : 87;

  return (
    <AppContext.Provider
      value={{
        activeView,
        selectedProspectId,
        prospects,
        followUps,
        recommendations,
        conversations,
        notifications,
        drafts,
        activities,
        insights,
        currentRep,
        searchQuery,
        demoScenarioActive,
        demoStep,
        quickSendModalOpen,
        quickSendTarget,
        navigate,
        setSelectedProspectId,
        setSearchQuery,
        switchRep,
        markFollowUpComplete,
        snoozeFollowUp,
        rescheduleFollowUp,
        saveDraft,
        sendMessage,
        addConversation,
        updateProspect,
        executeRecommendation,
        markNotificationRead,
        markAllNotificationsRead,
        openQuickSend,
        closeQuickSend,
        startDemoScenario,
        nextDemoStep,
        resetDemoScenario,
        resetToDefaultData,
        kpis: {
          activeProspects,
          followUpsDueToday,
          overdueCount,
          highIntentCount,
          pipelineAtRisk,
          completionRate: completionRate > 0 ? completionRate : 87
        }
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
