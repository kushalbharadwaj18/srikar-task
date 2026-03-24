import React, { useState, useEffect } from 'react';
import { productionAPI } from '../services/api';

export default function ProductionPage() {
  const [productions, setProductions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    workOrderId: '',
    site: '',
    line: '',
    shift: 'Shift-1',
    plannedQty: 0
  });

  useEffect(() => {
    fetchProductions();
  }, []);

  const fetchProductions = async () => {
    setIsLoading(true);
    try {
      const response = await productionAPI.list();
      setProductions(response.data);
    } catch (err) {
      console.error('Failed to fetch productions:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await productionAPI.create(formData);
      await fetchProductions();
      setFormData({ workOrderId: '', site: '', line: '', shift: 'Shift-1', plannedQty: 0 });
      setShowForm(false);
    } catch (err) {
      console.error('Failed to create record:', err);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Not Started': 'bg-gray-100 text-gray-800',
      'In Progress': 'bg-yellow-100 text-yellow-800',
      'Hold': 'bg-orange-100 text-orange-800',
      'Completed': 'bg-green-100 text-green-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Production Visibility</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
        >
          {showForm ? 'Cancel' : 'New Work Order'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Create Work Order</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Work Order ID"
              value={formData.workOrderId}
              onChange={(e) => setFormData({ ...formData, workOrderId: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <input
              type="text"
              placeholder="Site"
              value={formData.site}
              onChange={(e) => setFormData({ ...formData, site: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <input
              type="text"
              placeholder="Line"
              value={formData.line}
              onChange={(e) => setFormData({ ...formData, line: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
            <select
              value={formData.shift}
              onChange={(e) => setFormData({ ...formData, shift: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="Shift-1">Shift-1</option>
              <option value="Shift-2">Shift-2</option>
              <option value="Shift-3">Shift-3</option>
            </select>
            <input
              type="number"
              placeholder="Planned Quantity"
              value={formData.plannedQty}
              onChange={(e) => setFormData({ ...formData, plannedQty: parseInt(e.target.value) })}
              className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <button
              type="submit"
              className="col-span-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg"
            >
              Create Work Order
            </button>
          </form>
        </div>
      )}

      {isLoading ? (
        <div className="text-center">Loading...</div>
      ) : (
        <div className="space-y-4">
          {productions.map((prod) => (
            <div key={prod._id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{prod.workOrderId}</h3>
                  <p className="text-sm text-gray-600">{prod.site} - Line {prod.line}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(prod.status)}`}>
                  {prod.status}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-4 text-sm text-gray-700 mb-4">
                <div>
                  <p className="text-xs text-gray-500">Planned</p>
                  <p className="font-semibold">{prod.plannedQty}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Completed</p>
                  <p className="font-semibold">{prod.completedQty}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">WIP</p>
                  <p className="font-semibold">{prod.wipQty}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Yield</p>
                  <p className="font-semibold">{prod.yield ? `${prod.yield}%` : 'N/A'}</p>
                </div>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{
                    width: `${prod.plannedQty > 0 ? (prod.completedQty / prod.plannedQty) * 100 : 0}%`
                  }}
                />
              </div>

              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg text-sm">
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
