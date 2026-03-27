
import React from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../../firebase';
import Spinner from '../../components/Spinner';
import RecentQuotes from '../../components/client/RecentQuotes';

const ClientDashboard: React.FC = () => {
    const [user, loading] = useAuthState(auth);

    if (loading) {
        return <Spinner />;
    }

    if (!user) {
        return <div>Please log in to see your dashboard.</div>;
    }

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6">Your Dashboard</h1>
            <div className="grid grid-cols-1 gap-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Quote Requests</h2>
                    <RecentQuotes userId={user.uid} />
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;
