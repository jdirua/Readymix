
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrderById } from '../../services/clientService';
import { type DocumentData } from 'firebase/firestore';
import Spinner from '../../components/Spinner';
import OrderTimeline from '../../components/client/OrderTimeline';

const OrderDetail: React.FC = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const navigate = useNavigate();
    const [order, setOrder] = useState<DocumentData | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            if (orderId) {
                const orderData = await getOrderById(orderId);
                setOrder(orderData);
                setIsLoading(false);
            }
        };
        fetchOrder();
    }, [orderId]);

    const handleReorder = () => {
        if (order) {
            navigate('/client/new-quote', { state: { orderData: order } });
        }
    };

    if (isLoading) {
        return <Spinner />;
    }

    if (!order) {
        return <p>Order not found.</p>;
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Order Details</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="bg-white shadow rounded-lg p-6 mb-6">
                        <h2 className="text-lg font-bold mb-4">Order Information</h2>
                        <p><strong>Project Description:</strong> {order.projectDescription}</p>
                        <p><strong>Quantity:</strong> {order.quantity} m³</p>
                        {/* Further details */}
                    </div>
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-bold mb-4">Status Timeline</h2>
                        <OrderTimeline history={order.statusHistory || []} />
                    </div>
                </div>
                <div>
                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-lg font-bold mb-4">Actions</h2>
                        <button onClick={handleReorder} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg mb-3">Re-order</button>
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg mb-3">Download Quote</button>
                        <button className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg">Request Status Update</button>
                    </div>
                    <div className="bg-white shadow rounded-lg p-6 mt-6">
                        <h2 className="text-lg font-bold mb-4">Communication</h2>
                        <p className="text-sm text-gray-500">No messages yet.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetail;
