import React, { useEffect, useState } from 'react';
import { getLeads, getAgents, assignLead, updateLead } from '../api';
import LeadDetailModal from './LeadDetailModal';
import VisitScheduleModal from './VisitScheduleModal';

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [agents, setAgents] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [showVisitForm, setShowVisitForm] = useState(false);
  const [visitLead, setVisitLead] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', source: 'Other', notes: '' });
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    fetchLeads();
    fetchAgents();
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await getLeads();
      setLeads(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAgents = async () => {
    try {
      const res = await getAgents();
      setAgents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (lead) => {
    setSelectedLead(lead);
    setFormData({
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      source: lead.source,
      notes: lead.notes,
    });
    setEditMode(true);
    setShowDetail(true);
  };

  const handleView = (lead) => {
    setSelectedLead(lead);
    setEditMode(false);
    setShowDetail(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editMode && selectedLead) {
        await updateLead(selectedLead.id, formData);
      } else {
        await createLead(formData);
      }
      setShowDetail(false);
      setShowCreateForm(false);
      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAssign = async (leadId, agentId) => {
    try {
      await assignLead(leadId, agentId);
      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };

  const handleScheduleVisit = (lead) => {
    setVisitLead(lead);
    setShowVisitForm(true);
  };

  const handleVisitSubmit = async (visitData) => {
    try {
      await createVisit({
        ...visitData,
        lead: visitLead.id,
      });
      setShowVisitForm(false);
      fetchLeads(); // to update maybe? visits list separate
    } catch (err) {
      console.error(err);
    }
  };

  const getAgentName = (agentId) => {
    const agent = agents.find((a) => a.id === agentId);
    return agent ? agent.name : '-';
  };

  const getStageBadgeClass = (stage) => {
    const base = 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full';
    const stages = {
      NEW: 'bg-gray-100 text-gray-800',
      CONTACTED: 'bg-blue-100 text-blue-800',
      VISIT_SCHEDULED: 'bg-yellow-100 text-yellow-800',
      VISIT_DONE: 'bg-green-100 text-green-800',
      CLOSED: 'bg-green-200 text-green-900',
      LOST: 'bg-red-100 text-red-800',
    };
    return `${base} ${stages[stage] || 'bg-gray-100'}`;
  };

  const getSourceBadgeClass = (source) => {
    const base = 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full';
    const sources = {
      Referral: 'bg-purple-100 text-purple-800',
      Website: 'bg-blue-100 text-blue-800',
      Facebook: 'bg-indigo-100 text-indigo-800',
      Other: 'bg-gray-100 text-gray-800',
    };
    return `${base} ${sources[source] || 'bg-gray-100'}`;
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Leads</h2>
        <button
          onClick={() => { setEditMode(false); setShowCreateForm(true); setSelectedLead(null); setFormData({ name: '', phone: '', email: '', source: 'Other', notes: '' }); }}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
        >
          Add Lead
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Source</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Agent</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stage</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Score</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-medium text-gray-900">{lead.name}</div>
                  <div className="text-gray-500">{lead.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{lead.phone}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={getSourceBadgeClass(lead.source)}>{lead.source}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{getAgentName(lead.assigned_agent?.id)}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={getStageBadgeClass(lead.stage)}>{lead.stage.replace('_', ' ')}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{lead.score}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                  <button onClick={() => handleView(lead)} className="text-blue-600 hover:text-blue-900">View</button>
                  <button onClick={() => handleEdit(lead)} className="text-gray-600 hover:text-gray-900">Edit</button>
                  {lead.assigned_agent ? null : (
                    <select
                      onChange={(e) => handleAssign(lead.id, e.target.value)}
                      className="border rounded px-2 py-1"
                      defaultValue=""
                    >
                      <option value="" disabled>Assign</option>
                      {agents.map((agent) => (
                        <option key={agent.id} value={agent.id}>{agent.name}</option>
                      ))}
                    </select>
                  )}
                  <button onClick={() => handleScheduleVisit(lead)} className="text-green-600 hover:text-green-900">Schedule Visit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showDetail && (
        <LeadDetailModal
          lead={selectedLead}
          agents={agents}
          onClose={() => setShowDetail(false)}
          onAssign={handleAssign}
          onUpdate={fetchLeads}
          editMode={editMode}
          formData={formData}
          setFormData={setFormData}
          onSave={handleSave}
        />
      )}

      {showCreateForm && (
        <LeadDetailModal
          lead={null}
          agents={agents}
          onClose={() => setShowCreateForm(false)}
          onAssign={handleAssign}
          onUpdate={fetchLeads}
          editMode={false}
          formData={formData}
          setFormData={setFormData}
          onSave={handleSave}
        />
      )}

      {showVisitForm && (
        <VisitScheduleModal
          lead={visitLead}
          agents={agents}
          onClose={() => setShowVisitForm(false)}
          onSubmit={handleVisitSubmit}
        />
      )}
    </div>
  );
};

export default Leads;
