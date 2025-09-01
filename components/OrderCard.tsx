import React from 'react';
import { Order, OrderStatus } from '../types';

interface OrderCardProps {
  order: Order;
  isAdmin?: boolean;
  onStatusChange?: (orderId: string, status: OrderStatus) => void;
}

const statusColors: Record<OrderStatus, string> = {
  [OrderStatus.PLACED]: 'bg-blue-100 text-blue-800 border-blue-400',
  [OrderStatus.PREPARING]: 'bg-amber-100 text-amber-800 border-amber-400',
  [OrderStatus.READY]: 'bg-green-100 text-green-800 border-green-400',
  [OrderStatus.COMPLETED]: 'bg-slate-200 text-slate-800 border-slate-400',
};

const nextStatus: Record<OrderStatus, OrderStatus | null> = {
    [OrderStatus.PLACED]: OrderStatus.PREPARING,
    [OrderStatus.PREPARING]: OrderStatus.READY,
    [OrderStatus.READY]: OrderStatus.COMPLETED,
    [OrderStatus.COMPLETED]: null,
}

const OrderCard: React.FC<OrderCardProps> = ({ order, isAdmin = false, onStatusChange }) => {

  const handleStatusUpdate = () => {
    const newStatus = nextStatus[order.status];
    if(newStatus && onStatusChange) {
      onStatusChange(order.id, newStatus);
    }
  }
  
  const cardStatusStyle = statusColors[order.status];

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${cardStatusStyle.split(' ')[2]}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800">Order #{order.id.split('-')[1]}</h3>
          <p className="text-sm text-gray-500">
            {order.orderTime.toLocaleString()}
          </p>
          <div className="mt-3 bg-slate-100 inline-block px-3 py-1 rounded-lg border border-slate-200">
            <span className="text-xs text-gray-500 font-medium">PICKUP TOKEN</span>
            <p className="text-xl font-bold tracking-wider text-teal-600">{order.token}</p>
          </div>
        </div>
        <span className={`px-3 py-1 text-sm font-semibold rounded-full self-start ${cardStatusStyle.substring(0, cardStatusStyle.lastIndexOf(' '))}`}>
          {order.status}
        </span>
      </div>
      <div className="mb-4">
        <ul className="space-y-2">
          {order.items.map(item => (
            <li key={item.id} className="flex justify-between text-gray-700">
              <span>{item.name} <span className="text-gray-500">x {item.quantity}</span></span>
              <span>₹{(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t pt-4 flex justify-between items-center">
        <span className="text-lg font-bold text-gray-900">Total: ₹{order.total.toFixed(2)}</span>
        {isAdmin && order.status !== OrderStatus.COMPLETED && onStatusChange && (
          <button 
            onClick={handleStatusUpdate}
            className="bg-teal-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors duration-300"
          >
            Mark as {nextStatus[order.status]}
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderCard;