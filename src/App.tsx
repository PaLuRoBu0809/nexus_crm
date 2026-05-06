import { useState } from 'react';
import { CRMProvider } from './store/CRMContext';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { Dashboard } from './components/Dashboard';
import { LeadsTable } from './components/LeadsTable';
import { OpportunitiesKanban } from './components/OpportunitiesKanban';
import { Profile } from './components/Profile';
import { Settings } from './components/Settings';
import { Notifications } from './components/Notifications';
import { Chatbot } from './components/Chatbot';

export type ViewType = 'dashboard' | 'leads' | 'kanban' | 'profile' | 'settings' | 'notifications';

function App() {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');

  return (
    <CRMProvider>
      <div className="app-container">
        <Sidebar activeView={activeView} setActiveView={setActiveView} />
        <div className="main-content">
          <Topbar setActiveView={setActiveView} />
          <div className="page-content">
            {activeView === 'dashboard' && <Dashboard />}
            {activeView === 'leads' && <LeadsTable />}
            {activeView === 'kanban' && <OpportunitiesKanban />}
            {activeView === 'profile' && <Profile />}
            {activeView === 'settings' && <Settings />}
            {activeView === 'notifications' && <Notifications />}
          </div>
        </div>
        <Chatbot />
      </div>
    </CRMProvider>
  );
}

export default App;
