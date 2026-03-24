import React, { useState, useEffect } from 'react';
import { collaborationAPI } from '../services/api';

export default function CollaborationPage() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'Thread'
  });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setIsLoading(true);
    try {
      const response = await collaborationAPI.list({});
      setItems(response.data);
    } catch (err) {
      console.error('Failed to fetch items:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.length > 0) {
      try {
        const response = await collaborationAPI.search(query);
        setItems(response.data);
      } catch (err) {
        console.error('Search failed:', err);
      }
    } else {
      await fetchItems();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await collaborationAPI.create(formData);
      await fetchItems();
      setFormData({ title: '', content: '', type: 'Thread' });
      setShowForm(false);
    } catch (err) {
      console.error('Failed to create item:', err);
    }
  };

  const getTypeColor = (type) => {
    const colors = {
      'Thread': 'bg-blue-100 text-blue-800',
      'Document': 'bg-purple-100 text-purple-800',
      'Announcement': 'bg-red-100 text-red-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Collaboration</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
        >
          {showForm ? 'Cancel' : 'New Item'}
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search collaboration items..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
        />
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Create Collaboration Item</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="Thread">Thread</option>
              <option value="Document">Document</option>
              <option value="Announcement">Announcement</option>
            </select>
            <input
              type="text"
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              required
            />
            <textarea
              placeholder="Content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              rows="5"
              required
            />
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg"
            >
              Create Item
            </button>
          </form>
        </div>
      )}

      {isLoading ? (
        <div className="text-center">Loading...</div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item._id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
                  <p className="text-sm text-gray-600">by {item.author?.firstName} {item.author?.lastName}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getTypeColor(item.type)}`}>
                  {item.type}
                </span>
              </div>

              <p className="text-gray-700 mb-4">{item.content}</p>

              <div className="flex justify-between items-center text-sm text-gray-600">
                <span>📅 {new Date(item.createdAt).toLocaleDateString()}</span>
                <div className="space-x-2">
                  <span className="inline-block">💬 {item.messages?.length || 0} messages</span>
                  <button className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1 px-3 rounded text-sm">
                    View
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
