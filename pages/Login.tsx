import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Logo: React.FC<{ className?: string }> = ({ className = "h-10" }) => (
    <div className={`flex items-center gap-2 font-black text-2xl ${className}`}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-teal-500">
            <path d="M13.5 2.06262C13.5 2.06262 13.5 6.06262 15.5 8.06262C17.5 10.0626 20.5 10.0626 20.5 10.0626" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10.5 14.0626C10.5 14.0626 10.5 18.0626 8.5 20.0626C6.5 22.0626 3.5 22.0626 3.5 22.0626" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 22.0626V3.06262C12 3.06262 10.5 2.06262 8.5 2.06262C6.5 2.06262 4.5 3.56262 4.5 5.56262C4.5 7.56262 6 9.06262 8.5 9.06262C11 9.06262 12 11.0626 12 11.0626" stroke="url(#paint0_linear_login_logo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <defs>
                <linearGradient id="paint0_linear_login_logo" x1="8.25" y1="2.06262" x2="8.25" y2="22.0626" gradientUnits="userSpaceOnUse">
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

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || null;

  useEffect(() => {
    // If user is already logged in, redirect them
    if (currentUser) {
        if(currentUser.role === 'admin') navigate('/admin');
        else navigate('/menu');
    }
  }, [currentUser, navigate]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const user = await login(username, password);
      // Redirect to the page they were trying to access, or a default page based on role
      if (from) {
        navigate(from, { replace: true });
      } else {
        navigate(user.role === 'admin' ? '/admin' : '/menu', { replace: true });
      }
    } catch (err: any) {
      setError(err.message || 'Failed to log in');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
        <div className="text-center mb-8">
            <Logo className="h-16 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-800">Welcome Back!</h1>
            <p className="text-gray-500 mt-1">Sign in to continue your delicious journey.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              required
              autoComplete="username"
            />
          </div>
          <div>
            <label htmlFor="password"className="block text-sm font-medium text-gray-700">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              required
              autoComplete="current-password"
            />
          </div>
          
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-500 hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-teal-300 transition-colors"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>
        </form>
         <div className="mt-6 text-center text-sm text-gray-500 bg-slate-100 p-3 rounded-md border border-slate-200">
            <p className="font-semibold">Demo Credentials:</p>
            <p><b>User:</b> student / <b>Pass:</b> password</p>
            <p><b>Admin:</b> admin / <b>Pass:</b> admin</p>
        </div>
      </div>
    </div>
  );
};

export default Login;