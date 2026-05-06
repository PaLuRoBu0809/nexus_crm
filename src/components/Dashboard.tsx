import { useState, useMemo } from 'react';
import { useCRM } from '../store/CRMContext';
import { DollarSign, BarChart3, TrendingUp, Filter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const STAGES = ['Todas', 'Prospección', 'Propuesta', 'Negociación', 'Ganada', 'Perdida'];

export const Dashboard = () => {
  const { opportunities } = useCRM();
  const [selectedStage, setSelectedStage] = useState<string>('Todas');

  const filteredOpportunities = useMemo(() => {
    if (selectedStage === 'Todas') return opportunities;
    return opportunities.filter(opp => opp.etapa === selectedStage);
  }, [opportunities, selectedStage]);

  const { totalRevenue, pipelineTotal, winRate } = useMemo(() => {
    const wonOpportunities = filteredOpportunities.filter(o => o.etapa === 'Ganada');
    const closedOpportunities = filteredOpportunities.filter(o => o.etapa === 'Ganada' || o.etapa === 'Perdida');
    
    const totalRevenue = wonOpportunities.reduce((sum, opp) => sum + opp.monto, 0);
    const pipelineTotal = filteredOpportunities.filter(o => o.etapa !== 'Ganada' && o.etapa !== 'Perdida').reduce((sum, opp) => sum + opp.monto, 0);
    const winRate = closedOpportunities.length > 0 ? (wonOpportunities.length / closedOpportunities.length) * 100 : 0;

    return { totalRevenue, pipelineTotal, winRate };
  }, [filteredOpportunities]);

  // Aggregate pipeline by stage
  const stageData = useMemo(() => {
    return filteredOpportunities.reduce((acc, opp) => {
      const existing = acc.find(item => item.name === opp.etapa);
      if (existing) {
        existing.value += opp.monto;
      } else {
        acc.push({ name: opp.etapa, value: opp.monto });
      }
      return acc;
    }, [] as { name: string, value: number }[]);
  }, [filteredOpportunities]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Dashboard Overview</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Filter size={20} color="var(--text-secondary)" />
          <select 
            value={selectedStage} 
            onChange={(e) => setSelectedStage(e.target.value)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              fontSize: '0.875rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            {STAGES.map(stage => (
              <option key={stage} value={stage}>{stage}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon success">
            <DollarSign size={24} />
          </div>
          <div className="kpi-info">
            <h3>Total Revenue (Ganadas)</h3>
            <p>${totalRevenue.toLocaleString()}</p>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon warning">
            <BarChart3 size={24} />
          </div>
          <div className="kpi-info">
            <h3>Pipeline Total (Activas)</h3>
            <p>${pipelineTotal.toLocaleString()}</p>
          </div>
        </div>
        
        <div className="kpi-card">
          <div className="kpi-icon">
            <TrendingUp size={24} />
          </div>
          <div className="kpi-info">
            <h3>Win Rate</h3>
            <p>{winRate.toFixed(1)}%</p>
          </div>
        </div>
      </div>

      <div className="table-container" style={{ padding: '1.5rem', marginBottom: '0' }}>
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>Valor del Pipeline por Etapa</h2>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stageData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
              <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} cursor={{ fill: '#f3f4f6' }} />
              <Bar dataKey="value" fill="var(--primary-color)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

