import { useState } from 'react';
import { Bell, Shield, Globe, Monitor, Key } from 'lucide-react';

export const Settings = () => {
  const [settings, setSettings] = useState({
    emailNotifs: true,
    pushNotifs: false,
    darkMode: false,
    language: 'es',
    twoFactor: false
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSettings({ ...settings, language: e.target.value });
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Configuración</h1>

      <div style={{ display: 'grid', gap: '2rem' }}>
        
        {/* Preferencias de Sistema */}
        <div style={{ background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.125rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Monitor size={20} color="var(--primary-color)" /> Preferencias del Sistema
          </h2>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
            <div>
              <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Modo Oscuro</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Cambia la apariencia visual de la aplicación.</div>
            </div>
            <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
              <input type="checkbox" checked={settings.darkMode} onChange={() => handleToggle('darkMode')} style={{ opacity: 0, width: 0, height: 0 }} />
              <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: settings.darkMode ? 'var(--primary-color)' : '#ccc', transition: '.4s', borderRadius: '34px' }}>
                <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: settings.darkMode ? '22px' : '3px', bottom: '3px', backgroundColor: 'white', transition: '.4s', borderRadius: '50%' }}></span>
              </span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Globe size={18} color="var(--text-secondary)" />
              <div>
                <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Idioma de la Interfaz</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Selecciona el idioma predeterminado.</div>
              </div>
            </div>
            <select value={settings.language} onChange={handleSelect} style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: '#f9fafb' }}>
              <option value="es">Español</option>
              <option value="en">Inglés</option>
              <option value="pt">Portugués</option>
            </select>
          </div>
        </div>

        {/* Notificaciones */}
        <div style={{ background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.125rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={20} color="var(--primary-color)" /> Notificaciones
          </h2>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
            <div>
              <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Notificaciones por Correo</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Recibe alertas diarias en tu bandeja de entrada.</div>
            </div>
            <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
              <input type="checkbox" checked={settings.emailNotifs} onChange={() => handleToggle('emailNotifs')} style={{ opacity: 0, width: 0, height: 0 }} />
              <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: settings.emailNotifs ? 'var(--primary-color)' : '#ccc', transition: '.4s', borderRadius: '34px' }}>
                <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: settings.emailNotifs ? '22px' : '3px', bottom: '3px', backgroundColor: 'white', transition: '.4s', borderRadius: '50%' }}></span>
              </span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Notificaciones Push</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Muestra alertas en tiempo real en el navegador.</div>
            </div>
            <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
              <input type="checkbox" checked={settings.pushNotifs} onChange={() => handleToggle('pushNotifs')} style={{ opacity: 0, width: 0, height: 0 }} />
              <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: settings.pushNotifs ? 'var(--primary-color)' : '#ccc', transition: '.4s', borderRadius: '34px' }}>
                <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: settings.pushNotifs ? '22px' : '3px', bottom: '3px', backgroundColor: 'white', transition: '.4s', borderRadius: '50%' }}></span>
              </span>
            </label>
          </div>
        </div>

        {/* Seguridad */}
        <div style={{ background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.125rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Shield size={20} color="var(--primary-color)" /> Seguridad de la Cuenta
          </h2>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Key size={18} color="var(--text-secondary)" />
              <div>
                <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Autenticación de Dos Factores (2FA)</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Añade una capa extra de seguridad a tu cuenta.</div>
              </div>
            </div>
            <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
              <input type="checkbox" checked={settings.twoFactor} onChange={() => handleToggle('twoFactor')} style={{ opacity: 0, width: 0, height: 0 }} />
              <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: settings.twoFactor ? 'var(--primary-color)' : '#ccc', transition: '.4s', borderRadius: '34px' }}>
                <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: settings.twoFactor ? '22px' : '3px', bottom: '3px', backgroundColor: 'white', transition: '.4s', borderRadius: '50%' }}></span>
              </span>
            </label>
          </div>
          
          <div>
            <button style={{ padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: 'white', cursor: 'pointer', fontWeight: 600 }}>
              Cambiar Contraseña
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
