
export interface User {
  id: number;
  username: string;
  role: 'user' | 'admin';
}

export interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export enum OrderStatus {
  PLACED = 'Placed',
  PREPARING = 'Preparing',
  READY = 'Ready for Pickup',
  COMPLETED = 'Completed',
}

export interface Order {
  id: string;
  token: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  orderTime: Date;
}