import { LayoutDashboard, Users, Kanban, Settings } from 'lucide-react';
import type { ViewType } from '../App';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: ViewType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div style={{ width: 32, height: 32, backgroundColor: 'var(--primary-color)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: 'white', fontWeight: 'bold' }}>C</span>
        </div>
        <span>Nexus CRM</span>
      </div>
      <div className="sidebar-nav">
        <div className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveView('dashboard')}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </div>
        <div className={`nav-item ${activeView === 'leads' ? 'active' : ''}`} onClick={() => setActiveView('leads')}>
          <Users size={20} />
          <span>Leads</span>
        </div>
        <div className={`nav-item ${activeView === 'kanban' ? 'active' : ''}`} onClick={() => setActiveView('kanban')}>
          <Kanban size={20} />
          <span>Pipeline</span>
        </div>
        <div className={`nav-item ${activeView === 'settings' ? 'active' : ''}`} style={{ marginTop: 'auto' }} onClick={() => setActiveView('settings')}>
          <Settings size={20} />
          <span>Configuración</span>
        </div>
      </div>
    </div>
  );
};
