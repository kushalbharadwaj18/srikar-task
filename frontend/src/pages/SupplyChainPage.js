import React, { useState, useEffect } from 'react';
import { supplyChainAPI } from '../services/api';

export default function SupplyChainPage() {
  const [records, setRecords] = useState([]);
  const [filters, setFilters] = useState({ status: '' });
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    poNumber: '',
    supplier: { name: '', code: '' },
    material: { name: '', quantity: 0, unitPrice: 0 }
  });

  useEffect(() => {
    fetchRecords();
  }, [filters]);

  const fetchRecords = async () => {
    setIsLoading(true);
    try {
      const response = await supplyChainAPI.list(filters);
      setRecords(response.data);
    } catch (err) {
      console.error('Failed to fetch records:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await supplyChainAPI.create(formData);
      await fetchRecords();
      setFormData({ poNumber: '', supplier: { name: '', code: '' }, material: { name: '', quantity: 0, unitPrice: 0 } });
      setShowForm(false);
    } catch (err) {
      console.error('Failed to create record:', err);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Draft': 'bg-gray-100 text-gray-800',
      'Approved': 'bg-blue-100 text-blue-800',
      'Released': 'bg-yellow-100 text-yellow-800',
      'Completed': 'bg-green-100 text-green-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Supply Chain & Materials</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
        >
          {showForm ? 'Cancel' : 'New PO'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Create Purchase Order</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="PO Number"
              value={formData.poNumber}
              onChange={(e) => setFormData({ ...formData, poNumber: e.target.value })}
              className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <input
              type="text"
              placeholder="Supplier Name"
              value={formData.supplier.name}
              onChange={(e) => setFormData({
                ...formData,
                supplier: { ...formData.supplier, name: e.target.value }
              })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <input
              type="text"
              placeholder="Supplier Code"
              value={formData.supplier.code}
              onChange={(e) => setFormData({
                ...formData,
                supplier: { ...formData.supplier, code: e.target.value }
              })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
            <input
              type="text"
              placeholder="Material Name"
              value={formData.material.name}
              onChange={(e) => setFormData({
                ...formData,
                material: { ...formData.material, name: e.target.value }
              })}
              className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <input
              type="number"
              placeholder="Quantity"
              value={formData.material.quantity}
              onChange={(e) => setFormData({
                ...formData,
                material: { ...formData.material, quantity: parseInt(e.target.value) }
              })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
            <input
              type="number"
              placeholder="Unit Price"
              value={formData.material.unitPrice}
              onChange={(e) => setFormData({
                ...formData,
                material: { ...formData.material, unitPrice: parseFloat(e.target.value) }
              })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
            <button
              type="submit"
              className="col-span-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg"
            >
              Create PO
            </button>
          </form>
        </div>
      )}

      <div className="mb-6">
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg"
        >
          <option value="">All Status</option>
          <option value="Draft">Draft</option>
          <option value="Approved">Approved</option>
          <option value="Released">Released</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {isLoading ? (
        <div className="text-center">Loading...</div>
      ) : (
        <div className="space-y-4">
          {records.map((record) => (
            <div key={record._id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{record.poNumber}</h3>
                  <p className="text-sm text-gray-600">{record.supplier?.name}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(record.status)}`}>
                  {record.status}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-4 text-sm text-gray-700">
                <div>
                  <p className="text-xs text-gray-500">Material</p>
                  <p className="font-semibold">{record.material?.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Quantity</p>
                  <p className="font-semibold">{record.material?.quantity}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Stock Available</p>
                  <p className="font-semibold">{record.inventory?.available || 0}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Expected Delivery</p>
                  <p className="font-semibold">{record.expectedDelivery ? new Date(record.expectedDelivery).toLocaleDateString() : 'N/A'}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
