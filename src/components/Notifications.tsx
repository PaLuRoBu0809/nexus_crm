import { Bell, CheckCircle, AlertTriangle, Info, Clock, Check } from 'lucide-react';
import { useCRM } from '../store/CRMContext';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

export const Notifications = () => {
  const { notifications, markNotificationAsRead } = useCRM();

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'Success': return <CheckCircle size={24} color="var(--success-color)" />;
      case 'Warning': return <AlertTriangle size={24} color="var(--warning-color)" />;
      case 'Error': return <AlertTriangle size={24} color="var(--danger-color)" />;
      default: return <Info size={24} color="var(--primary-color)" />;
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Bell size={24} /> Centro de Notificaciones
        </h1>
        <button 
          onClick={() => notifications.forEach(n => markNotificationAsRead(n.id))}
          style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}
        >
          <Check size={16} /> Marcar todas como leídas
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {notifications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
            <Bell size={48} style={{ opacity: 0.2, margin: '0 auto 1rem' }} />
            <p>No tienes notificaciones en este momento.</p>
          </div>
        ) : (
          notifications.sort((a, b) => b.fecha.getTime() - a.fecha.getTime()).map((notif) => (
            <div 
              key={notif.id} 
              style={{ 
                background: 'var(--card-bg)', 
                borderRadius: 'var(--radius-lg)', 
                boxShadow: 'var(--shadow-sm)', 
                padding: '1.5rem', 
                display: 'flex', 
                gap: '1.5rem',
                borderLeft: notif.leida ? '4px solid transparent' : '4px solid var(--primary-color)',
                opacity: notif.leida ? 0.7 : 1,
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ marginTop: '0.25rem' }}>
                {getNotificationIcon(notif.tipo)}
              </div>
              <div style={{ flexGrow: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{notif.titulo}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <Clock size={12} />
                    {formatDistanceToNow(notif.fecha, { addSuffix: true, locale: es })}
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: '1.5' }}>{notif.mensaje}</p>
                
                {!notif.leida && (
                  <div style={{ marginTop: '1rem' }}>
                    <button 
                      onClick={() => markNotificationAsRead(notif.id)}
                      style={{ background: 'transparent', border: 'none', color: 'var(--primary-color)', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', padding: 0 }}
                    >
                      Marcar como leída
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
