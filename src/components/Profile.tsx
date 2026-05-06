import React, { useState, useEffect } from 'react';
import { useCRM } from '../store/CRMContext';
import { User, Mail, Phone, Briefcase, Shield, Save, X, AlertTriangle } from 'lucide-react';

export const Profile = () => {
  const { currentUser, updateCurrentUser } = useCRM();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    departamento: ''
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        nombre: currentUser.nombre,
        email: currentUser.email,
        telefono: currentUser.telefono,
        departamento: currentUser.departamento
      });
    }
  }, [currentUser]);

  if (!currentUser) return <div>Loading...</div>;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateCurrentUser(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      nombre: currentUser.nombre,
      email: currentUser.email,
      telefono: currentUser.telefono,
      departamento: currentUser.departamento
    });
    setIsEditing(false);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Mi Perfil</h1>

      <div style={{ background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', padding: '2rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
          <div style={{ width: 100, height: 100, borderRadius: '50%', backgroundColor: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 'bold' }}>
            {currentUser.nombre.charAt(0)}
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{currentUser.nombre}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
              <Shield size={16} />
              <span>{currentUser.rol}</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Nombre Completo</label>
            {isEditing ? (
              <input name="nombre" value={formData.nombre} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }} />
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', background: '#f9fafb', borderRadius: 'var(--radius-md)' }}>
                <User size={18} color="var(--text-secondary)" />
                <span>{currentUser.nombre}</span>
              </div>
            )}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Correo Electrónico</label>
            {isEditing ? (
              <input name="email" value={formData.email} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }} />
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', background: '#f9fafb', borderRadius: 'var(--radius-md)' }}>
                <Mail size={18} color="var(--text-secondary)" />
                <span>{currentUser.email}</span>
              </div>
            )}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Teléfono</label>
            {isEditing ? (
              <input name="telefono" value={formData.telefono} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }} />
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', background: '#f9fafb', borderRadius: 'var(--radius-md)' }}>
                <Phone size={18} color="var(--text-secondary)" />
                <span>{currentUser.telefono}</span>
              </div>
            )}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Departamento</label>
            {isEditing ? (
              <input name="departamento" value={formData.departamento} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }} />
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', background: '#f9fafb', borderRadius: 'var(--radius-md)' }}>
                <Briefcase size={18} color="var(--text-secondary)" />
                <span>{currentUser.departamento}</span>
              </div>
            )}
          </div>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          {isEditing ? (
            <>
              <button onClick={handleCancel} style={{ padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <X size={18} /> Cancelar
              </button>
              <button onClick={handleSave} style={{ padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', border: 'none', background: 'var(--primary-color)', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Save size={18} /> Guardar
              </button>
            </>
          ) : (
            <button onClick={() => setIsEditing(true)} style={{ padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', border: 'none', background: 'var(--primary-color)', color: 'white', cursor: 'pointer' }}>
              Editar Perfil
            </button>
          )}
        </div>
      </div>

      <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
        <h3 style={{ color: 'var(--danger-color)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1.25rem' }}>
          <AlertTriangle size={20} /> Zona de Peligro
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Al desactivar tu cuenta, perderás acceso al CRM y tus datos serán archivados según la política de retención de la empresa.
        </p>
        <button 
          onClick={() => {
            if(window.confirm("¿Estás seguro de que deseas desactivar tu cuenta? Esta acción requiere aprobación del administrador.")) {
              alert("Solicitud de desactivación enviada al administrador del sistema.");
            }
          }}
          style={{ padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', border: 'none', background: 'var(--danger-color)', color: 'white', cursor: 'pointer', fontWeight: 600 }}
        >
          Desactivar Cuenta
        </button>
      </div>
    </div>
  );
};
