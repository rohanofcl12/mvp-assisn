import React, { useRef } from 'react';
import LeadCard from './LeadCard';

const StageColumn = ({ stage, leads, onDrop, refetch }) => {
  const columnRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const leadId = e.dataTransfer.getData('leadId');
    if (leadId) {
      onDrop(leadId, stage.key);
    }
  };

  const stageColors = {
    NEW: 'bg-gray-100',
    CONTACTED: 'bg-blue-100',
    VISIT_SCHEDULED: 'bg-yellow-100',
    VISIT_DONE: 'bg-green-100',
    CLOSED: 'bg-green-200',
    LOST: 'bg-red-100',
  };

  return (
    <div
      ref={columnRef}
      className={`flex-1 min-w-64 p-4 rounded-lg ${stageColors[stage.key] || 'bg-gray-100'}`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <h3 className="font-bold text-lg mb-4">{stage.label} ({leads.length})</h3>
      <div className="space-y-3">
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} />
        ))}
      </div>
    </div>
  );
};

export default StageColumn;
