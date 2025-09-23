import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Home', number: '1', color: 'bg-blue-500 text-white' },
    { path: '/sobre', label: 'Sobre', number: '2', color: 'bg-orange-500 text-white' },
    { path: '/servicos', label: 'Serviços', number: '3', color: 'bg-purple-600 text-white' },
    { path: '/formacao', label: 'Formação', number: '4', color: 'bg-green-500 text-white' },
    { path: '/clientes', label: 'Clientes', number: '5', color: 'bg-pink-500 text-white' },
    { path: '/parceiros', label: 'Parceiros', number: '6', color: 'bg-purple-800 text-white' },
    { path: '/contacto', label: 'Contacto', number: '7', color: 'bg-red-500 text-white' },
    { path: '/noticias', label: 'Notícias', number: '8', color: 'bg-green-400 text-white' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="bg-green-500 p-3 rounded-lg border-2 border-green-600">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <div className="ml-3">
              <div className="text-2xl font-bold text-gray-800">InSite</div>
              <div className="text-xs text-green-600 font-medium">Improving Every Day</div>
            </div>
          </Link>
          
          {/* Navigation */}
          <nav className="hidden lg:flex space-x-2">
            {menuItems.map((item) => (
              <Link 
                key={item.path}
                to={item.path} 
                className={`${item.color} px-4 py-2 rounded-md font-medium text-sm hover:opacity-90 transition-opacity duration-200 flex items-center space-x-2`}
              >
                <span className="bg-white text-gray-800 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  {item.number}
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
