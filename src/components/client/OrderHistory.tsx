
import React, { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../../firebase';
import { getUserOrders, type Order } from '../../services/clientService';
import { Link } from 'react-router-dom';
import TableSkeletonLoader from '../TableSkeletonLoader'; // Import the skeleton loader

const OrderHistory: React.FC = () => {
    const [user] = useAuthState(auth);
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            getUserOrders(user.uid)
                .then(userOrders => {
                    setOrders(userOrders);
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error fetching user orders: ", error);
                    setLoading(false);
                });
        }
    }, [user]);

    if (loading) {
        // Use the new TableSkeletonLoader
        return <TableSkeletonLoader rows={5} cols={4} />;
    }

    if (orders.length === 0) {
        return <p>You have no recent orders.</p>;
    }

    return (
        <div className="bg-white shadow rounded-lg overflow-x-auto">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Order ID
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Date
                            </th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                            </th>
                            <th scope="col" className="relative px-6 py-3">
                                <span className="sr-only">View</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {orders.map((order) => (
                            <tr key={order.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                    <Link to={`/client/orders/${order.id}`} className="text-indigo-600 hover:text-indigo-900" aria-label={`View details for order ${order.id}`}>
                                        {order.id.substring(0, 8)}...
                                    </Link>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {/* @ts-ignore */}
                                    {order.createdAt?.toDate().toLocaleDateString() || 'N/A'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                        order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                        order.status === 'Submitted' ? 'bg-yellow-100 text-yellow-800' :
                                        order.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                                        'bg-gray-100 text-gray-800'
                                    }`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <Link to={`/client/orders/${order.id}`} className="text-indigo-600 hover:text-indigo-900" aria-label={`View details for order ${order.id}`}>
                                        View Details
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrderHistory;
