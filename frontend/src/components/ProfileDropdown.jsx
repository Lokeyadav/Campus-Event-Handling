import React from "react";
import { User, LogOut, Settings, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const ProfileDropdown = ({ user, onLogout, onClose }) => {
    return (
        <div className="absolute right-0 mt-3 w-64 glass-card rounded-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50">
                <p className="text-sm font-semibold text-slate-900 truncate">{user?.username}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${user?.role === 'admin' ? 'bg-amber-500' : 'bg-green-500'}`}></span>
                    <p className="text-xs text-slate-500 capitalize font-medium">{user?.role}</p>
                </div>
            </div>

            {/* Links */}
            <div className="p-2">
                <Link
                    to="/profile"
                    className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 rounded-xl hover:bg-slate-100 transition-colors group"
                    onClick={onClose}
                >
                    <div className="p-1.5 bg-primary-50 text-primary-600 rounded-lg group-hover:bg-primary-100 transition-colors">
                        <User size={16} />
                    </div>
                    <span className="font-medium">My Profile</span>
                </Link>

                {user?.role === 'admin' && (
                    <Link
                        to="/admin-events"
                        className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 rounded-xl hover:bg-slate-100 transition-colors group"
                        onClick={onClose}
                    >
                        <div className="p-1.5 bg-amber-50 text-amber-600 rounded-lg group-hover:bg-amber-100 transition-colors">
                            <Shield size={16} />
                        </div>
                        <span className="font-medium">Admin Panel</span>
                    </Link>
                )}

                {/* <Link
          to="/settings"
          className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 rounded-xl hover:bg-slate-100 transition-colors group"
          onClick={onClose}
        >
          <div className="p-1.5 bg-slate-50 text-slate-600 rounded-lg group-hover:bg-slate-100 transition-colors">
            <Settings size={16} />
          </div>
          <span className="font-medium">Settings</span>
        </Link> */}
            </div>

            {/* Footer */}
            <div className="p-2 border-t border-slate-100 bg-slate-50/30">
                <button
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 rounded-xl hover:bg-red-50 transition-colors group"
                    onClick={() => {
                        onClose();
                        onLogout();
                    }}
                >
                    <div className="p-1.5 bg-red-50 text-red-600 rounded-lg group-hover:bg-red-100 transition-colors">
                        <LogOut size={16} />
                    </div>
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default ProfileDropdown;
