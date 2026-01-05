import React from 'react';

const EmployeeStats = ({ total, active, inactive, loading = false }) => {
  const stats = [
    {
      title: 'Total Employees',
      value: total,
      bg: 'bg-[color:var(--color-primary-50)]',
      text: 'text-[color:var(--color-primary-600)]',
      icon: (
        <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M12 14a7 7 0 00-7 7h14a7 7 0 00-7-7M15 7a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
    },
    {
      title: 'Active Employees',
      value: active,
      bg: 'bg-green-50',
      text: 'text-green-600',
      icon: (
        <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      title: 'Inactive Employees',
      value: inactive,
      bg: 'bg-red-50',
      text: 'text-red-600',
      icon: (
        <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M18.364 18.364A9 9 0 005.636 5.636M5.636 18.364A9 9 0 0018.364 5.636"
          />
        </svg>
      ),
    },
  ];

  /* -------------------- Loading Skeleton -------------------- */
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-6 shadow-sm animate-pulse"
          >
            <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  /* -------------------- Cards -------------------- */
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
      {stats.map((stat, index) => (
         <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-gray-500 mb-1">
                {stat.title}
              </p>
              <h3 className="sm:text-2xl 2xl:text-3xl font-bold text-gray-800">
                {stat.value}
              </h3>
            </div>

            <div
              className={`
                ${stat.bg} ${stat.text}
                p-3 sm:p-3 rounded-full
                flex items-center justify-center
              `}
            >
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmployeeStats;
