import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, User, ChevronDown } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Services", to: "/services" },
    { name: "Explore", to: "/explore" },
    { name: "Contact", to: "/contact" },
    ...(isAuthenticated ? [] : []),
  ];

  return (
    <nav className="bg-[var(--bg-navbar)] shadow-lg fixed w-full z-50 top-0 border-b border-[var(--border-default)]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-semibold text-[var(--text-primary)] hover:opacity-80 tracking-tight"
        >
          UrbanIQ
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[var(--accent-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right - Login/Profile */}
        <div className="hidden md:flex items-center space-x-4">
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="bg-[var(--accent-primary)] text-white px-3 py-2 rounded-md text-sm hover:opacity-90 transition flex items-center gap-2 font-medium"
              >
                <User size={16} />
                Profile
                <ChevronDown size={16} className={`transition-transform ${showProfileDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showProfileDropdown && (
                <div className="absolute right-0 mt-2 w-44 bg-[var(--bg-surface)] rounded-lg shadow-lg border border-[var(--border-default)] z-50">
                  <Link to="/profile" onClick={() => setShowProfileDropdown(false)} className="block px-4 py-2 text-sm text-[var(--text-primary)] hover:bg-[var(--accent-primary)] hover:text-white">My Profile</Link>
                  <button onClick={() => { setShowProfileDropdown(false); logout(); navigate('/'); }} className="block w-full text-left px-4 py-2 text-sm text-[var(--accent-danger)] hover:bg-[var(--accent-danger)]/10">Logout</button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-[var(--accent-primary)] text-white px-4 py-2 rounded-md text-sm hover:opacity-90 transition font-medium"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[var(--bg-surface)] border-t border-[var(--border-default)] px-6 pb-4 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg text-[var(--text-primary)] font-medium py-2"
            >
              {link.name}
            </NavLink>
          ))}

          {isAuthenticated ? (
            <div className="space-y-2 pt-2 border-t border-[var(--border-default)]">
              <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2 bg-[var(--bg-main)] border border-[var(--border-default)] text-[var(--text-primary)] rounded-lg">My Profile</Link>
              <button onClick={() => { logout(); navigate('/'); setMobileMenuOpen(false); }} className="block w-full px-4 py-2 bg-red-600 text-white rounded-lg">Logout</button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2 bg-[var(--accent-primary)] text-white rounded-lg hover:opacity-90 transition mt-2"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
