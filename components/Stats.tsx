'use client';

export function Stats() {
  const stats = [
    { label: 'Active Providers', value: '1,247' },
    { label: 'Total Signals', value: '45,892' },
    { label: 'Avg Win Rate', value: '68.4%' },
    { label: 'Total Volume', value: '$12.4M' },
  ];

  return (
    <div className="bg-surface border-y border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-textSecondary">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
