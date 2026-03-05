import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authUser";
import ProfileDropdown from "./ProfileDropdown";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 px-4 sm:px-8 py-4">
      <nav className="glass-card rounded-2xl px-6 py-3 flex items-center justify-between mx-auto max-w-7xl">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img
            src="/CEMS logo st.png"
            alt="CEMS Logo"
            className="h-10 w-auto object-contain drop-shadow-sm"
          />
          <span className="hidden lg:block text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
            CEMS
          </span>
        </Link>

        {/* Title */}
        <div className="hidden md:flex justify-center flex-1">
          <h1 className="text-lg font-bold text-slate-800 tracking-tight">
            Campus Event Management System
          </h1>
        </div>

        {/* User Content */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2.5 p-1.5 pr-3 bg-slate-50 border border-slate-100 rounded-full hover:bg-white hover:shadow-md transition-all group"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center text-white font-bold text-sm shadow-sm group-hover:scale-105 transition-transform">
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <span className="text-sm font-semibold text-slate-700">
              {user?.username}
            </span>
          </button>

          {dropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setDropdownOpen(false)}
              ></div>
              <ProfileDropdown
                user={user}
                onLogout={handleLogout}
                onClose={() => setDropdownOpen(false)}
              />
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
