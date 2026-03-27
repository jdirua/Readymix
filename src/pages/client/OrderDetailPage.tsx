
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrderById } from '../../services/clientService';
import type { Order } from '../../services/clientService';
import MessageThread from '../../components/client/MessageThread';

const OrderDetailPage: React.FC = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (orderId) {
            getOrderById(orderId)
                .then(setOrder)
                .finally(() => setLoading(false));
        }
    }, [orderId]);

    if (loading) {
        return <div className="text-center py-10">Loading order details...</div>;
    }

    if (!order) {
        return <div className="text-center py-10">Order not found.</div>;
    }

    // Placeholder for the sales rep ID, which would normally come from the order data
    const salesRepId = "sales_rep_1";

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
                <Link to="/client/orders" className="text-blue-600 hover:underline">&larr; Back to Orders</Link>
            </div>

            <div className="bg-white shadow-lg rounded-lg p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">Order Details</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div><span className="font-semibold">Order ID:</span> {order.id}</div>
                    <div><span className="font-semibold">Status:</span> <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">{order.status}</span></div>
                    <div><span className="font-semibold">Created At:</span> {order.createdAt.toDate().toLocaleDateString()}</div>
                    {/* Add more order details here as needed */}
                </div>
            </div>

            <MessageThread orderId={order.id} salesRepId={salesRepId} />
        </div>
    );
};

export default OrderDetailPage;
