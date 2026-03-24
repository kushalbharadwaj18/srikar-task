import React, { useEffect } from 'react';
import { useNavigate, useLocation, Link, Outlet } from 'react-router-dom';
import { useAuthStore } from '../stores';

export default function Layout() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated && !['/login', '/register'].includes(location.pathname)) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate, location.pathname]);

  if (!isAuthenticated || ['/login', '/register'].includes(location.pathname)) {
    return <Outlet />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white shadow-lg overflow-y-auto">
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-2xl font-bold">Nexgile</h1>
          <p className="text-gray-400 text-sm">Manufacturing Portal</p>
        </div>

        <nav className="mt-6">
          <Link
            to="/dashboard"
            className="block px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
          >
            📊 Dashboard
          </Link>
          <Link
            to="/programs"
            className="block px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
          >
            📋 Programs
          </Link>
          <Link
            to="/production"
            className="block px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
          >
            🏭 Production
          </Link>
          <Link
            to="/quality"
            className="block px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
          >
            ✓ Quality
          </Link>
          <Link
            to="/supply-chain"
            className="block px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
          >
            🚚 Supply Chain
          </Link>
          <Link
            to="/after-sales"
            className="block px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
          >
            🔧 After-Sales
          </Link>
          <Link
            to="/collaboration"
            className="block px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
          >
            💬 Collaboration
          </Link>
        </nav>

        <div className="absolute bottom-0 w-64 border-t border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-semibold text-sm">{user?.firstName} {user?.lastName}</p>
              <p className="text-gray-400 text-xs">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg text-sm"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
