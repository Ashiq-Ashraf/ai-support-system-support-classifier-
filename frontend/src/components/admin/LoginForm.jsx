import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function LoginForm() {
  const { login } = useAuth();
  const [token, setToken] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!token.trim()) { setError('Please enter a token'); return; }
    login(token.trim());
    // The parent will re-render once isAuthenticated becomes true
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="card max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1 text-sm">Enter your admin token to access the dashboard</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Admin Token</label>
            <input
              type="password"
              value={token}
              onChange={e => { setToken(e.target.value); setError(''); }}
              placeholder="Enter your admin token"
              className="input-field"
              autoFocus
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Access Dashboard
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-4">
          Set your token in <code className="bg-gray-100 px-1 rounded">backend/.env</code> as <code className="bg-gray-100 px-1 rounded">ADMIN_TOKEN</code>
        </p>
      </div>
    </div>
  );
}
