
import React from 'react';
import Chart from '../../components/admin/Chart';
import StatCard from '../../components/admin/StatCard';
import RecentActivities from '../../components/admin/RecentActivities';

const salesData = [
    { name: 'Jan', uv: 400, pv: 240, amt: 240 },
    { name: 'Feb', uv: 300, pv: 139, amt: 221 },
    { name: 'Mar', uv: 200, pv: 980, amt: 229 },
    { name: 'Apr', uv: 278, pv: 390, amt: 200 },
    { name: 'May', uv: 189, pv: 480, amt: 218 },
    { name: 'Jun', uv: 239, pv: 380, amt: 250 },
    { name: 'Jul', uv: 349, pv: 430, amt: 210 },
];

const AdminDashboard: React.FC = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Revenue" value="$40,586" />
                <StatCard title="New Quotes" value="152" />
                <StatCard title="Pending Approvals" value="12" />
                <StatCard title="New Clients" value="28" />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <Chart data={salesData} title="Monthly Sales" />
                <Chart data={salesData} title="Client Growth" />
            </div>

            {/* Recent Activities and Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <RecentActivities />
                </div>
                <div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <h3 className="font-bold mb-4">Quick Actions</h3>
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg mb-3">Manage Quotes</button>
                        <button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg">Approve Clients</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;

