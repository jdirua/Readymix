
import React from 'react';

interface Activity {
    id: number | string;
    user: string;
    action: string;
    timestamp: string;
}

const recentActivities: Activity[] = [
    { id: 1, user: 'Admin User', action: 'Updated quote #A5B4C3', timestamp: '2 hours ago' },
    { id: 2, user: 'Admin User', action: 'Approved new client registration', timestamp: '5 hours ago' },
    { id: 3, user: 'Admin User', action: 'Generated a sales report', timestamp: '1 day ago' },
];

const RecentActivities: React.FC = () => {
    return (
        <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold mb-4">Recent Activities</h3>
            <ul>
                {recentActivities.map(activity => (
                    <li key={activity.id} className="border-b last:border-b-0 py-2">
                        <p className="text-sm"><span className="font-semibold">{activity.user}</span> {activity.action}</p>
                        <p className="text-xs text-gray-500">{activity.timestamp}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default RecentActivities;
