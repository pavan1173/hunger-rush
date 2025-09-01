import React, { createContext, useState, useContext, ReactNode, useCallback, useEffect } from 'react';
import { MenuItem, CartItem, Order, OrderStatus } from '../types';
import { INITIAL_MENU_ITEMS } from '../constants';

interface CanteenContextType {
  menuItems: MenuItem[];
  cart: CartItem[];
  orders: Order[];
  addToCart: (item: MenuItem) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  removeFromCart: (itemId: number) => void;
  placeOrder: () => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  cartTotal: number;
  cartCount: number;
}

const CanteenContext = createContext<CanteenContextType | undefined>(undefined);

export const CanteenProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    try {
      const savedMenu = localStorage.getItem('canteenMenuItems');
      return savedMenu ? JSON.parse(savedMenu) : INITIAL_MENU_ITEMS;
    } catch (error) {
      console.error("Error reading menu from localStorage", error);
      return INITIAL_MENU_ITEMS;
    }
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const savedOrders = localStorage.getItem('canteenOrders');
      if (!savedOrders) return [];
      const parsedOrders = JSON.parse(savedOrders);
      // Dates are stored as strings in JSON, so we need to convert them back
      return parsedOrders.map((o: Order) => ({ ...o, orderTime: new Date(o.orderTime) }));
    } catch (error) {
      console.error("Error reading orders from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('canteenMenuItems', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('canteenOrders', JSON.stringify(orders));
  }, [orders]);


  const addToCart = useCallback((item: MenuItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback((itemId: number, quantity: number) => {
    setCart((prevCart) => {
      if (quantity <= 0) {
        return prevCart.filter((item) => item.id !== itemId);
      }
      return prevCart.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      );
    });
  }, []);
  
  const removeFromCart = useCallback((itemId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  }, []);

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const placeOrder = useCallback(() => {
    if (cart.length === 0) return null;
    const newOrder: Order = {
      id: `AU-${Date.now()}`,
      token: String(Math.floor(1000 + Math.random() * 9000)),
      items: [...cart],
      total: cartTotal,
      status: OrderStatus.PLACED,
      orderTime: new Date(),
    };
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    setCart([]);
    return newOrder;
  }, [cart, cartTotal]);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) => (order.id === orderId ? { ...order, status } : order))
    );
  }, []);
  
  const addMenuItem = useCallback((item: Omit<MenuItem, 'id'>) => {
    setMenuItems(prev => [...prev, {...item, id: Date.now()}]);
  }, []);

  const value = {
    menuItems,
    cart,
    orders,
    addToCart,
    updateQuantity,
    removeFromCart,
    placeOrder,
    updateOrderStatus,
    addMenuItem,
    cartTotal,
    cartCount,
  };

  return <CanteenContext.Provider value={value}>{children}</CanteenContext.Provider>;
};

export const useCanteen = (): CanteenContextType => {
  const context = useContext(CanteenContext);
  if (context === undefined) {
    throw new Error('useCanteen must be used within a CanteenProvider');
  }
  return context;
};