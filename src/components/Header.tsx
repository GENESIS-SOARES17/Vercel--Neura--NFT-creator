import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B0A11]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="w-10 h-10 object-contain" 
              onError={(e) => {(e.target as HTMLImageElement).src = './logo.png'}}
            />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white leading-none">
                NFT Creator Studio
              </span>
              <span className="text-[10px] text-gray-500 font-medium tracking-widest uppercase">
                Powered by Neura
              </span>
            </div>
          </Link>

          {/* Navigation - Agora usando Link para não reiniciar a página */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Home</Link>
            <Link to="/marketplace" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Marketplace</Link>
            <Link to="/create" className="text-sm font-medium text-white">Create</Link>
            <Link to="/gallery" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">My Gallery</Link>
          </nav>

          <div className="flex items-center gap-4">
             <div className="px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-[10px] text-green-500 font-bold uppercase tracking-wider">
               Wallet Connected
             </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;