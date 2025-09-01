
import React from 'react';
import { useCanteen } from '../context/CanteenContext';
import OrderCard from '../components/OrderCard';
import { OrderStatus } from '../types';

const AdminDashboard: React.FC = () => {
  const { orders, updateOrderStatus } = useCanteen();

  const getOrdersByStatus = (status: OrderStatus) =>
    orders.filter(order => order.status === status);

  const orderColumns: { title: string; status: OrderStatus }[] = [
    { title: 'Placed', status: OrderStatus.PLACED },
    { title: 'Preparing', status: OrderStatus.PREPARING },
    { title: 'Ready for Pickup', status: OrderStatus.READY },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        {orderColumns.map(({ title, status }) => (
          <div key={status} className="bg-gray-200 p-4 rounded-lg">
            <h2 className="text-xl font-bold text-gray-700 mb-4 text-center">{title}</h2>
            <div className="space-y-4">
              {getOrdersByStatus(status).length > 0 ? (
                getOrdersByStatus(status).map(order => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    isAdmin={true}
                    onStatusChange={updateOrderStatus}
                  />
                ))
              ) : (
                <p className="text-center text-gray-500 p-4 bg-white rounded-md">No orders in this stage.</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
