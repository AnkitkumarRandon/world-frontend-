// components/CarbonWidget.jsx
import React, { useState } from 'react';
import { postJSON, getJSON } from '../api'; // adapt to your api helper

export default function CarbonWidget() {
  const [estimate, setEstimate] = useState(null);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  async function calculate() {
    setLoading(true);
    try {
      const res = await postJSON('/api/carbon/calculate', {}); // server uses req.farmerId from auth
      setEstimate(res.result || res);
    } catch (e) { console.error(e); }
    setLoading(false);
  }

  async function save() {
    setLoading(true);
    try {
      await postJSON('/api/carbon/save', { season: 'current' });
      fetchRecords();
      alert('Saved');
    } catch (e) { console.error(e); alert('Failed'); }
    setLoading(false);
  }

  async function fetchRecords() {
    try {
      const r = await getJSON('/api/carbon/records');
      setRecords(r.data || r.data?.data || r);
    } catch (e) { console.error(e); }
  }

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-semibold mb-2">Carbon Estimate</h3>

      <div className="flex gap-2">
        <button onClick={calculate} className="px-3 py-1 bg-green-600 text-white rounded">Calculate</button>
        <button onClick={save} className="px-3 py-1 bg-blue-600 text-white rounded">Save Record</button>
        <button onClick={fetchRecords} className="px-3 py-1 bg-gray-200 rounded">Load Records</button>
      </div>

      {loading && <div className="mt-2">Loading...</div>}

      {estimate && (
        <div className="mt-3">
          <div>Total emissions (tCO2e): <b>{(estimate.totalEmissionsTonnes || 0).toFixed(4)}</b></div>
          <div>Sequestration (tCO2e): <b>{(estimate.sequestrationTonnes || 0).toFixed(4)}</b></div>
          <div>Net (tCO2e): <b>{(estimate.netTonnes || 0).toFixed(4)}</b></div>
        </div>
      )}

      <div className="mt-4">
        <h4 className="font-medium">Saved Records</h4>
        {records.map(r => (
          <div key={r._id} className="border p-2 rounded mt-2">
            <div>Season: {r.season || '—'}</div>
            <div>Net credits (t): {r.netTonnes}</div>
            <div>At: {new Date(r.computedAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
