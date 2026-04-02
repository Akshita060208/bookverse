import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, User, LogOut, Library, Heart, Upload } from 'lucide-react';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F9F6F0]/90 backdrop-blur-xl border-b border-[#DCD9D1]/50 py-4">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2" data-testid="header-logo-link">
          <BookOpen className="w-8 h-8 text-[#2C302E]" strokeWidth={1.5} />
          <span className="font-serif text-3xl font-medium text-[#1A1A1A]">Bookverse</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            to="/browse"
            className="font-sans font-medium text-[#4A4D4A] hover:text-[#1A1A1A] transition-colors flex items-center gap-2"
            data-testid="header-browse-link"
          >
            <Library className="w-4 h-4" strokeWidth={1.5} />
            Browse
          </Link>

          {user ? (
            <>
              <Link
                to="/dashboard"
                className="font-sans font-medium text-[#4A4D4A] hover:text-[#1A1A1A] transition-colors flex items-center gap-2"
                data-testid="header-dashboard-link"
              >
                <User className="w-4 h-4" strokeWidth={1.5} />
                Dashboard
              </Link>
              <Link
                to="/upload"
                className="font-sans font-medium text-[#4A4D4A] hover:text-[#1A1A1A] transition-colors flex items-center gap-2"
                data-testid="header-upload-link"
              >
                <Upload className="w-4 h-4" strokeWidth={1.5} />
                Upload
              </Link>
              <button
                onClick={handleLogout}
                className="font-sans font-medium text-[#C84B31] hover:text-[#A63A23] transition-colors flex items-center gap-2"
                data-testid="header-logout-button"
              >
                <LogOut className="w-4 h-4" strokeWidth={1.5} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="font-sans font-medium text-[#4A4D4A] hover:text-[#1A1A1A] transition-colors"
                data-testid="header-login-link"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-[#2C302E] text-[#F9F6F0] hover:bg-[#1A1A1A] px-6 py-2 font-sans font-medium transition-colors"
                data-testid="header-register-link"
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;