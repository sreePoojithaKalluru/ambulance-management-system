import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, userType, logout } = useAuth();

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold">
            🚑 Ambulance Management
          </Link>
          <div className="flex space-x-6 items-center">
            <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
            <Link to="/about" className="hover:text-yellow-300 transition">About Us</Link>
            <Link to="/contact" className="hover:text-yellow-300 transition">Contact</Link>
            
            {user ? (
              <>
                <Link 
                  to={`/dashboard/${userType}`} 
                  className="hover:text-yellow-300 transition"
                >
                  Dashboard
                </Link>
                <button 
                  onClick={logout} 
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link 
                to="/login" 
                className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded transition"
              >
                Login / Sign Up
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

