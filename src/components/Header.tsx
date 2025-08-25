import React from 'react';
import { Menu, X, User, Calendar } from 'lucide-react';
import logo from "../assets/logo.png";

interface HeaderProps {
  user: any;
  onLogin: () => void;
  onHostSignup: () => void;
  onDashboard: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogin, onHostSignup, onDashboard, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div>
              <img src={logo} alt="Nativio Logo" className="h-10 w-auto" />
              
            </div>
            <div>
              <h1 className="text-2xl font-bold font-display text-coffee-800">Nativio</h1>
              <p className="text-xs text-coffee-600 font-medium">Stay, Eat, Explore — The Local Way</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#experiences" className="text-coffee-700 hover:text-coffee-500 font-medium transition-colors">
              Experiences
            </a>
            <a href="#features" className="text-coffee-700 hover:text-coffee-500 font-medium transition-colors">
              How it Works
            </a>
            <a href="#about" className="text-coffee-700 hover:text-coffee-500 font-medium transition-colors">
              About
            </a>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-coffee-700">
                  <User className="w-5 h-5" />
                  <span className="font-medium">{user.name}</span>
                </div>
                {user.type === 'host' && (
                  <button
                    onClick={onDashboard}
                    className="flex items-center space-x-1 px-4 py-2 bg-coffee-100 text-coffee-700 rounded-lg hover:bg-coffee-200 transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Dashboard</span>
                  </button>
                )}
                <button
                  onClick={onLogout}
                  className="px-4 py-2 text-coffee-700 border border-coffee-700 rounded-lg hover:bg-coffee-50 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <button
                  onClick={onLogin}
                  className="px-4 py-2 text-coffee-700 border border-coffee-700 rounded-lg hover:bg-coffee-50 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={onHostSignup}
                  className="px-6 py-2 bg-coffee-600 text-white rounded-lg hover:bg-coffee-700 transition-colors font-medium"
                >
                  Become a Host
                </button>
              </div>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-coffee-700 hover:bg-coffee-50 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-3">
              <a href="#experiences" className="text-coffee-700 hover:text-coffee-500 font-medium py-2">
                Experiences
              </a>
              <a href="#features" className="text-coffee-700 hover:text-coffee-500 font-medium py-2">
                How it Works
              </a>
              <a href="#about" className="text-coffee-700 hover:text-coffee-500 font-medium py-2">
                About
              </a>
              
              {user ? (
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-2 text-coffee-700 mb-3">
                    <User className="w-5 h-5" />
                    <span className="font-medium">{user.name}</span>
                  </div>
                  {user.type === 'host' && (
                    <button
                      onClick={onDashboard}
                      className="w-full flex items-center justify-center space-x-1 px-4 py-2 bg-coffee-100 text-coffee-700 rounded-lg hover:bg-coffee-200 transition-colors mb-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Dashboard</span>
                    </button>
                  )}
                  <button
                    onClick={onLogout}
                    className="w-full px-4 py-2 text-coffee-700 border border-coffee-700 rounded-lg hover:bg-coffee-50 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="pt-4 border-t border-gray-100 space-y-2">
                  <button
                    onClick={onLogin}
                    className="w-full px-4 py-2 text-coffee-700 border border-coffee-700 rounded-lg hover:bg-coffee-50 transition-colors"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={onHostSignup}
                    className="w-full px-6 py-2 bg-coffee-600 text-white rounded-lg hover:bg-coffee-700 transition-colors font-medium"
                  >
                    Become a Host
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;