export function Badge({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${className}`}>
      {children}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  const configs = {
    critical: { label: 'Critical', className: 'bg-red-100 text-red-800 border-red-200' },
    high:     { label: 'High',     className: 'bg-orange-100 text-orange-800 border-orange-200' },
    medium:   { label: 'Medium',   className: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
    low:      { label: 'Low',      className: 'bg-green-100 text-green-800 border-green-200' },
  };
  const c = configs[priority] || configs.medium;
  return <Badge className={c.className}>{c.label}</Badge>;
}

export function SentimentBadge({ sentiment }) {
  const configs = {
    positive:      { label: '😊 Positive',      className: 'bg-green-100 text-green-800 border-green-200' },
    neutral:       { label: '😐 Neutral',       className: 'bg-gray-100 text-gray-700 border-gray-200' },
    negative:      { label: '😤 Negative',      className: 'bg-red-100 text-red-700 border-red-200' },
    very_negative: { label: '😡 Very Negative', className: 'bg-red-200 text-red-900 border-red-300' },
  };
  const c = configs[sentiment] || configs.neutral;
  return <Badge className={c.className}>{c.label}</Badge>;
}

export function StatusBadge({ status }) {
  const configs = {
    open:        { label: 'Open',        className: 'bg-blue-100 text-blue-800 border-blue-200' },
    in_progress: { label: 'In Progress', className: 'bg-purple-100 text-purple-800 border-purple-200' },
    resolved:    { label: 'Resolved',    className: 'bg-green-100 text-green-800 border-green-200' },
    closed:      { label: 'Closed',      className: 'bg-gray-100 text-gray-600 border-gray-200' },
  };
  const c = configs[status] || configs.open;
  return <Badge className={c.className}>{c.label}</Badge>;
}

export function CategoryBadge({ category }) {
  const icons = {
    billing: '💳', technical: '🔧', account: '👤',
    general: '💬', refund: '💰', shipping: '📦', other: '❓',
  };
  const icon = icons[category] || '❓';
  const label = category ? category.charAt(0).toUpperCase() + category.slice(1) : 'Unknown';
  return (
    <Badge className="bg-indigo-100 text-indigo-800 border-indigo-200">
      {icon} {label}
    </Badge>
  );
}
