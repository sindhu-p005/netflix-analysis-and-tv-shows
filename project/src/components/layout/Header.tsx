import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutDashboard, Table, Lightbulb, Info, Upload } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/explorer', label: 'Explorer', icon: Table },
  { path: '/insights', label: 'Insights', icon: Lightbulb },
  { path: '/about', label: 'About', icon: Info },
];

export default function Header() {
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-netflix-black via-netflix-black/95 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-netflix-red font-bold text-2xl md:text-3xl tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              NETFLIX
            </div>
            <span className="text-white text-sm md:text-base font-light hidden sm:inline">Analysis</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`nav-link flex items-center space-x-2 ${
                  location.pathname === path ? 'nav-link-active' : ''
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </Link>
            ))}
          </nav>

          <Link
            to="/dashboard"
            className="btn-primary flex items-center space-x-2 text-sm py-2 px-4"
          >
            <Upload className="w-4 h-4" />
            <span className="hidden sm:inline">Upload Dataset</span>
            <span className="sm:hidden">Upload</span>
          </Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-netflix-dark-gray border-t border-netflix-light-gray">
        <div className="flex justify-around py-2">
          {navItems.slice(1).map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center p-2 ${
                location.pathname === path ? 'text-netflix-red' : 'text-netflix-text-secondary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs mt-1">{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
