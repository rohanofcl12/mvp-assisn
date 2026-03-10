import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { getLeads } from '../api';
import StageColumn from './StageColumn';

const PIPELINE_STAGES = [
  { key: 'NEW', label: 'New' },
  { key: 'CONTACTED', label: 'Contacted' },
  { key: 'VISIT_SCHEDULED', label: 'Visit Scheduled' },
  { key: 'VISIT_DONE', label: 'Visit Done' },
  { key: 'CLOSED', label: 'Closed' },
  { key: 'LOST', label: 'Lost' },
];

const Pipeline = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLeads = async () => {
    try {
      const res = await getLeads();
      setLeads(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchLeads();
  }, []);

  const getLeadsByStage = (stage) => {
    return leads.filter((lead) => lead.stage === stage);
  };

  const handleDrop = async (leadId, newStage) => {
    try {
      await updateLeadStage(leadId, newStage);
      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 overflow-x-auto">
      <h2 className="text-3xl font-bold mb-6">Pipeline</h2>
      <div className="flex space-x-6 min-w-[1200px]">
        {PIPELINE_STAGES.map((stage) => (
          <StageColumn
            key={stage.key}
            stage={stage}
            leads={getLeadsByStage(stage.key)}
            onDrop={handleDrop}
            refetch={fetchLeads}
          />
        ))}
      </div>
    </div>
  );
};

export default Pipeline;
