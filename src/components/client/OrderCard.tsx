
import React, { useState } from 'react';
import { type DocumentData } from 'firebase/firestore';
import StatusBadge from './StatusBadge';
import OrderTimeline from './OrderTimeline';

interface OrderCardProps {
  order: DocumentData;
}

const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow mb-4">
      <div className="p-4 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="grid grid-cols-4 gap-4 items-center">
          <div>
            <p className="text-sm font-semibold text-gray-800">#{order.id.substring(0, 6)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">{new Date(order.createdAt.seconds * 1000).toLocaleDateString()}</p>
          </div>
          <div>
            <StatusBadge status={order.status} />
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold">${order.amount || 'N/A'}</p> 
          </div>
        </div>
      </div>
      {isExpanded && (
        <div className="border-t border-gray-200 p-4">
          <h4 className="font-bold mb-2">Order Details</h4>
          <p><strong>Project:</strong> {order.projectDescription}</p>
          <p><strong>Quantity:</strong> {order.quantity} m³</p>
          <h4 className="font-bold mt-4 mb-2">Order Timeline</h4>
          <OrderTimeline history={order.statusHistory} />
        </div>
      )}
    </div>
  );
};

export default OrderCard;
