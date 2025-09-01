import React from 'react';
import { useCanteen } from '../context/CanteenContext';
import OrderCard from '../components/OrderCard';
import { useNavigate } from 'react-router-dom';

const UserOrders: React.FC = () => {
  const { orders } = useCanteen();
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Orders</h1>
      {orders.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-gray-700">No Orders Yet</h2>
          <p className="text-gray-500 mt-2">Your placed orders will appear here.</p>
           <button onClick={() => navigate('/menu')} className="mt-6 bg-teal-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-teal-600 transition-colors">
             Order Now
            </button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserOrders;