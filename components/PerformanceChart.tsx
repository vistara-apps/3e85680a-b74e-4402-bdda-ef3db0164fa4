'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function PerformanceChart() {
  const data = [
    { date: 'Jan', roi: 12 },
    { date: 'Feb', roi: 28 },
    { date: 'Mar', roi: 45 },
    { date: 'Apr', roi: 62 },
    { date: 'May', roi: 89 },
    { date: 'Jun', roi: 112 },
    { date: 'Jul', roi: 145 },
  ];

  return (
    <div className="bg-surface rounded-xl p-6 border border-gray-800 shadow-depth mb-xl">
      <h2 className="text-2xl font-bold mb-6">Performance History</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 10%, 20%)" />
          <XAxis dataKey="date" stroke="hsl(220, 8%, 60%)" />
          <YAxis stroke="hsl(220, 8%, 60%)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(240, 10%, 8%)',
              border: '1px solid hsl(240, 10%, 20%)',
              borderRadius: '8px',
            }}
          />
          <Line
            type="monotone"
            dataKey="roi"
            stroke="hsl(43, 96%, 50%)"
            strokeWidth={3}
            dot={{ fill: 'hsl(43, 96%, 50%)', r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
