import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTicket, updateTicketStatus, deleteTicket } from '../services/api';
import { PriorityBadge, SentimentBadge, StatusBadge, CategoryBadge } from '../components/shared/Badge';

function InfoRow({ label, children }) {
  return (
    <div className="flex gap-4 py-3 border-b border-gray-100 last:border-0">
      <span className="text-gray-500 text-sm w-36 shrink-0">{label}</span>
      <div className="flex-1 text-sm text-gray-900">{children}</div>
    </div>
  );
}

export default function TicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const res = await getTicket(id);
        setTicket(res.data.ticket);
      } catch {
        setError('Failed to load ticket');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  async function handleStatusChange(status) {
    setUpdating(true);
    try {
      const res = await updateTicketStatus(id, status);
      setTicket(res.data.ticket);
    } catch {
      setError('Failed to update status');
    } finally {
      setUpdating(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm('Delete this ticket permanently?')) return;
    try {
      await deleteTicket(id);
      navigate('/admin');
    } catch {
      setError('Failed to delete ticket');
    }
  }

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" />
    </div>
  );

  if (error || !ticket) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="card text-center">
        <p className="text-red-600 font-medium">{error || 'Ticket not found'}</p>
        <button onClick={() => navigate('/admin')} className="btn-primary mt-4">Back to Dashboard</button>
      </div>
    </div>
  );

  const confidence = Math.round((ticket.confidence_score || 0) * 100);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate('/admin')} className="btn-secondary text-sm py-1.5 px-3">
            ← Back
          </button>
          <div>
            <h1 className="font-bold text-gray-900">Ticket #{ticket.ticket_number}</h1>
            <p className="text-xs text-gray-400">{ticket.id}</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{error}</div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <h2 className="text-lg font-bold text-gray-900 mb-1">{ticket.subject}</h2>
              <div className="flex flex-wrap gap-2 mb-4">
                <PriorityBadge priority={ticket.priority} />
                <CategoryBadge category={ticket.category} />
                <SentimentBadge sentiment={ticket.sentiment} />
                <StatusBadge status={ticket.status} />
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 whitespace-pre-wrap text-sm leading-relaxed">{ticket.description}</p>
              </div>
            </div>

            {/* AI Analysis */}
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-purple-100 rounded flex items-center justify-center">
                  <span className="text-xs">🤖</span>
                </div>
                <h3 className="font-semibold text-gray-900">AI Analysis</h3>
                <span className="text-xs text-gray-400 ml-auto">Confidence: {confidence}%</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-1.5 mb-4">
                <div
                  className={`h-1.5 rounded-full ${confidence >= 80 ? 'bg-green-500' : confidence >= 60 ? 'bg-yellow-500' : 'bg-red-400'}`}
                  style={{ width: `${confidence}%` }}
                />
              </div>

              {ticket.ai_summary && (
                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Summary</p>
                  <p className="text-sm text-gray-700">{ticket.ai_summary}</p>
                </div>
              )}

              {ticket.tags && ticket.tags.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {ticket.tags.map(tag => (
                      <span key={tag} className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-xs font-medium">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {ticket.suggested_response && (
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Suggested Response</p>
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-sm text-blue-900 italic">
                    {ticket.suggested_response}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Ticket Info */}
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Ticket Info</h3>
              <InfoRow label="Customer">{ticket.customer_name}</InfoRow>
              <InfoRow label="Email">
                <a href={`mailto:${ticket.customer_email}`} className="text-blue-600 hover:underline">
                  {ticket.customer_email}
                </a>
              </InfoRow>
              <InfoRow label="Assigned Team">
                <span className="font-medium">{ticket.assigned_team || '—'}</span>
              </InfoRow>
              <InfoRow label="Created">{new Date(ticket.created_at).toLocaleString()}</InfoRow>
              {ticket.resolved_at && (
                <InfoRow label="Resolved">{new Date(ticket.resolved_at).toLocaleString()}</InfoRow>
              )}
              <InfoRow label="Webhook">
                {ticket.webhook_sent ? '✅ Sent' : '⏳ Pending'}
              </InfoRow>
            </div>

            {/* Status Update */}
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wide">Update Status</h3>
              <div className="space-y-2">
                {['open', 'in_progress', 'resolved', 'closed'].map(s => (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(s)}
                    disabled={updating || ticket.status === s}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors capitalize ${
                      ticket.status === s
                        ? 'bg-blue-600 text-white font-semibold'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {s.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Danger Zone */}
            <div className="card border-red-200">
              <h3 className="font-semibold text-red-600 mb-3 text-sm uppercase tracking-wide">Danger Zone</h3>
              <button
                onClick={handleDelete}
                className="w-full bg-red-50 text-red-700 border border-red-200 px-3 py-2 rounded-lg text-sm hover:bg-red-100 transition-colors"
              >
                Delete Ticket
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
