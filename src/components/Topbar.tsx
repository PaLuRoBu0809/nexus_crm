import { useState, useRef, useEffect } from 'react';
import { Bell, Search, Settings, User, LogOut, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { useCRM } from '../store/CRMContext';
import type { ViewType } from '../App';

interface TopbarProps {
  setActiveView?: (view: ViewType) => void;
}

export const Topbar: React.FC<TopbarProps> = ({ setActiveView }) => {
  const { leads, opportunities, accounts, currentUser, notifications, markNotificationAsRead } = useCRM();
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  
  const searchRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) setShowSearch(false);
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) setShowNotifications(false);
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) setShowProfile(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = searchTerm.length > 1 ? [
    ...leads.filter(l => l.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || l.empresa.toLowerCase().includes(searchTerm.toLowerCase())).map(l => ({ ...l, type: 'Prospecto' })),
    ...opportunities.filter(o => o.nombreDelTrato.toLowerCase().includes(searchTerm.toLowerCase())).map(o => ({ ...o, type: 'Oportunidad' })),
    ...accounts.filter(a => a.nombreEmpresa.toLowerCase().includes(searchTerm.toLowerCase())).map(a => ({ ...a, type: 'Cuenta' }))
  ] : [];

  const unreadCount = notifications.filter(n => !n.leida).length;

  const handleNavigation = (view: ViewType) => {
    if (setActiveView) {
      setActiveView(view);
      setShowProfile(false);
      setShowNotifications(false);
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'Success': return <CheckCircle size={16} color="var(--success-color)" />;
      case 'Warning': return <AlertTriangle size={16} color="var(--warning-color)" />;
      case 'Error': return <AlertTriangle size={16} color="var(--danger-color)" />;
      default: return <Info size={16} color="var(--primary-color)" />;
    }
  };

  return (
    <div className="topbar">
      {/* Search Bar */}
      <div className="search-container" ref={searchRef}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: '#f3f4f6', padding: '0.5rem 1rem', borderRadius: '0.5rem', width: '100%' }}>
          <Search size={18} color="#9ca3af" />
          <input 
            type="text" 
            placeholder="Buscar prospectos, cuentas..." 
            style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%' }} 
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowSearch(true);
            }}
            onFocus={() => setShowSearch(true)}
          />
        </div>
        
        {showSearch && searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((result: any, index) => (
              <div key={index} className="search-result-item" onClick={() => {
                alert(`Seleccionaste: ${result.type} - ${result.nombre || result.nombreDelTrato || result.nombreEmpresa}`);
                setShowSearch(false);
                setSearchTerm('');
              }}>
                <div className="result-type">{result.type}</div>
                <div className="result-title">{result.nombre || result.nombreDelTrato || result.nombreEmpresa}</div>
                <div className="result-subtitle">{result.empresa || result.etapa || result.industria}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        {/* Notifications */}
        <div style={{ position: 'relative' }} ref={notificationRef}>
          <div onClick={() => setShowNotifications(!showNotifications)} style={{ cursor: 'pointer' }}>
            <Bell size={20} color="#6b7280" />
            {unreadCount > 0 && (
              <span style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, backgroundColor: 'var(--danger-color)', borderRadius: '50%' }}></span>
            )}
          </div>
          
          {showNotifications && (
            <div className="dropdown-panel">
              <div className="dropdown-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Notificaciones</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary-color)', cursor: 'pointer' }} onClick={() => handleNavigation('notifications')}>
                  Ver todas
                </span>
              </div>
              {notifications.slice(0, 3).map(notif => (
                <div 
                  key={notif.id} 
                  className="dropdown-item" 
                  style={{ background: notif.leida ? 'transparent' : '#f0fdf4' }}
                  onClick={() => markNotificationAsRead(notif.id)}
                >
                  {getNotificationIcon(notif.tipo)}
                  <div>
                    <div style={{ fontWeight: 600 }}>{notif.titulo}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{notif.mensaje}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile / Settings */}
        <div style={{ position: 'relative' }} ref={profileRef}>
          <div 
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
            onClick={() => setShowProfile(!showProfile)}
          >
            <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {currentUser?.nombre.charAt(0) || 'U'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{currentUser?.nombre || 'Usuario'}</span>
              <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{currentUser?.rol || 'Rol'}</span>
            </div>
          </div>

          {showProfile && (
            <div className="dropdown-panel">
              <div className="dropdown-item" onClick={() => handleNavigation('profile')}>
                <User size={18} />
                <span>Mi Perfil</span>
              </div>
              <div className="dropdown-item" onClick={() => handleNavigation('settings')}>
                <Settings size={18} />
                <span>Configuración</span>
              </div>
              <div style={{ borderTop: '1px solid var(--border-color)', margin: '0.5rem 0' }}></div>
              <div className="dropdown-item" style={{ color: 'var(--danger-color)' }} onClick={() => alert("Sesión cerrada")}>
                <LogOut size={18} />
                <span>Cerrar Sesión</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

