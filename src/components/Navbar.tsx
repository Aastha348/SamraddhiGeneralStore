import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-[#1b0f0a]/95 via-[#2a1c12]/95 to-[#3a2418]/95 backdrop-blur-md border-b border-[#f1c27d]/20 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <Sparkles className="h-6 w-6 text-[#f1c27d] transition-transform duration-300 group-hover:rotate-12" />
            <span className="text-xl font-bold text-[#f1c27d] tracking-wide group-hover:text-[#f6d58a] transition-colors duration-300">
              Samraddhi General'Store
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {links.map((link) => (
              <Link key={link.path} to={link.path}>
                <Button
                  variant="ghost"
                  className={`text-sm font-medium tracking-wide px-4 py-2 transition-all duration-300 rounded-full 
                    ${
                      isActive(link.path)
                        ? "text-[#f6d58a] bg-[#f1c27d]/10 border border-[#f1c27d]/40 shadow-inner"
                        : "text-gray-300 hover:text-[#f1c27d] hover:bg-[#f1c27d]/5"
                    }`}
                >
                  {link.name}
                </Button>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-[#f1c27d]/10 text-[#f1c27d] transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2 animate-fade-in">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block"
              >
                <Button
                  variant="ghost"
                  className={`w-full justify-start text-sm font-medium rounded-lg transition-all duration-300 
                    ${
                      isActive(link.path)
                        ? "text-[#f6d58a] bg-[#f1c27d]/10 border border-[#f1c27d]/40"
                        : "text-gray-300 hover:text-[#f1c27d] hover:bg-[#f1c27d]/5"
                    }`}
                >
                  {link.name}
                </Button>
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
