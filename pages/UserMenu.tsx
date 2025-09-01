import React, { useState } from 'react';
import { useCanteen } from '../context/CanteenContext';
import MenuItemCard from '../components/MenuItemCard';

const UserMenu: React.FC = () => {
  const { menuItems, addToCart } = useCanteen();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMenuItems = menuItems.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div 
        className="relative rounded-xl overflow-hidden mb-8 h-56 md:h-64 bg-gradient-to-r from-teal-400 to-cyan-500 shadow-lg"
        role="banner"
        aria-label="Promotional banner"
      >
        <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-center items-center text-white p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-center drop-shadow-md">Feeling Hungry?</h1>
          <p className="text-lg md:text-xl mt-2 text-center drop-shadow-sm">Order in a rush, eat with pleasure.</p>
        </div>
      </div>

      <div className="mb-8">
        <input 
          type="text"
          placeholder="Search for your favorite food or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-4 text-lg border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-shadow"
          aria-label="Search menu items"
        />
      </div>


      <h2 className="text-3xl font-bold text-gray-800 mb-6">Today's Menu</h2>
      {filteredMenuItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredMenuItems.map((item) => (
            <MenuItemCard key={item.id} item={item} onAddToCart={addToCart} />
          ))}
        </div>
      ) : (
        <div className="text-center p-12 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-700">No results found</h2>
            <p className="text-gray-500 mt-2">Try adjusting your search terms.</p>
        </div>
      )}
    </div>
  );
};

export default UserMenu;