'use client';

import { useState } from 'react';

const ACCENT = 'text-rose-400';

export default function AuditPrepPage() {
  const [auditType, setAuditType] = useState('financial_statement');
  const [entityType, setEntityType] = useState('corporation');
  const [industry, setIndustry] = useState('');
  const [revenue, setRevenue] = useState('');
  const [employees, setEmployees] = useState('');
  const [fiscalYear, setFiscalYear] = useState('');
  const [priorAuditFindings, setPriorAuditFindings] = useState('');
  const [areasOfConcern, setAreasOfConcern] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ auditType, entityType, industry, revenue, employees, fiscalYear, priorAuditFindings, areasOfConcern }),
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setResult(data.result);
    } catch {
      setError('Failed to generate audit preparation. Please try again.');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className={`text-4xl font-bold ${ACCENT} mb-2`}>AI Audit Prep</h1>
          <p className="text-gray-400">Audit preparation checklist & documentation generator</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 bg-gray-800/50 border border-gray-700 rounded-2xl p-6 mb-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Audit Type</label>
              <select value={auditType} onChange={e => setAuditType(e.target.value)}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-rose-500">
                <option value="financial_statement">Financial Statement</option>
                <option value="internal">Internal Audit</option>
                <option value="compliance">Compliance Audit</option>
                <option value="operational">Operational Audit</option>
                <option value="tax">Tax Audit</option>
                <option value="it">IT/Systems Audit</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Entity Type</label>
              <select value={entityType} onChange={e => setEntityType(e.target.value)}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-rose-500">
                <option value="corporation">Corporation</option>
                <option value="llc">LLC</option>
                <option value="partnership">Partnership</option>
                <option value="sole_proprietorship">Sole Proprietorship</option>
                <option value="nonprofit">Non-Profit</option>
                <option value="government">Government</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Industry</label>
              <input type="text" value={industry} onChange={e => setIndustry(e.target.value)} placeholder="e.g. Healthcare, Manufacturing"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Annual Revenue ($)</label>
              <input type="number" value={revenue} onChange={e => setRevenue(e.target.value)} placeholder="e.g. 5000000"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Number of Employees</label>
              <input type="number" value={employees} onChange={e => setEmployees(e.target.value)} placeholder="e.g. 50"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Fiscal Year End</label>
              <input type="text" value={fiscalYear} onChange={e => setFiscalYear(e.target.value)} placeholder="e.g. December 31, 2025"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Prior Audit Findings (if any)</label>
            <textarea value={priorAuditFindings} onChange={e => setPriorAuditFindings(e.target.value)} rows={2}
              placeholder="List any findings or comments from prior audits..."
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Areas of Concern / Known Issues</label>
            <textarea value={areasOfConcern} onChange={e => setAreasOfConcern(e.target.value)} rows={2}
              placeholder="Any known control weaknesses, late filings, or issues to address..."
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-rose-600 hover:bg-rose-500 disabled:bg-rose-800 text-white font-semibold py-3 rounded-xl transition-colors">
            {loading ? 'Generating Audit Preparation...' : 'Generate Audit Prep Checklist'}
          </button>
        </form>

        {error && <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-300 text-sm mb-6">{error}</div>}

        {result && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
            <h2 className={`text-lg font-semibold ${ACCENT} mb-4`}>Audit Preparation Checklist</h2>
            <div className="prose prose-invert prose-rose max-w-none text-gray-200 text-sm leading-relaxed whitespace-pre-wrap">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
