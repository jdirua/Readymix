
import React, { useState, useEffect } from 'react';
import ListSkeletonLoader from '../ListSkeletonLoader'; // Import the skeleton loader

// Define an interface for an activity item
interface ActivityItem {
    id: string;
    type: 'order' | 'message' | 'announcement';
    text: string;
    timestamp: Date;
}

// Placeholder function to fetch activity data
const fetchUserActivity = async (userId: string): Promise<ActivityItem[]> => {
    console.log(`Fetching activity for userId: ${userId}`);
    // In a real application, this would fetch data from a service
    return [
        { id: 'act1', type: 'order', text: 'Order #C4D5E6 status changed to Shipped', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000) },
        { id: 'act2', type: 'message', text: 'You have a new message regarding order #A1B2C3', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000) },
        { id: 'act3', type: 'announcement', text: 'System maintenance scheduled for this Sunday at 2 AM.', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
        { id: 'act4', type: 'order', text: 'New quote #Q9R8S7 has been created.', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
    ];
};

const ActivityFeed: React.FC<{ userId: string }> = ({ userId }) => {
    const [activities, setActivities] = useState<ActivityItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUserActivity(userId)
            .then(setActivities)
            .finally(() => setLoading(false));
    }, [userId]);

    const typeIcons = {
        order: <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>,
        message: <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>,
        announcement: <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.356a1.76 1.76 0 013.417-.592zM11 5.882V5.25a2.25 2.25 0 013-1.649l2.258 3.328a2.25 2.25 0 01-1.222 3.862M11 5.882l2.258 3.328a2.25 2.25 0 01-1.222 3.862"></path></svg>,
    };

    if (loading) return <ListSkeletonLoader items={4} />;

    return (
        <div className="bg-white shadow-lg rounded-lg p-4 mt-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
            <ul className="space-y-4">
                {activities.map(activity => (
                    <li key={activity.id} className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                            {typeIcons[activity.type]}
                        </div>
                        <div className="flex-1">
                            <p className="text-sm text-gray-700">{activity.text}</p>
                            <p className="text-xs text-gray-500">{activity.timestamp.toLocaleString()}</p>
                        </div>
                    </li>
                ))}
                 {activities.length === 0 && <p className='text-center text-gray-500'>No recent activity.</p>}
            </ul>
        </div>
    );
};

export default ActivityFeed;
