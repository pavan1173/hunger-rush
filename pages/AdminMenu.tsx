import React, { useState } from 'react';
import { useCanteen } from '../context/CanteenContext';
import { MenuItem } from '../types';

const AdminMenu: React.FC = () => {
  const { menuItems, addMenuItem } = useCanteen();
  const [newItem, setNewItem] = useState({ name: '', price: '', category: '', imageUrl: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewItem(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(newItem.price);
    if (newItem.name && !isNaN(price) && newItem.category) {
      addMenuItem({
        name: newItem.name,
        price: price,
        category: newItem.category,
        imageUrl: newItem.imageUrl || `https://picsum.photos/seed/${newItem.name.toLowerCase().replace(' ','')}/400/300`,
      });
      setNewItem({ name: '', price: '', category: '', imageUrl: '' });
    } else {
      alert("Please fill in all fields correctly.");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-lg shadow-md sticky top-28">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Menu Item</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" name="name" value={newItem.name} onChange={handleChange} placeholder="Item Name" className="w-full p-2 border rounded-md focus:ring-teal-500 focus:border-teal-500" required />
            <input type="number" name="price" value={newItem.price} onChange={handleChange} placeholder="Price" className="w-full p-2 border rounded-md focus:ring-teal-500 focus:border-teal-500" required />
            <input type="text" name="category" value={newItem.category} onChange={handleChange} placeholder="Category" className="w-full p-2 border rounded-md focus:ring-teal-500 focus:border-teal-500" required />
            <input type="text" name="imageUrl" value={newItem.imageUrl} onChange={handleChange} placeholder="Image URL (Optional)" className="w-full p-2 border rounded-md focus:ring-teal-500 focus:border-teal-500" />
            <button type="submit" className="w-full bg-teal-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-700 transition-colors">Add Item</button>
            </form>
        </div>
      </div>
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Manage Menu</h1>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-3">Image</th>
                <th className="p-3">Name</th>
                <th className="p-3">Category</th>
                <th className="p-3 text-right">Price</th>
              </tr>
            </thead>
            <tbody>
              {menuItems.map(item => (
                <tr key={item.id} className="border-b hover:bg-slate-50">
                  <td className="p-2">
                    <img src={item.imageUrl} alt={item.name} className="w-16 h-12 object-cover rounded-md"/>
                  </td>
                  <td className="p-2 font-semibold text-gray-700">{item.name}</td>
                  <td className="p-2 text-gray-600">{item.category}</td>
                  <td className="p-2 text-right font-medium">₹{item.price.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminMenu;