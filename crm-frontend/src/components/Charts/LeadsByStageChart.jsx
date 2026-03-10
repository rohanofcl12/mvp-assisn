import React from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const LeadsByStageChart = ({ data }) => {
  const stages = Object.keys(data);
  const counts = Object.values(data);

  const chartData = {
    labels: stages,
    datasets: [
      {
        data: counts,
        backgroundColor: [
          '#ef4444', // red-500 for NEW
          '#f59e0b', // amber for CONTACTED
          '#3b82f6', // blue for VISIT_SCHEDULED
          '#10b981', // green for VISIT_DONE
          '#6366f1', // indigo for CLOSED
          '#9ca3af', // gray for LOST
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
      },
    },
  };

  return <Pie data={chartData} options={options} />;
};

export default LeadsByStageChart;
