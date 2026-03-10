import React from 'react';

const Sidebar = ({ currentPage, setPage }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'leads', label: 'Leads' },
    { id: 'pipeline', label: 'Pipeline' },
    { id: 'visits', label: 'Visits' },
  ];

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <div className="text-2xl font-bold mb-8 text-center">CRM MVP</div>
      <nav>
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setPage(item.id)}
                className={`w-full text-left px-4 py-2 rounded transition-colors ${
                  currentPage === item.id
                    ? 'bg-red-700 text-white'
                    : 'hover:bg-gray-800'
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-12 text-xs text-gray-500 text-center">
        CRM MVP Prototype<br/>Designed and conceptualized by Swarnav
      </div>
    </div>
  );
};

export default Sidebar;
