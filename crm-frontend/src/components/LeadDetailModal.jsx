import React, { useEffect, useState } from 'react';
import { getLead } from '../api';

const LeadDetailModal = ({
  lead,
  agents,
  onClose,
  onAssign,
  onUpdate,
  editMode,
  formData,
  setFormData,
  onSave,
}) => {
  const [detail, setDetail] = useState(lead || {});
  const [assignAgentId, setAssignAgentId] = useState('');

  useEffect(() => {
    if (lead) {
      fetchDetail();
    }
  }, [lead]);

  const fetchDetail = async () => {
    try {
      const res = await getLead(lead.id);
      setDetail(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAssign = async () => {
    if (!assignAgentId) return;
    try {
      await onAssign(detail.id, assignAgentId);
      fetchDetail();
      setAssignAgentId('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold">{editMode ? 'Edit Lead' : 'Lead Details'}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
        </div>

        {editMode ? (
          <form onSubmit={onSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Source</label>
              <select
                name="source"
                value={formData.source}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="Referral">Referral</option>
                <option value="Website">Website</option>
                <option value="Facebook">Facebook</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
            <div className="flex justify-end space-x-2">
              <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Save</button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-gray-500">Name</div>
                <div className="font-medium">{detail.name}</div>
              </div>
              <div>
                <div className="text-gray-500">Phone</div>
                <div className="font-medium">{detail.phone}</div>
              </div>
              <div>
                <div className="text-gray-500">Email</div>
                <div className="font-medium">{detail.email}</div>
              </div>
              <div>
                <div className="text-gray-500">Source</div>
                <span className={detail.source ? getSourceBadgeClass(detail.source) : ''}>{detail.source}</span>
              </div>
              <div>
                <div className="text-gray-500">Stage</div>
                <span className={getStageBadgeClass(detail.stage)}>{detail.stage.replace('_', ' ')}</span>
              </div>
              <div>
                <div className="text-gray-500">Score</div>
                <div className="font-medium">{detail.score}</div>
              </div>
              <div>
                <div className="text-gray-500">Assigned Agent</div>
                <div className="font-medium">{getAgentName(detail.assigned_agent?.id)}</div>
                {!detail.assigned_agent && (
                  <div className="mt-2 flex space-x-2">
                    <select
                      value={assignAgentId}
                      onChange={(e) => setAssignAgentId(e.target.value)}
                      className="border rounded px-2 py-1 text-sm"
                    >
                      <option value="">Select agent</option>
                      {agents.map((a) => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                      ))}
                    </select>
                    <button onClick={handleAssign} className="bg-red-600 text-white px-2 py-1 rounded text-sm">Assign</button>
                  </div>
                )}
              </div>
              <div>
                <div className="text-gray-500">Created At</div>
                <div className="font-medium">{new Date(detail.created_at).toLocaleDateString()}</div>
              </div>
            </div>

            {detail.notes && (
              <div>
                <div className="text-gray-500">Notes</div>
                <div className="mt-1 p-3 bg-gray-50 rounded">{detail.notes}</div>
              </div>
            )}

            <div>
              <div className="text-gray-500 font-medium mb-2">Activity Timeline</div>
              {detail.activity_logs && detail.activity_logs.length > 0 ? (
                <ul className="space-y-2">
                  {detail.activity_logs.slice().reverse().map((log) => (
                    <li key={log.id} className="border-l-2 border-red-200 pl-4 py-1">
                      <div className="flex justify-between">
                        <span className="font-medium">{log.action}</span>
                        <span className="text-gray-500 text-sm">{new Date(log.timestamp).toLocaleString()}</span>
                      </div>
                      {log.notes && <div className="text-gray-600">{log.notes}</div>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No activity recorded yet.</p>
              )}
            </div>

            <div className="flex justify-end">
              <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadDetailModal;
