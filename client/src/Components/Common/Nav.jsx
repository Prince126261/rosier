import React from "react";
import { User, Lock } from "lucide-react";
import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent py-4">
      <div className="px-8 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex-shrink-0">
          <img
            src="https://www.rosierfoods.com/cdn/shop/files/logo_1_1_bb8fb2d6-681f-4ca4-aad5-5dbc7e581ce4.png?v=1743060161&width=135"
            alt="Logo"
            className="h-16 w-auto"
          />
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex space-x-8 font-medium text-white">
          <Link to="/" className="hover:text-green-400 transition bg-white text-black py-1 px-2 rounded">Home</Link>
          <Link to="/story" className="hover:text-green-400 transition">Our Story</Link>
          <Link to="/shop" className="hover:text-green-400 transition">Shop</Link>
          <Link to="/community" className="hover:text-green-400 transition">Community</Link>
          <Link to="/contact" className="hover:text-green-400 transition">Contact us</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center space-x-5 text-white">
          <User className="h-6 w-6 cursor-pointer hover:text-green-400 transition" />
          <Lock className="h-6 w-6 cursor-pointer hover:text-green-400 transition" />
        </div>
      </div>
    </header>
  );
}
