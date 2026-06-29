import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PriorityBadge, SentimentBadge, StatusBadge, CategoryBadge } from '../shared/Badge';

function formatDate(iso) {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

export default function TicketTable({ tickets, loading, total, page, totalPages, onPageChange }) {
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="card">
        <div className="space-y-3 animate-pulse">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-14 bg-gray-100 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (!tickets || tickets.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="text-4xl mb-3">📭</div>
        <p className="text-gray-500 font-medium">No tickets found</p>
        <p className="text-gray-400 text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 text-gray-600 font-semibold">#</th>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold">Customer</th>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold">Subject</th>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold">Priority</th>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold">Category</th>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold">Sentiment</th>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold">Status</th>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {tickets.map(ticket => (
              <tr
                key={ticket.id}
                onClick={() => navigate(`/admin/tickets/${ticket.id}`)}
                className="hover:bg-blue-50 cursor-pointer transition-colors"
              >
                <td className="px-4 py-3 font-mono text-gray-500 text-xs">#{ticket.ticket_number}</td>
                <td className="px-4 py-3">
                  <div className="font-medium text-gray-900 truncate max-w-32">{ticket.customer_name}</div>
                  <div className="text-gray-400 text-xs truncate max-w-32">{ticket.customer_email}</div>
                </td>
                <td className="px-4 py-3">
                  <div className="font-medium text-gray-800 truncate max-w-48">{ticket.subject}</div>
                  {ticket.ai_summary && (
                    <div className="text-gray-400 text-xs truncate max-w-48">{ticket.ai_summary}</div>
                  )}
                </td>
                <td className="px-4 py-3"><PriorityBadge priority={ticket.priority} /></td>
                <td className="px-4 py-3"><CategoryBadge category={ticket.category} /></td>
                <td className="px-4 py-3"><SentimentBadge sentiment={ticket.sentiment} /></td>
                <td className="px-4 py-3"><StatusBadge status={ticket.status} /></td>
                <td className="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">{formatDate(ticket.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
        <p className="text-sm text-gray-500">
          Showing {tickets.length} of <span className="font-medium">{total}</span> tickets
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            className="btn-secondary text-sm py-1 px-3 disabled:opacity-40"
          >
            ← Prev
          </button>
          <span className="text-sm text-gray-600">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            className="btn-secondary text-sm py-1 px-3 disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
