import React from 'react';

function StatCard({ label, value, color = 'blue', sub }) {
  const colors = {
    blue:   'bg-blue-50 border-blue-200 text-blue-600',
    red:    'bg-red-50 border-red-200 text-red-600',
    green:  'bg-green-50 border-green-200 text-green-600',
    orange: 'bg-orange-50 border-orange-200 text-orange-600',
    purple: 'bg-purple-50 border-purple-200 text-purple-600',
    gray:   'bg-gray-50 border-gray-200 text-gray-600',
  };

  return (
    <div className={`rounded-xl border p-5 ${colors[color]}`}>
      <p className="text-sm font-medium opacity-75">{label}</p>
      <p className="text-3xl font-bold mt-1">{value ?? '—'}</p>
      {sub && <p className="text-xs opacity-60 mt-1">{sub}</p>}
    </div>
  );
}

export default function StatsCards({ stats }) {
  if (!stats) return null;
  const o = stats.overview || {};

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <StatCard label="Total Tickets"   value={o.total}       color="blue" />
      <StatCard label="Open"            value={o.open}        color="blue" />
      <StatCard label="In Progress"     value={o.in_progress} color="purple" />
      <StatCard label="Resolved"        value={o.resolved}    color="green" />
      <StatCard label="Critical"        value={o.critical}    color="red" sub="Needs immediate attention" />
      <StatCard label="Negative Mood"   value={parseInt(o.negative || 0) + parseInt(o.very_negative || 0)} color="orange" sub="negative + very negative" />
    </div>
  );
}
