export const priorityConfig = {
  critical: { label: 'Critical', class: 'bg-red-100 text-red-800 border-red-200', dot: 'bg-red-500' },
  high:     { label: 'High',     class: 'bg-orange-100 text-orange-800 border-orange-200', dot: 'bg-orange-500' },
  medium:   { label: 'Medium',   class: 'bg-yellow-100 text-yellow-800 border-yellow-200', dot: 'bg-yellow-500' },
  low:      { label: 'Low',      class: 'bg-green-100 text-green-800 border-green-200', dot: 'bg-green-500' },
};

export const sentimentConfig = {
  positive:      { label: 'Positive',      class: 'bg-green-100 text-green-800', emoji: '😊' },
  neutral:       { label: 'Neutral',       class: 'bg-gray-100 text-gray-700',   emoji: '😐' },
  negative:      { label: 'Negative',      class: 'bg-red-100 text-red-700',     emoji: '😤' },
  very_negative: { label: 'Very Negative', class: 'bg-red-200 text-red-900',     emoji: '😡' },
};

export const statusConfig = {
  open:        { label: 'Open',        class: 'bg-blue-100 text-blue-800' },
  in_progress: { label: 'In Progress', class: 'bg-purple-100 text-purple-800' },
  resolved:    { label: 'Resolved',    class: 'bg-green-100 text-green-800' },
  closed:      { label: 'Closed',      class: 'bg-gray-100 text-gray-600' },
};

export const categoryConfig = {
  billing:   { label: 'Billing',    icon: '💳' },
  technical: { label: 'Technical',  icon: '🔧' },
  account:   { label: 'Account',    icon: '👤' },
  general:   { label: 'General',    icon: '💬' },
  refund:    { label: 'Refund',     icon: '💰' },
  shipping:  { label: 'Shipping',   icon: '📦' },
  other:     { label: 'Other',      icon: '❓' },
};
