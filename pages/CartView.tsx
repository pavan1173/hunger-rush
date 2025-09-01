import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCanteen } from '../context/CanteenContext';
import CartItem from '../components/CartItem';

const CartView: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal, placeOrder } = useCanteen();
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    const newOrder = placeOrder();
    if(newOrder) {
      navigate('/orders');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="text-center p-12 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-700">Your Cart is Empty</h2>
        <p className="text-gray-500 mt-2">Looks like you haven't added anything to your cart yet.</p>
        <button onClick={() => navigate('/menu')} className="mt-6 bg-teal-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-teal-600 transition-colors">
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-xl max-w-4xl mx-auto">
      <div className="p-6 border-b">
        <h1 className="text-3xl font-bold text-gray-800">Your Cart</h1>
      </div>
      <div className="divide-y">
        {cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
          />
        ))}
      </div>
      <div className="p-6 bg-slate-50 rounded-b-lg">
        <div className="flex justify-end items-center gap-6">
          <span className="text-xl font-semibold text-gray-800">Total:</span>
          <span className="text-3xl font-bold text-gray-900">₹{cartTotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-end mt-6">
          <button
            onClick={handlePlaceOrder}
            className="w-full sm:w-auto bg-green-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-600 transition-colors text-lg shadow-md"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartView;