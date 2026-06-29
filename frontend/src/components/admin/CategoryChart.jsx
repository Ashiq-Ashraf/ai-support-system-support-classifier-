import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316'];

export default function CategoryChart({ categories }) {
  if (!categories || categories.length === 0) {
    return (
      <div className="card">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Tickets by Category</h3>
        <p className="text-gray-400 text-center py-8">No data yet</p>
      </div>
    );
  }

  const data = categories.map(c => ({
    name: c.category.charAt(0).toUpperCase() + c.category.slice(1),
    value: parseInt(c.count),
  }));

  return (
    <div className="card">
      <h3 className="text-base font-semibold text-gray-900 mb-4">Tickets by Category</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value">
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
