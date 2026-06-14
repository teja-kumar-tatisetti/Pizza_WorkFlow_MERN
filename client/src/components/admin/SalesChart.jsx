import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-white/10 rounded-xl p-3 shadow-xl">
      <p className="text-gray-400 text-xs mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="text-white font-bold text-sm">
          {p.name === 'revenue' ? `₹${p.value?.toLocaleString('en-IN')}` : p.value}
        </p>
      ))}
    </div>
  );
};

const SalesChart = ({ data = [], type = 'area' }) => {
  const chartData = MONTHS.map((month, i) => {
    const found = data.find((d) => d._id === i + 1);
    return { month, revenue: found?.revenue || 0, orders: found?.count || 0 };
  });

  return (
    <div className="bg-card border border-white/5 rounded-2xl p-6">
      <h3 className="text-white font-bold text-lg mb-6">Monthly Revenue</h3>
      <ResponsiveContainer width="100%" height={220}>
        {type === 'bar' ? (
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false}
              tickFormatter={(v) => v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${v}`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="revenue" fill="#FF6B00" radius={[6, 6, 0, 0]} />
          </BarChart>
        ) : (
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FF6B00" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false}
              tickFormatter={(v) => v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${v}`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="revenue" stroke="#FF6B00" strokeWidth={2}
              fill="url(#revenueGradient)" dot={false} activeDot={{ r: 5, fill: '#FF6B00' }} />
          </AreaChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default SalesChart;
