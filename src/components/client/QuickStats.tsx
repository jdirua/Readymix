
import React from 'react';
import { type DocumentData } from 'firebase/firestore';

interface QuickStatsProps {
  orders: DocumentData[];
}

const QuickStats: React.FC<QuickStatsProps> = ({ orders }) => {
  const getTotalOrders = () => orders.length;
  const getPendingOrders = () => orders.filter(o => o.status === 'Submitted' || o.status === 'Reviewed').length;
  const getCompletedOrders = () => orders.filter(o => o.status === 'Completed').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500 text-sm font-medium">Total Orders</h3>
        <p className="text-3xl font-bold">{getTotalOrders()}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500 text-sm font-medium">Pending Orders</h3>
        <p className="text-3xl font-bold">{getPendingOrders()}</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-gray-500 text-sm font-medium">Completed Orders</h3>
        <p className="text-3xl font-bold">{getCompletedOrders()}</p>
      </div>
    </div>
  );
};

export default QuickStats;
