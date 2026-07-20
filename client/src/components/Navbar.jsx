import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="border-b border-[#2A3438] px-6 py-4 flex items-center justify-between bg-[#0d1219]/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
      <Link to="/" className="font-display text-2xl tracking-tight text-paper">
        Expensify
      </Link>
      {user && (
        <div className="flex items-center gap-4 text-sm">
          <span className="text-sand/70">Namaste, {user.name.split(' ')[0]}</span>
          <button onClick={handleLogout} className="btn-danger rounded-full border border-sand/10 px-4 py-2 text-sm transition hover:border-sand/30">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
