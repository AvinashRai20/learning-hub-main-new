import React, { useState } from 'react';
import { Search, Sun, Moon, Palette, Menu, X, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <header className={`sticky-header glass ${theme === 'light' ? 'bg-white/80' : 'bg-slate-900/80'} backdrop-blur-md border-b shadow-sm`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">LH</div>
            <span className="text-xl font-bold tracking-tight">LearningHub</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6 items-center">
            <Link to="/" className="hover:text-blue-500 font-medium">Home</Link>
            <Link to="/courses" className="hover:text-blue-500 font-medium">Courses</Link>
            <Link to="/exams" className="hover:text-blue-500 font-medium">Exams</Link>
            <Link to="/notes" className="hover:text-blue-500 font-medium">Notes</Link>
            <Link to="/videos" className="hover:text-blue-500 font-medium">Videos</Link>
            <Link to="/blog" className="hover:text-blue-500 font-medium">Blog</Link>
            <Link to="/about" className="hover:text-blue-500 font-medium">About</Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center relative group">
            <input
              type="text"
              placeholder="Search courses, notes..."
              className={`pl-10 pr-4 py-2 rounded-full border transition-all duration-300 outline-none ${
                isSearchFocused ? 'w-64 border-blue-500 ring-2 ring-blue-100' : 'w-48 border-gray-300'
              } ${theme !== 'light' ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50'}`}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
            <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
          </div>

          {/* Theme & Auth */}
          <div className="flex items-center gap-4">
            <div className="flex bg-gray-100 dark:bg-slate-800 p-1 rounded-full border border-gray-200 dark:border-slate-700">
              <button onClick={() => toggleTheme('light')} className={`p-1.5 rounded-full transition ${theme === 'light' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`} title="Light Mode">
                <Sun size={18} />
              </button>
              <button onClick={() => toggleTheme('dark')} className={`p-1.5 rounded-full transition ${theme === 'dark' ? 'bg-slate-700 shadow-sm text-purple-400' : 'text-gray-500'}`} title="Dark Mode">
                <Moon size={18} />
              </button>
              <button onClick={() => toggleTheme('mix')} className={`p-1.5 rounded-full transition ${theme === 'mix' ? 'bg-indigo-600 shadow-sm text-white' : 'text-gray-500'}`} title="Mix Mode">
                <Palette size={18} />
              </button>
            </div>

            <div className="hidden md:flex gap-2">
              <Link to="/login" className="px-4 py-2 text-sm font-semibold rounded-lg hover:bg-gray-100 transition">Log in</Link>
              <Link to="/signup" className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition shadow-md shadow-blue-200">Sign up</Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className={`md:hidden p-4 border-t ${theme === 'light' ? 'bg-white' : 'bg-slate-900'}`}>
          <nav className="flex flex-col gap-4">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/courses" onClick={() => setIsMenuOpen(false)}>Courses</Link>
            <Link to="/notes" onClick={() => setIsMenuOpen(false)}>Notes</Link>
            <Link to="/login" className="text-blue-600 font-bold" onClick={() => setIsMenuOpen(false)}>Login</Link>
            <Link to="/signup" className="bg-blue-600 text-white p-2 rounded text-center" onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
