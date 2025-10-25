import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Moon, Sun, ChevronDown, Menu, X } from "lucide-react";
import { useMode } from "../contexts/ModeContext";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [showModeDropdown, setShowModeDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { mode, setMode } = useMode();
  const navigate = useNavigate();

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const handleModeSwitch = (newMode: "resident" | "visitor" | "casual") => {
    setMode(newMode);
    setShowModeDropdown(false);
    setMobileMenuOpen(false);
    navigate(`/${newMode}`);
  };

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Services", to: "/services" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <nav className="bg-[#D2B48C] dark:bg-[#3E2C1C] shadow-md fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] hover:opacity-80"
        >
          UrbanIQ
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex space-x-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-lg relative ${
                  isActive
                    ? "text-[#1C1C1C] dark:text-[#D2B48C] font-semibold"
                    : "text-[#3E2C1C] dark:text-[#D2B48C]/70 hover:text-[#1C1C1C]/90 dark:hover:text-[#D2B48C]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right - Mode, Login, Theme */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Mode Dropdown */}
          {mode && (
            <div className="relative mode-dropdown">
              <button
                onClick={() => setShowModeDropdown(!showModeDropdown)}
                className="bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C] 
                           px-4 py-2 rounded-lg font-semibold flex items-center space-x-2"
              >
                <span>
                  {mode === "resident"
                    ? "🏠 Resident"
                    : mode === "visitor"
                    ? "🗺️ Visitor"
                    : "🎭 Casual"}
                </span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    showModeDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showModeDropdown && (
                <div className="absolute top-full right-0 mt-2 w-40 bg-[#F5E0C8] dark:bg-[#E6C89C] 
                                rounded-lg shadow-lg border border-[#8B5E3C]/30 dark:border-[#A67C52]/30 z-50">
                  {["resident", "visitor", "casual"].map((m) => (
                    <button
                      key={m}
                      onClick={() =>
                        handleModeSwitch(m as "resident" | "visitor" | "casual")
                      }
                      className="w-full px-4 py-2 text-left bg-[#F5E0C8] dark:bg-[#E6C89C]
                                 hover:bg-[#8B5E3C] dark:hover:bg-[#A67C52]
                                 hover:text-[#F5E0C8] dark:hover:text-[#1C1C1C]
                                 transition-colors"
                    >
                      {m === "resident" ? "🏠 Resident" : m === "visitor" ? "🗺️ Visitor" : "🎭 Casual"}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <Link
            to="/login"
            className="bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C] px-4 py-2 rounded-lg hover:opacity-80 transition"
          >
            Login
          </Link>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-[#8B5E3C] dark:bg-[#A67C52] hover:opacity-80 transition"
          >
            {darkMode ? <Sun className="text-[#D2B48C]" size={20} /> : <Moon className="text-[#1C1C1C]" size={20} />}
          </button>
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
        <div className="md:hidden bg-[#D2B48C] dark:bg-[#3E2C1C] px-6 pb-4 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg text-[#1C1C1C] dark:text-[#D2B48C] font-medium"
            >
              {link.name}
            </NavLink>
          ))}

          {/* Mode Buttons */}
          {["resident", "visitor", "casual"].map((m) => (
            <button
              key={m}
              onClick={() =>
                handleModeSwitch(m as "resident" | "visitor" | "casual")
              }
              className="w-full text-left px-4 py-2 bg-[#F5E0C8] dark:bg-[#E6C89C]
                         hover:bg-[#8B5E3C] dark:hover:bg-[#A67C52]
                         hover:text-[#F5E0C8] dark:hover:text-[#1C1C1C] transition-colors"
            >
              {m === "resident" ? "🏠 Resident" : m === "visitor" ? "🗺️ Visitor" : "🎭 Casual"}
            </button>
          ))}

          <Link
            to="/login"
            className="block px-4 py-2 bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C] rounded-lg hover:opacity-80 transition"
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
