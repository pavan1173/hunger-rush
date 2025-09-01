import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useCanteen } from '../context/CanteenContext';
import { useAuth } from '../context/AuthContext';

const CartIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const Logo: React.FC<{ className?: string }> = ({ className = "h-10" }) => (
    <div className={`flex items-center gap-2 font-black text-2xl ${className}`}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-teal-500">
            <path d="M13.5 2.06262C13.5 2.06262 13.5 6.06262 15.5 8.06262C17.5 10.0626 20.5 10.0626 20.5 10.0626" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10.5 14.0626C10.5 14.0626 10.5 18.0626 8.5 20.0626C6.5 22.0626 3.5 22.0626 3.5 22.0626" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 22.0626V3.06262C12 3.06262 10.5 2.06262 8.5 2.06262C6.5 2.06262 4.5 3.56262 4.5 5.56262C4.5 7.56262 6 9.06262 8.5 9.06262C11 9.06262 12 11.0626 12 11.0626" stroke="url(#paint0_linear_header_logo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <defs>
                <linearGradient id="paint0_linear_header_logo" x1="8.25" y1="2.06262" x2="8.25" y2="22.0626" gradientUnits="userSpaceOnUse">
                <stop stopColor="#f59e0b"/>
                <stop offset="1" stopColor="#ef4444"/>
                </linearGradient>
            </defs>
        </svg>
        <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
            Hunger Rush
        </span>
    </div>
);

const Header: React.FC = () => {
  const { cartCount } = useCanteen();
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isAdminView, setIsAdminView] = useState(location.pathname.includes('/admin'));

  useEffect(() => {
    setIsAdminView(location.pathname.includes('/admin'));
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  const activeLinkStyle = {
    color: '#14b8a6', // teal-500
    borderColor: '#14b8a6',
  };

  if (!currentUser) return null;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <NavLink to={isAdminView ? '/admin' : '/menu'} className="flex items-center gap-3">
          <Logo className="h-10 w-auto" />
        </NavLink>

        <nav className="hidden md:flex items-center gap-6">
          {isAdminView ? (
            <>
              <NavLink to="/admin" style={({ isActive }) => (isActive ? activeLinkStyle : {})} className="text-gray-600 hover:text-teal-500 font-medium border-b-2 border-transparent transition-colors">Dashboard</NavLink>
              <NavLink to="/admin/menu" style={({ isActive }) => (isActive ? activeLinkStyle : {})} className="text-gray-600 hover:text-teal-500 font-medium border-b-2 border-transparent transition-colors">Manage Menu</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/menu" style={({ isActive }) => (isActive ? activeLinkStyle : {})} className="text-gray-600 hover:text-teal-500 font-medium border-b-2 border-transparent transition-colors">Menu</NavLink>
              <NavLink to="/orders" style={({ isActive }) => (isActive ? activeLinkStyle : {})} className="text-gray-600 hover:text-teal-500 font-medium border-b-2 border-transparent transition-colors">My Orders</NavLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {!isAdminView && (
             <NavLink to="/cart" className="relative text-gray-600 hover:text-teal-500">
                <CartIcon />
                {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                </span>
                )}
            </NavLink>
          )}

          {currentUser.role === 'admin' && (
             <div className="flex items-center gap-2 bg-slate-200 rounded-full p-1">
                <NavLink to="/menu" className={`px-3 py-1 text-sm rounded-full transition-colors ${!isAdminView ? 'bg-white shadow text-teal-600' : 'text-gray-600'}`}>User</NavLink>
                <NavLink to="/admin" className={`px-3 py-1 text-sm rounded-full transition-colors ${isAdminView ? 'bg-white shadow text-indigo-600' : 'text-gray-600'}`}>Admin</NavLink>
             </div>
          )}

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-600 hidden sm:inline">Hi, {currentUser.username}</span>
            <button onClick={handleLogout} className="bg-red-500 text-white text-sm font-semibold px-3 py-1.5 rounded-lg hover:bg-red-600 transition-colors">
              Logout
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;