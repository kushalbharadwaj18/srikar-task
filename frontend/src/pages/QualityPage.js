import React, { useState, useEffect } from 'react';
import { qualityAPI } from '../services/api';
import { useQualityStore } from '../stores';

export default function QualityPage() {
  const { issues, setIssues, setLoading, isLoading } = useQualityStore();
  const [filters, setFilters] = useState({ type: '', status: '', severity: '' });
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    referenceId: '',
    type: 'NCR',
    severity: 'Minor',
    defectDescription: ''
  });

  useEffect(() => {
    fetchIssues();
  }, [filters]);

  const fetchIssues = async () => {
    setLoading(true);
    try {
      const response = await qualityAPI.list(filters);
      setIssues(response.data);
    } catch (err) {
      console.error('Failed to fetch issues:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await qualityAPI.create(formData);
      await fetchIssues();
      setFormData({ referenceId: '', type: 'NCR', severity: 'Minor', defectDescription: '' });
      setShowForm(false);
    } catch (err) {
      console.error('Failed to create issue:', err);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical': return 'bg-red-100 text-red-800';
      case 'Major': return 'bg-orange-100 text-orange-800';
      case 'Minor': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Quality Management</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
        >
          {showForm ? 'Cancel' : 'New Issue'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <select
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg"
        >
          <option value="">All Types</option>
          <option value="NCR">NCR</option>
          <option value="CAPA">CAPA</option>
          <option value="Inspection">Inspection</option>
        </select>

        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg"
        >
          <option value="">All Status</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        <select
          value={filters.severity}
          onChange={(e) => setFilters({ ...filters, severity: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg"
        >
          <option value="">All Severity</option>
          <option value="Critical">Critical</option>
          <option value="Major">Major</option>
          <option value="Minor">Minor</option>
        </select>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Create Quality Issue</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Reference ID"
              value={formData.referenceId}
              onChange={(e) => setFormData({ ...formData, referenceId: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="NCR">NCR</option>
              <option value="CAPA">CAPA</option>
              <option value="Inspection">Inspection</option>
            </select>
            <select
              value={formData.severity}
              onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="Minor">Minor</option>
              <option value="Major">Major</option>
              <option value="Critical">Critical</option>
            </select>
            <div />
            <textarea
              placeholder="Defect Description"
              value={formData.defectDescription}
              onChange={(e) => setFormData({ ...formData, defectDescription: e.target.value })}
              className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg"
              rows="3"
              required
            />
            <button
              type="submit"
              className="col-span-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg"
            >
              Create Issue
            </button>
          </form>
        </div>
      )}

      {isLoading ? (
        <div className="text-center">Loading issues...</div>
      ) : (
        <div className="space-y-4">
          {issues.map((issue) => (
            <div key={issue._id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{issue.referenceId}</h3>
                  <p className="text-sm text-gray-600">{issue.type}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getSeverityColor(issue.severity)}`}>
                    {issue.severity}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-800">
                    {issue.status}
                  </span>
                </div>
              </div>

              <p className="text-gray-700 mb-4">{issue.defectDescription}</p>

              <button className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg text-sm">
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
