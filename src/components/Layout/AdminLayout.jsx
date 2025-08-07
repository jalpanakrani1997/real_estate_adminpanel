import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  Building2, 
  Users, 
  X, 
  Image as ImageIcon, 
  Newspaper, 
  Mail, 
  Menu,
  Home,
  Info
} from 'lucide-react';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', icon: Home, path: '/dashboard' },
    { name: 'Projects', icon: Building2, path: '/projects' },
    { name: 'Users', icon: Users, path: '/users' },
    { name: 'Home Page', icon: Home, path: '/home-page' },
    { name: 'About Page', icon: Info, path: '/about-page' },
    { name: 'Media Page', icon: ImageIcon, path: '/media' },
    { name: 'Blog', icon: Newspaper, path: '/blog' },
    { name: 'Contacts', icon: Mail, path: '/contacts' },
    { name: 'Plotting', icon: Building2, path: '/plotting' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white font-sans flex">
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-30 lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 bg-gray-900 w-64 p-4 flex flex-col border-r border-gray-700 
        transform transition-transform duration-300 ease-in-out z-40 
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:flex
      `}>
        {/* Logo */}
        <div className="flex justify-between items-center mb-10">
          <div className="text-2xl font-bold p-2 tracking-wider">REALESTATE.</div>
          <button 
            onClick={() => setIsSidebarOpen(false)} 
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-grow">
          <ul>
            {navItems.map(item => (
              <li key={item.name} className="mb-1">
                <Link
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors
                    ${isActive(item.path) 
                      ? 'bg-indigo-500 text-white shadow-lg' 
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                    }
                  `}
                >
                  <item.icon size={20} />
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 lg:ml-64">
        {/* Mobile header */}
        <header className="sticky top-0 bg-gray-900/80 backdrop-blur-md z-20 border-b border-gray-700 p-4 lg:hidden">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setIsSidebarOpen(true)} 
              className="text-gray-300 hover:text-white"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-semibold text-white">Admin Panel</h1>
            <div className="w-6"></div>
          </div>
        </header>

        {/* Page content */}
        <div className="p-4 sm:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout; 