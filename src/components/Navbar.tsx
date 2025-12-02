import { Menu, X, Home, Factory, Car, Info, Mail, User } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', page: 'home', icon: Home },
    { name: 'Car Manufacturers', page: 'manufacturers', icon: Factory },
    { name: 'Rent', href: '#rent', icon: Car },
    { name: 'About', page: 'about', icon: Info },
    { name: 'Contact Us', page: 'contact', icon: Mail },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-white">
            <span className="tracking-widest">LUXE DRIVE</span>
          </div>

          {/* Desktop Navigation - Centered */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              if (item.page) {
                return (
                  <button
                    key={item.name}
                    onClick={() => onNavigate(item.page)}
                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center gap-2"
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </button>
                );
              }
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center gap-2"
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </a>
              );
            })}
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => onNavigate('login')}
              className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center gap-2 px-4 py-2"
            >
              <User size={18} />
              <span>Login</span>
            </button>
            <button
              onClick={() => onNavigate('signup')}
              className="bg-white text-black px-6 py-2 rounded-full hover:bg-gray-200 transition-all duration-200"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              if (item.page) {
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      onNavigate(item.page);
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </button>
                );
              }
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </a>
              );
            })}
            
            {/* Mobile Auth Buttons */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <button
                onClick={() => {
                  onNavigate('login');
                  setIsMenuOpen(false);
                }}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors duration-200"
              >
                <User size={18} />
                <span>Login</span>
              </button>
              <button
                onClick={() => {
                  onNavigate('signup');
                  setIsMenuOpen(false);
                }}
                className="bg-white text-black px-6 py-2 rounded-full hover:bg-gray-200 transition-all duration-200 w-full"
              >
                Sign Up
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}