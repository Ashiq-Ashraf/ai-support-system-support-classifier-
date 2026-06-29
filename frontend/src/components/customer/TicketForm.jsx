import React, { useState } from 'react';
import { submitTicket } from '../../services/api';

const initialForm = { customer_name: '', customer_email: '', subject: '', description: '' };

export default function TicketForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [result, setResult] = useState(null);
  const [serverError, setServerError] = useState('');

  function validate() {
    const e = {};
    if (!form.customer_name.trim()) e.customer_name = 'Name is required';
    if (!form.customer_email.trim()) e.customer_email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.customer_email)) e.customer_email = 'Valid email required';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.description.trim()) e.description = 'Description is required';
    else if (form.description.trim().length < 10) e.description = 'Description must be at least 10 characters';
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');
    setErrors({});
    setServerError('');

    try {
      const res = await submitTicket(form);
      setResult(res.data.ticket);
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      setStatus('error');
      setServerError(err.response?.data?.message || 'Failed to submit ticket. Please try again.');
    }
  }

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  }

  if (status === 'success' && result) {
    return (
      <div className="card max-w-2xl mx-auto text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Ticket Submitted!</h2>
        <p className="text-gray-600 mb-6">Our AI has classified your ticket and it's been routed to the right team.</p>

        <div className="bg-gray-50 rounded-lg p-4 text-left space-y-3 mb-6">
          <div className="flex justify-between">
            <span className="text-gray-500 text-sm">Ticket #</span>
            <span className="font-mono font-semibold">#{result.ticket_number}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 text-sm">Priority</span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${
              result.priority === 'critical' ? 'bg-red-100 text-red-700' :
              result.priority === 'high' ? 'bg-orange-100 text-orange-700' :
              result.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-green-100 text-green-700'
            }`}>{result.priority}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 text-sm">Category</span>
            <span className="text-sm font-medium capitalize">{result.category}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 text-sm">Status</span>
            <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs font-semibold">Open</span>
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-4">We'll get back to you as soon as possible.</p>
        <button onClick={() => setStatus('idle')} className="btn-primary">
          Submit Another Ticket
        </button>
      </div>
    );
  }

  return (
    <div className="card max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Submit a Support Ticket</h2>
        <p className="text-gray-600 mt-1">Describe your issue and our AI will route it to the right team instantly.</p>
      </div>

      {serverError && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="customer_name"
              value={form.customer_name}
              onChange={handleChange}
              placeholder="John Doe"
              className={`input-field ${errors.customer_name ? 'border-red-400 focus:ring-red-400' : ''}`}
            />
            {errors.customer_name && <p className="text-red-500 text-xs mt-1">{errors.customer_name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="customer_email"
              value={form.customer_email}
              onChange={handleChange}
              placeholder="john@example.com"
              className={`input-field ${errors.customer_email ? 'border-red-400 focus:ring-red-400' : ''}`}
            />
            {errors.customer_email && <p className="text-red-500 text-xs mt-1">{errors.customer_email}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Subject <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Briefly describe your issue"
            className={`input-field ${errors.subject ? 'border-red-400 focus:ring-red-400' : ''}`}
          />
          {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={6}
            placeholder="Provide as much detail as possible about your issue..."
            className={`input-field resize-none ${errors.description ? 'border-red-400 focus:ring-red-400' : ''}`}
          />
          <div className="flex justify-between mt-1">
            {errors.description
              ? <p className="text-red-500 text-xs">{errors.description}</p>
              : <span />
            }
            <span className="text-xs text-gray-400">{form.description.length}/5000</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {status === 'loading' ? (
            <>
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              AI is classifying your ticket...
            </>
          ) : (
            'Submit Ticket'
          )}
        </button>
      </form>

      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-400">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Your ticket will be instantly classified by AI for priority, category, and sentiment
      </div>
    </div>
  );
}
