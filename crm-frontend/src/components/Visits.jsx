import React, { useEffect, useState } from 'react';
import { getVisits } from '../api';

const Visits = () => {
  const [visits, setVisits] = useState([]);

  useEffect(() => {
    fetchVisits();
  }, []);

  const fetchVisits = async () => {
    try {
      const res = await getVisits();
      setVisits(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusBadgeClass = (status) => {
    const base = 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full';
    const statuses = {
      SCHEDULED: 'bg-yellow-100 text-yellow-800',
      COMPLETED: 'bg-green-100 text-green-800',
      CANCELLED: 'bg-red-100 text-red-800',
    };
    return `${base} ${statuses[status] || 'bg-gray-100'}`;
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Visits</h2>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Lead</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Agent</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {visits.map((visit) => (
              <tr key={visit.id}>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{visit.lead?.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{visit.agent?.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{visit.visit_date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{visit.visit_time}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{visit.location}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={getStatusBadgeClass(visit.status)}>{visit.status.replace('_', ' ')}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Visits;
