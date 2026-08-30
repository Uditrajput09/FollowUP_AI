import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { DemoBanner } from './components/layout/DemoBanner';
import { QuickSendModal } from './components/common/QuickSendModal';
import { AddConversationModal } from './components/conversation/AddConversationModal';

// Views
import { DashboardView } from './components/dashboard/DashboardView';
import { FollowUpQueueView } from './components/queue/FollowUpQueueView';
import { ProspectListView } from './components/prospect/ProspectListView';
import { ProspectDetailView } from './components/prospect/ProspectDetailView';
import { ConversationAnalysisView } from './components/conversation/ConversationAnalysisView';
import { NextBestActionView } from './components/nextBestAction/NextBestActionView';
import { MessageGeneratorView } from './components/generator/MessageGeneratorView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { MessagesHubView } from './components/messages/MessagesHubView';
import { SettingsView } from './components/settings/SettingsView';

const MainContent: React.FC = () => {
  const { activeView } = useApp();
  const [addModalOpen, setAddModalOpen] = useState(false);

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'queue':
        return <FollowUpQueueView />;
      case 'prospects':
        return <ProspectListView />;
      case 'prospect-detail':
        return <ProspectDetailView />;
      case 'conversations':
        return <ConversationAnalysisView />;
      case 'next-action':
        return <NextBestActionView />;
      case 'generator':
        return <MessageGeneratorView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'messages':
        return <MessagesHubView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 font-sans">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Workspace */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Header */}
        <Header onOpenAddConversation={() => setAddModalOpen(true)} />

        {/* Interactive Guided Demo Scenario Banner */}
        <DemoBanner />

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto pb-12">
            {renderActiveView()}
          </div>
        </main>
      </div>

      {/* Global Modals */}
      <QuickSendModal />
      <AddConversationModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
