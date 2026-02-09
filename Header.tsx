
import React, { useState } from 'react';
import { Search, ShoppingCart, User as UserIcon, Heart, Menu, X, ChevronDown, LayoutDashboard } from 'lucide-react';
import { AppRoute, User } from '../types';
import { CATEGORIES } from '../constants';

interface HeaderProps {
  cartCount: number;
  onNavigate: (route: string) => void;
  onOpenCart: () => void;
  onSearch: (query: string) => void;
  user: User | null;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onNavigate, onOpenCart, onSearch, user }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="bg-emerald-600 text-white text-xs py-2 px-4 text-center font-medium flex justify-center items-center gap-4">
        <span>✨ Everything in one place - Free Delivery on orders over Rs. 5000! ✨</span>
        {user?.role === 'admin' && (
          <button 
            onClick={() => onNavigate(AppRoute.DASHBOARD)}
            className="hidden lg:flex items-center gap-1 bg-white/20 px-2 py-0.5 rounded text-[10px] hover:bg-white/30 transition-all font-bold"
          >
            <LayoutDashboard className="w-3 h-3" /> Admin Dashboard
          </button>
        )}
      </div>

      <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-4">
        <div 
          onClick={() => onNavigate(AppRoute.HOME)}
          className="flex-shrink-0 cursor-pointer group"
        >
          <h1 className="text-2xl font-black text-emerald-700 tracking-tighter transition-transform group-hover:scale-105">
            SubKuch<span className="text-orange-500">.pk</span>
          </h1>
        </div>

        <div className="hidden md:flex flex-grow max-w-xl">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search for apparel, gadgets, toys..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold hover:bg-emerald-700 transition-colors">
              Search
            </button>
          </form>
        </div>

        <div className="flex items-center gap-2 md:gap-6">
          <button 
            onClick={() => onNavigate(user ? AppRoute.ACCOUNT : AppRoute.LOGIN)}
            className="hidden md:flex flex-col items-center text-gray-600 hover:text-emerald-600 transition-colors"
          >
            <UserIcon className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase mt-0.5">{user ? user.name.split(' ')[0] : 'Sign In'}</span>
          </button>
          <button 
            onClick={() => onNavigate(user ? AppRoute.ACCOUNT : AppRoute.LOGIN)}
            className="hidden md:flex flex-col items-center text-gray-600 hover:text-emerald-600 transition-colors"
          >
            <Heart className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase mt-0.5">Wishlist</span>
          </button>
          <button 
            onClick={onOpenCart}
            className="relative flex flex-col items-center text-gray-600 hover:text-emerald-600 transition-colors"
          >
            <div className="relative">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden md:block text-[10px] font-bold uppercase mt-0.5">Cart</span>
          </button>
          
          <button 
            className="md:hidden text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <nav className="hidden md:block border-t border-gray-50">
        <div className="container mx-auto px-4 flex items-center gap-8 py-3 overflow-x-auto no-scrollbar">
          <button 
            onClick={() => onNavigate(AppRoute.SHOP)}
            className="flex items-center gap-1.5 text-sm font-semibold text-gray-800 hover:text-emerald-600 whitespace-nowrap"
          >
            All Products
          </button>
          {CATEGORIES.map(cat => (
            <button 
              key={cat.id}
              onClick={() => onNavigate(`${AppRoute.SHOP}?category=${cat.id}`)}
              className="text-sm font-medium text-gray-600 hover:text-emerald-600 whitespace-nowrap"
            >
              {cat.name}
            </button>
          ))}
        </div>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 p-4 shadow-xl">
           <form onSubmit={handleSearchSubmit} className="relative w-full mb-6">
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          </form>
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Shop Categories</h3>
            <div className="grid grid-cols-2 gap-3">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => { onNavigate(`${AppRoute.SHOP}?category=${cat.id}`); setIsMenuOpen(false); }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 text-left hover:bg-emerald-50 hover:text-emerald-700 transition-all"
                >
                  <span className="text-lg">{cat.icon}</span>
                  <span className="text-sm font-medium">{cat.name}</span>
                </button>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-100 flex flex-col gap-4">
               <button 
                onClick={() => { onNavigate(user ? AppRoute.ACCOUNT : AppRoute.LOGIN); setIsMenuOpen(false); }}
                className="flex items-center gap-3 font-medium text-gray-700"
              >
                <UserIcon className="w-5 h-5 text-emerald-600" /> {user ? 'My Profile' : 'Sign In'}
              </button>
              {user?.role === 'admin' && (
                <button 
                  onClick={() => { onNavigate(AppRoute.DASHBOARD); setIsMenuOpen(false); }}
                  className="flex items-center gap-3 font-medium text-gray-700"
                >
                  <LayoutDashboard className="w-5 h-5 text-emerald-600" /> Admin Dashboard
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
