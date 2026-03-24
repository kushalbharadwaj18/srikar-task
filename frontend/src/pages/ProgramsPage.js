import React, { useState, useEffect } from 'react';
import { programAPI } from '../services/api';
import { useProgramStore } from '../stores';

export default function ProgramsPage() {
  const { programs, setPrograms, setLoading, isLoading } = useProgramStore();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    sites: []
  });

  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    setLoading(true);
    try {
      const response = await programAPI.list();
      setPrograms(response.data);
    } catch (err) {
      console.error('Failed to fetch programs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await programAPI.create(formData);
      await fetchPrograms();
      setFormData({ name: '', code: '', description: '', sites: [] });
      setShowForm(false);
    } catch (err) {
      console.error('Failed to create program:', err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Green': return 'bg-green-100 text-green-800';
      case 'Yellow': return 'bg-yellow-100 text-yellow-800';
      case 'Red': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Programs & Projects</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
        >
          {showForm ? 'Cancel' : 'New Program'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Create New Program</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Program Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Program Code"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Sites (comma-separated)"
              value={formData.sites.join(', ')}
              onChange={(e) => setFormData({ ...formData, sites: e.target.value.split(',').map(s => s.trim()) })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              rows="3"
            />
            <button
              type="submit"
              className="col-span-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg"
            >
              Create Program
            </button>
          </form>
        </div>
      )}

      {isLoading ? (
        <div className="text-center">Loading programs...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program) => (
            <div key={program._id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{program.name}</h3>
                  <p className="text-sm text-gray-600">{program.code}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(program.status)}`}>
                  {program.status}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4">{program.description}</p>

              <div className="grid grid-cols-2 gap-2 text-sm text-gray-700 mb-4">
                <div>
                  <p className="text-xs text-gray-500">Sites</p>
                  <p className="font-semibold">{program.sites?.length || 0}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Team</p>
                  <p className="font-semibold">{program.teamMembers?.length || 0}</p>
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg">
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
