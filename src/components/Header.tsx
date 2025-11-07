import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAdmin } = useAuth();

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'social', label: 'Social' },
  ];

  if (isAdmin) {
    navItems.push({ id: 'admin', label: 'Admin Panel' });
  }

  return (
    <header className="bg-gradient-to-r from-orange-600 to-orange-500 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-18">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="relative">
              <span className="text-2xl md:text-3xl font-black text-white drop-shadow-lg tracking-tighter">
                RentAMaid
              </span>
              <span className="text-2xl md:text-3xl font-black text-blue-300">
                247
              </span>
              <div className="absolute -inset-1 bg-white/20 blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            </div>
            <span className="ml-2 px-2.5 py-1 bg-blue-600 text-white text-xs font-bold rounded-full shadow-md">
              24/7
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative px-5 py-2.5 text-base font-bold transition-all duration-300 rounded-full ${
                  currentPage === item.id
                    ? 'text-white bg-blue-600 shadow-xl shadow-blue-600/40'
                    : 'text-orange-50 hover:text-white hover:bg-white/20'
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-12 h-1 bg-white rounded-full"></span>
                )}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-lg bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X size={26} className="text-white" />
            ) : (
              <Menu size={26} className="text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Clean & Minimal */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-gradient-to-r from-gray-800/100 to-gray-600/80 shadow-2xl border-t-4 border-blue-500">
          <nav className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-5 py-3 rounded-xl text-lg font-semibold transition-all duration-200 flex items-center justify-between ${
                  currentPage === item.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/50'
                    : 'text-white hover:bg-white/50'
                }`}
              >
                <span className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-white  rounded-full mr-3"></span>
                  {item.label}
                </span>
                {item.id === 'admin' && (
                  <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full font-bold">
                    ADMIN
                  </span>
                )}
              </button>
            ))}
          </nav>
          <div className="px-4 pb-3">
            <div className="h-1 bg-gradient-to-r from-blue-400 via-transparent to-transparent rounded-full"></div>
          </div>
        </div>
      )}
    </header>
  );
}
