
import React, { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '../../firebase';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { doc, getDoc, type DocumentData } from 'firebase/firestore';
import { getUserOrders } from '../../services/clientService';
import QuickStats from '../../components/client/QuickStats';
import OrderCard from '../../components/client/OrderCard';
import Spinner from '../../components/Spinner';

const ClientDashboard: React.FC = () => {
  const [user, loading] = useAuthState(auth);
  const navigate = useNavigate();
  const [userData, setUserData] = useState<DocumentData | null>(null);
  const [orders, setOrders] = useState<DocumentData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const fetchData = async () => {
        // Fetch user profile
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setUserData(userDoc.data());
        }

        // Fetch user orders
        const userOrders = await getUserOrders(user.uid);
        setOrders(userOrders);
        setIsLoading(false);
      };

      fetchData();
    }
  }, [user]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  if (loading || isLoading) {
    return <Spinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-800">
              Welcome, {userData?.companyName || user?.displayName || 'Client'}
            </h1>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-md text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <QuickStats orders={orders} />

        {/* Quick Actions */}
        <div className="mb-8 flex space-x-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">New Quote</button>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg">View All Orders</button>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg">Update Profile</button>
        </div>

        {/* Recent Orders */}
        <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:px-6">
                <h2 className="text-lg leading-6 font-medium text-gray-900">
                    Recent Orders
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Here are your most recent quote requests.
                </p>
            </div>
            <div className="border-t border-gray-200">
                <div className="px-4 py-5 sm:px-6">
                    {orders.length > 0 ? (
                        orders.map(order => <OrderCard key={order.id} order={order} />)
                    ) : (
                        <p>You have no recent orders.</p>
                    )}
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};

export default ClientDashboard;
