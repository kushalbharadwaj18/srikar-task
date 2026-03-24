import React, { useState, useEffect } from 'react';
import { analyticsAPI } from '../services/api';

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await analyticsAPI.executiveDashboard();
        setDashboard(response.data);
      } catch (err) {
        setError('Failed to load dashboard');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (error) {
    return <div className="text-red-600 p-4">{error}</div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Executive Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {dashboard?.programHealth?.map((item, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm font-semibold">{item._id} Status</p>
            <p className="text-3xl font-bold text-blue-600">{item.count}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">On-Time Delivery</h2>
          <div className="text-4xl font-bold text-green-600">
            {dashboard?.onTimeDelivery?.onTimeCount}/{dashboard?.onTimeDelivery?.totalCount}
          </div>
          <p className="text-gray-600 mt-2">Programs on schedule</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quality Issues by Severity</h2>
          <div className="space-y-2">
            {dashboard?.qualityTrends?.map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span className="text-gray-700">{item._id}</span>
                <span className="font-semibold">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Capacity Utilization</h2>
          <div className="text-4xl font-bold text-blue-600">
            {(dashboard?.capacityUtilization?.utilizationRate * 100).toFixed(1)}%
          </div>
          <p className="text-gray-600 mt-2">Production efficiency</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Service KPIs</h2>
          <div className="space-y-2">
            {dashboard?.serviceKPIs?.slice(0, 3).map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span className="text-gray-700">{item._id}</span>
                <span className="font-semibold">{item.count} tickets</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
