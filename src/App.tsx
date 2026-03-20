import React, { useState } from 'react';
import Layout from './components/Layout';
import CopilotHome from './pages/CopilotHome';
import ChatStream from './pages/ChatStream';
import SDFulfillment from './pages/SDFulfillment';
import ActionCenter from './pages/ActionCenter';
import GlobalTeam from './pages/GlobalTeam';
import OperationsTimeline from './pages/OperationsTimeline';
import InsightsCompliance from './pages/InsightsCompliance';
import FloatingChatbar from './components/FloatingChatbar';
import ArtifactsBoard from './components/ArtifactsBoard';

export interface ExtractedData {
  serviceModule?: string;
  location?: string;
  project?: string;
  candidateName?: string;
  salary?: string;
  visaStatus?: string;
  remarks?: string;
  status?: 'draft' | 'ready' | 'reviewing' | 'readyToAssign' | 'assigned';
  visaIssue?: boolean;
}

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'chat'>('home');
  const [activeMenu, setActiveMenu] = useState('home');
  const [currentRole, setCurrentRole] = useState<'client' | 'sd'>('client');
  const [initialIntent, setInitialIntent] = useState('');
  const [extractedData, setExtractedData] = useState<ExtractedData>({});

  const handleStartConversation = (intent: string) => {
    setInitialIntent(intent);
    setCurrentView('chat');
    setActiveMenu(''); // Clear menu highlight when in chat
    setExtractedData({}); // Reset data
  };

  const handleMenuSelect = (menuId: string) => {
    setActiveMenu(menuId);
    if (['home', 'action', 'team', 'ops', 'insights'].includes(menuId)) {
      setCurrentView('home'); 
    }
  };

  const handleRoleToggle = () => {
    const nextRole = currentRole === 'client' ? 'sd' : 'client';
    setCurrentRole(nextRole);
    setExtractedData({});
    setCurrentView(nextRole === 'sd' ? 'chat' : 'home'); // Auto enter chat/fulfillment mode for SD demo
    setActiveMenu(nextRole === 'sd' ? 'intervention' : 'home');
  };

  const rightRail = (currentView === 'chat') ? (
    <div className="w-[460px] h-full">
      <ArtifactsBoard currentRole={currentRole as any} extractedData={extractedData} />
    </div>
  ) : null;

  return (
    <Layout 
      rightRail={rightRail} 
      role={currentRole} 
      onRoleToggle={handleRoleToggle}
      activeMenu={activeMenu}
      onMenuSelect={handleMenuSelect}
    >
      {currentView === 'home' ? (
        <div className="relative h-full w-full flex flex-col">
          <div className="flex-1 overflow-y-auto pb-32">
            {activeMenu === 'action' ? (
              <ActionCenter />
            ) : activeMenu === 'team' ? (
              <GlobalTeam />
            ) : activeMenu === 'ops' ? (
              <OperationsTimeline />
            ) : activeMenu === 'insights' ? (
              <InsightsCompliance />
            ) : (
              <CopilotHome onStartConversation={handleStartConversation} />
            )}
          </div>
          <FloatingChatbar onSend={handleStartConversation} />
        </div>
      ) : (
        currentRole === 'client' ? (
          <ChatStream 
            initialIntent={initialIntent} 
            onUpdateData={(data) => setExtractedData(prev => ({ ...prev, ...data }))} 
          />
        ) : (
          <SDFulfillment 
            onUpdateData={(data) => setExtractedData(prev => ({ ...prev, ...data }))} 
          />
        )
      )}
    </Layout>
  );
}

export default App;
