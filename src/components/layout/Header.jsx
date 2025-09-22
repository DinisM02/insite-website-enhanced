import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-green-600 p-2 rounded-lg">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold text-gray-800">InSite</span>
              <div className="text-xs text-green-600 font-medium">Improving Every Day</div>
            </div>
          </Link>
          
          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-green-50"
            >
              Home
            </Link>
            <Link 
              to="/sobre" 
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-green-50"
            >
              Sobre
            </Link>
            <Link 
              to="/servicos" 
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-green-50"
            >
              Serviços
            </Link>
            <Link 
              to="/formacao" 
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-green-50"
            >
              Formação
            </Link>
            <Link 
              to="/clientes" 
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-green-50"
            >
              Clientes
            </Link>
            <Link 
              to="/parceiros" 
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-green-50"
            >
              Parceiros
            </Link>
            <Link 
              to="/contacto" 
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-green-50"
            >
              Contacto
            </Link>
            <Link 
              to="/noticias" 
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 px-3 py-2 rounded-md hover:bg-green-50"
            >
              Notícias
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2">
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
