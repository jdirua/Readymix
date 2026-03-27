import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';

const AdminLayout: React.FC = () => {
  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-gray-800 text-white flex flex-col">
        <div className="p-4 text-2xl font-bold">Admin Panel</div>
        <nav className="flex-1 px-2 py-4 space-y-2">
          <Link to="/admin/dashboard" className="block px-4 py-2 rounded-lg hover:bg-gray-700">Dashboard</Link>
          <Link to="/admin/submissions" className="block px-4 py-2 rounded-lg hover:bg-gray-700">Submissions</Link>
          <Link to="/admin/content" className="block px-4 py-2 rounded-lg hover:bg-gray-700">Content</Link>
        </nav>
        <div className="p-4">
          <button onClick={handleLogout} className="w-full bg-red-500 text-white px-4 py-2 rounded-lg">Logout</button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
