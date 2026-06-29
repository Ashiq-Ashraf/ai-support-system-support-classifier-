import React from 'react';

export default function TicketFilters({ filters, onChange, onClear }) {
  function handleChange(e) {
    onChange({ ...filters, [e.target.name]: e.target.value, page: 1 });
  }

  const hasActiveFilter = filters.status || filters.priority || filters.category || filters.sentiment || filters.search;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-48">
          <input
            type="text"
            name="search"
            value={filters.search || ''}
            onChange={handleChange}
            placeholder="Search tickets, email, subject..."
            className="input-field text-sm"
          />
        </div>

        <select name="status" value={filters.status || ''} onChange={handleChange} className="input-field text-sm w-auto">
          <option value="">All Status</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>

        <select name="priority" value={filters.priority || ''} onChange={handleChange} className="input-field text-sm w-auto">
          <option value="">All Priority</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select name="category" value={filters.category || ''} onChange={handleChange} className="input-field text-sm w-auto">
          <option value="">All Categories</option>
          <option value="billing">💳 Billing</option>
          <option value="technical">🔧 Technical</option>
          <option value="account">👤 Account</option>
          <option value="general">💬 General</option>
          <option value="refund">💰 Refund</option>
          <option value="shipping">📦 Shipping</option>
          <option value="other">❓ Other</option>
        </select>

        <select name="sentiment" value={filters.sentiment || ''} onChange={handleChange} className="input-field text-sm w-auto">
          <option value="">All Sentiment</option>
          <option value="positive">😊 Positive</option>
          <option value="neutral">😐 Neutral</option>
          <option value="negative">😤 Negative</option>
          <option value="very_negative">😡 Very Negative</option>
        </select>

        <select name="sortBy" value={filters.sortBy || 'created_at'} onChange={handleChange} className="input-field text-sm w-auto">
          <option value="created_at">Sort: Newest</option>
          <option value="priority">Sort: Priority</option>
          <option value="ticket_number">Sort: Ticket #</option>
        </select>

        {hasActiveFilter && (
          <button onClick={onClear} className="btn-secondary text-sm">
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
