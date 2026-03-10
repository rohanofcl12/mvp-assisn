import React from 'react';

const LeadCard = ({ lead }) => {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('leadId', lead.id);
  };

  const sourceColors = {
    Referral: 'bg-purple-100 text-purple-800',
    Website: 'bg-blue-100 text-blue-800',
    Facebook: 'bg-indigo-100 text-indigo-800',
    Other: 'bg-gray-100 text-gray-800',
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="bg-white p-4 rounded shadow cursor-move hover:shadow-md transition-shadow"
    >
      <div className="font-semibold text-gray-900">{lead.name}</div>
      <div className="text-sm text-gray-500">{lead.phone}</div>
      <div className="mt-2 flex justify-between items-center">
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${sourceColors[lead.source] || 'bg-gray-100'}`}>
          {lead.source}
        </span>
        <span className="text-sm font-medium text-gray-700">{lead.score}</span>
      </div>
      {lead.assigned_agent && (
        <div className="mt-2 text-xs text-gray-500">Agent: {lead.assigned_agent.name}</div>
      )}
    </div>
  );
};

export default LeadCard;
