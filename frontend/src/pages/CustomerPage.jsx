import React from 'react';
import TicketForm from '../components/customer/TicketForm';

export default function CustomerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <div>
            <h1 className="font-bold text-gray-900">Support Center</h1>
            <p className="text-xs text-gray-500">Powered by AI Classification</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10">
        {/* Feature highlights */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { icon: '⚡', title: 'Instant Routing', desc: 'AI routes to the right team' },
            { icon: '🎯', title: 'Smart Priority', desc: 'Auto-detected priority level' },
            { icon: '💬', title: 'Sentiment Analysis', desc: 'We understand your urgency' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="bg-white/60 backdrop-blur rounded-xl p-4 text-center border border-white">
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-sm font-semibold text-gray-800">{title}</div>
              <div className="text-xs text-gray-500 mt-0.5">{desc}</div>
            </div>
          ))}
        </div>

        <TicketForm />
      </main>
    </div>
  );
}
