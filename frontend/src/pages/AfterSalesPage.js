import React, { useState, useEffect } from 'react';
import { afterSalesAPI } from '../services/api';

export default function AfterSalesPage() {
  const [tickets, setTickets] = useState([]);
  const [filters, setFilters] = useState({ type: '', status: '' });
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    ticketNumber: '',
    type: 'RMA',
    customer: { name: '', contact: '', email: '' },
    product: { serialNumber: '', partNumber: '' }
  });

  useEffect(() => {
    fetchTickets();
  }, [filters]);

  const fetchTickets = async () => {
    setIsLoading(true);
    try {
      const response = await afterSalesAPI.list(filters);
      setTickets(response.data);
    } catch (err) {
      console.error('Failed to fetch tickets:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await afterSalesAPI.create(formData);
      await fetchTickets();
      setFormData({
        ticketNumber: '',
        type: 'RMA',
        customer: { name: '', contact: '', email: '' },
        product: { serialNumber: '', partNumber: '' }
      });
      setShowForm(false);
    } catch (err) {
      console.error('Failed to create ticket:', err);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Open': 'bg-red-100 text-red-800',
      'In Progress': 'bg-yellow-100 text-yellow-800',
      'Resolved': 'bg-blue-100 text-blue-800',
      'Closed': 'bg-green-100 text-green-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">After-Sales Service</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
        >
          {showForm ? 'Cancel' : 'New Ticket'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Create Service Ticket</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Ticket Number"
              value={formData.ticketNumber}
              onChange={(e) => setFormData({ ...formData, ticketNumber: e.target.value })}
              className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="RMA">RMA</option>
              <option value="Repair">Repair</option>
              <option value="Warranty">Warranty</option>
              <option value="Spare Parts">Spare Parts</option>
            </select>
            <input
              type="text"
              placeholder="Customer Name"
              value={formData.customer.name}
              onChange={(e) => setFormData({
                ...formData,
                customer: { ...formData.customer, name: e.target.value }
              })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
            <input
              type="email"
              placeholder="Customer Email"
              value={formData.customer.email}
              onChange={(e) => setFormData({
                ...formData,
                customer: { ...formData.customer, email: e.target.value }
              })}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
            <input
              type="text"
              placeholder="Product Serial Number"
              value={formData.product.serialNumber}
              onChange={(e) => setFormData({
                ...formData,
                product: { ...formData.product, serialNumber: e.target.value }
              })}
              className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg"
            />
            <button
              type="submit"
              className="col-span-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg"
            >
              Create Ticket
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <select
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg"
        >
          <option value="">All Types</option>
          <option value="RMA">RMA</option>
          <option value="Repair">Repair</option>
          <option value="Warranty">Warranty</option>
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
          <option value="Closed">Closed</option>
        </select>
      </div>

      {isLoading ? (
        <div className="text-center">Loading...</div>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <div key={ticket._id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{ticket.ticketNumber}</h3>
                  <p className="text-sm text-gray-600">{ticket.customer?.name}</p>
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded-full text-sm font-semibold bg-gray-100 text-gray-800">
                    {ticket.type}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(ticket.status)}`}>
                    {ticket.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm text-gray-700">
                <div>
                  <p className="text-xs text-gray-500">Serial Number</p>
                  <p className="font-semibold">{ticket.product?.serialNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="font-semibold text-blue-600">{ticket.customer?.email}</p>
                </div>
                <div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg text-sm">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
