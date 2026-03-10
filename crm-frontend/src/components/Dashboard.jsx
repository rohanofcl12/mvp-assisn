import React, { useEffect, useState } from 'react';
import { getDashboard, getLeads } from '../api';
import LeadsByStageChart from './Charts/LeadsByStageChart';
import LeadInflowChart from './Charts/LeadInflowChart';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_leads: 0,
    leads_by_stage: {},
    visits_today: 0,
    closed_deals: 0,
  });
  const [leadInflowData, setLeadInflowData] = useState([]);

  useEffect(() => {
    fetchDashboard();
    fetchLeadInflow();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await getDashboard();
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchLeadInflow = async () => {
    try {
      const res = await getLeads();
      const leads = res.data;
      // Group by date (created_at truncated to day)
      const counts = {};
      leads.forEach((lead) => {
        const date = lead.created_at.split('T')[0];
        counts[date] = (counts[date] || 0) + 1;
      });
      const sortedDates = Object.keys(counts).sort();
      const data = sortedDates.map((date) => ({ date, count: counts[date] }));
      setLeadInflowData(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-gray-500">Total Leads</div>
          <div className="text-4xl font-bold text-gray-800">{stats.total_leads}</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-gray-500">Visits Today</div>
          <div className="text-4xl font-bold text-blue-600">{stats.visits_today}</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-gray-500">Closed Deals</div>
          <div className="text-4xl font-bold text-green-600">{stats.closed_deals}</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-gray-500">Conversion Rate</div>
          <div className="text-4xl font-bold text-purple-600">
            {stats.total_leads > 0 ? Math.round((stats.closed_deals / stats.total_leads) * 100) : 0}%
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-4">Leads by Stage</h3>
          <LeadsByStageChart data={stats.leads_by_stage} />
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-4">Daily Lead Inflow</h3>
          <LeadInflowChart data={leadInflowData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
