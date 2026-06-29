import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import StatsCards from '../components/admin/StatsCards';
import TicketFilters from '../components/admin/TicketFilters';
import TicketTable from '../components/admin/TicketTable';
import CategoryChart from '../components/admin/CategoryChart';
import { getTickets, getStats } from '../services/api';

const DEFAULT_FILTERS = {
  status: '', priority: '', category: '', sentiment: '',
  search: '', sortBy: 'created_at', sortOrder: 'DESC', page: 1,
};

export default function AdminDashboard() {
  const { logout } = useAuth();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [tickets, setTickets] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '' && v !== null)
      );
      const res = await getTickets(params);
      setTickets(res.data.tickets);
      setPagination({ total: res.data.total, totalPages: res.data.totalPages });
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        setError('Invalid admin token. Please log in again.');
      } else {
        setError('Failed to load tickets. Is the backend running?');
      }
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const res = await getStats();
      setStats(res.data);
    } catch {
      // Stats are non-critical
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => { fetchTickets(); }, [fetchTickets]);
  useEffect(() => { fetchStats(); }, [fetchStats]);

  // Auto-refresh every 30s
  useEffect(() => {
    const timer = setInterval(() => { fetchTickets(); fetchStats(); }, 30000);
    return () => clearInterval(timer);
  }, [fetchTickets, fetchStats]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Nav */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-gray-900 text-sm">Admin Dashboard</h1>
              <p className="text-xs text-gray-400">AI Support Ticket Classifier</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => { fetchTickets(); fetchStats(); }}
              className="btn-secondary text-sm py-1.5 px-3"
            >
              ↻ Refresh
            </button>
            <a href="/" className="btn-secondary text-sm py-1.5 px-3">
              ← Customer Portal
            </a>
            <button onClick={logout} className="text-sm text-red-600 hover:text-red-700 font-medium">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Stats */}
        {!statsLoading && <StatsCards stats={stats} />}

        {/* Chart + Quick Stats row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <CategoryChart categories={stats?.categories} />
          </div>

          {/* Sentiment breakdown */}
          <div className="card">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Sentiment Breakdown</h3>
            {stats?.overview ? (
              <div className="space-y-3">
                {[
                  { label: '😊 Positive', value: stats.overview.positive, color: 'bg-green-500' },
                  { label: '😐 Neutral', value: stats.overview.neutral, color: 'bg-gray-400' },
                  { label: '😤 Negative', value: stats.overview.negative, color: 'bg-red-400' },
                  { label: '😡 Very Negative', value: stats.overview.very_negative, color: 'bg-red-700' },
                ].map(({ label, value, color }) => {
                  const total = parseInt(stats.overview.total) || 1;
                  const pct = Math.round((parseInt(value) / total) * 100);
                  return (
                    <div key={label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">{label}</span>
                        <span className="font-semibold text-gray-900">{value} ({pct}%)</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : <p className="text-gray-400 text-sm">Loading...</p>}
          </div>
        </div>

        {/* Filters */}
        <TicketFilters
          filters={filters}
          onChange={setFilters}
          onClear={() => setFilters(DEFAULT_FILTERS)}
        />

        {/* Table */}
        <TicketTable
          tickets={tickets}
          loading={loading}
          total={pagination.total}
          page={filters.page}
          totalPages={pagination.totalPages}
          onPageChange={(p) => setFilters(prev => ({ ...prev, page: p }))}
        />
      </main>
    </div>
  );
}
