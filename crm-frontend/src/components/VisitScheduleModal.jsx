import React, { useState } from 'react';
import { getAgents } from '../api';

const VisitScheduleModal = ({ lead, agents, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    agent: '',
    visit_date: '',
    visit_time: '',
    location: '',
    status: 'SCHEDULED',
  });
  const [agentsList, setAgentsList] = useState(agents);

  React.useEffect(() => {
    if (agents.length === 0) {
      fetchAgents();
    }
  }, []);

  const fetchAgents = async () => {
    try {
      const res = await getAgents();
      setAgentsList(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold">Schedule Visit for {lead?.name}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Agent</label>
            <select
              name="agent"
              value={formData.agent}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="">Select Agent</option>
              {agentsList.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <input
              name="visit_date"
              type="date"
              value={formData.visit_date}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Time</label>
            <input
              name="visit_time"
              type="time"
              value={formData.visit_time}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Location</label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">Schedule</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VisitScheduleModal;
