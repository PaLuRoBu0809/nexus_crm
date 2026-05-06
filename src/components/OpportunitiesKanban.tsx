import { useCRM } from '../store/CRMContext';
import { DndContext, closestCenter, useDroppable, useDraggable } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import type { OpportunityStage, Opportunity } from '../models/CRMModels';

const stages: OpportunityStage[] = ['Prospección', 'Propuesta', 'Negociación', 'Ganada', 'Perdida'];

const KanbanCard = ({ opp }: { opp: Opportunity }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: opp.id,
    data: { opp }
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: 100,
  } : undefined;

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes} className="kanban-card">
      <div className="card-title">{opp.nombreDelTrato}</div>
      <div className="card-amount">${opp.monto.toLocaleString()}</div>
    </div>
  );
};

const KanbanColumn = ({ stage, opportunities }: { stage: OpportunityStage, opportunities: Opportunity[] }) => {
  const { setNodeRef } = useDroppable({
    id: stage,
  });

  return (
    <div ref={setNodeRef} className="kanban-column">
      <div className="column-header">
        {stage} <span className="column-count">{opportunities.length}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flexGrow: 1, minHeight: '100px' }}>
        {opportunities.map(opp => (
          <KanbanCard key={opp.id} opp={opp} />
        ))}
      </div>
    </div>
  );
};

export const OpportunitiesKanban = () => {
  const { opportunities, updateOpportunityStage } = useCRM();

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over) {
      const activeOpp = active.data.current?.opp as Opportunity;
      if (activeOpp && over.id !== activeOpp.etapa) {
        updateOpportunityStage(active.id as string, over.id as OpportunityStage);
      }
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Pipeline de Ventas (Arrastra las tarjetas)</h1>
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="kanban-board">
          {stages.map(stage => (
            <KanbanColumn 
              key={stage} 
              stage={stage} 
              opportunities={opportunities.filter(o => o.etapa === stage)} 
            />
          ))}
        </div>
      </DndContext>
    </div>
  );
};
