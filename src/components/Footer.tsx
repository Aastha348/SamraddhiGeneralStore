import { MapPin, Phone, Mail, Clock, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#1b0f0a] via-[#2a1c12] to-[#3a2418] text-[#f1c27d] relative overflow-hidden">
      {/* Subtle Glow Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(241,194,125,0.15),transparent_70%)]"></div>

      <div className="container mx-auto px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* About */}
          <div className="space-y-4">
            <h3 className="text-2xl font-extrabold text-[#f6d58a] drop-shadow-md">
              Samraddhi General'Store
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Your trusted destination for <span className="text-[#f1c27d] font-medium">luxury cosmetics, bangles, and jewelry</span>.  
              Where beauty meets elegance, and every sparkle tells a story.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-2xl font-extrabold text-[#f6d58a] drop-shadow-md">
              Quick Links
            </h3>
            <nav className="flex flex-col space-y-2">
              {["Home", "About Us", "Products", "Contact"].map((link, index) => (
                <Link
                  key={index}
                  to={link === "Home" ? "/" : `/${link.replace(/\s+/g, "").toLowerCase()}`}
                  className="text-sm text-gray-300 hover:text-[#f1c27d] transition-all duration-200 hover:translate-x-1"
                >
                  {link}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-extrabold text-[#f6d58a] drop-shadow-md">
              Contact Us
            </h3>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-[#f1c27d] mt-1 flex-shrink-0" />
                <span>kavelu karkhana-Neelganga, Madhya Pradesh, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-[#f1c27d] flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-[#f6d58a] transition-colors">
                  +91 6267639192
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-[#f1c27d] flex-shrink-0" />
                <a href="mailto:contact@aasthastore.in" className="hover:text-[#f6d58a] transition-colors">
                  aashthar643@gmail.com
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <Clock className="h-4 w-4 text-[#f1c27d] mt-1 flex-shrink-0" />
                <span>Mon - Sat: 9:00 AM - 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-10 pt-6 border-t border-[#f1c27d]/20 text-center text-sm">
          <p className="flex items-center justify-center gap-1 text-gray-400">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-[#f1c27d] fill-[#f1c27d]" />
            <span>
              Aastha © 2025{" "}
              <span className="font-semibold text-[#f1c27d]">Samraddhi General'Store</span>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
