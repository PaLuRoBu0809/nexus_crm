import { useCRM } from '../store/CRMContext';

export const LeadsTable = () => {
  const { leads, convertLead } = useCRM();

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Gestión de Leads</h1>
      
      <div className="table-container">
        <div className="table-header">
          <h2>Todos los Prospectos ({leads.length})</h2>
        </div>
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Empresa</th>
              <th>Email</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td style={{ fontWeight: 500 }}>{lead.nombre}</td>
                <td>{lead.empresa}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{lead.email}</td>
                <td>
                  <span className={`badge ${lead.estado}`}>{lead.estado}</span>
                </td>
                <td>
                  <button 
                    className="action-btn"
                    disabled={lead.estado !== 'Calificado'}
                    onClick={() => convertLead(lead.id)}
                  >
                    Convertir
                  </button>
                </td>
              </tr>
            ))}
            {leads.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                  No hay leads disponibles.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
