import React from 'react';
import { useAuthStore } from '../store/authUser';
import Navbar from '../components/Navbar';
import { User, Mail, Shield, Calendar, Award } from 'lucide-react';

const ProfilePage = () => {
    const { user } = useAuthStore();

    if (!user) return null;

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />

            <main className="max-w-4xl mx-auto px-4 py-12">
                <div className="space-y-8">
                    {/* Header Section */}
                    <div className="glass-card rounded-[2rem] p-8 md:p-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-32 -mt-32"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-32 -mb-32"></div>

                        <div className="relative flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                            <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center text-white text-5xl font-bold shadow-2xl shadow-primary-500/20">
                                {user.username?.[0]?.toUpperCase()}
                            </div>
                            <div className="space-y-2">
                                <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                                    {user.username}
                                </h1>
                                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                                    <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${user.role === 'admin'
                                            ? 'text-amber-600 bg-amber-50 border-amber-100'
                                            : 'text-green-600 bg-green-50 border-green-100'
                                        }`}>
                                        {user.role}
                                    </span>
                                    <span className="px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest border text-slate-500 bg-slate-50 border-slate-100">
                                        Active Member
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="glass-card rounded-3xl p-8 space-y-6">
                            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                                <User size={20} className="text-primary-500" />
                                Personal Information
                            </h2>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100 group hover:bg-white hover:shadow-md transition-all">
                                    <div className="p-3 bg-white rounded-xl shadow-sm text-slate-400 group-hover:text-primary-500 transition-colors">
                                        <Mail size={18} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Email Address</p>
                                        <p className="text-slate-900 font-medium">{user.email}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100 group hover:bg-white hover:shadow-md transition-all">
                                    <div className="p-3 bg-white rounded-xl shadow-sm text-slate-400 group-hover:text-amber-500 transition-colors">
                                        <Shield size={18} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Account Role</p>
                                        <p className="text-slate-900 font-medium capitalize">{user.role}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card rounded-3xl p-8 space-y-6">
                            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                                <Award size={20} className="text-accent-500" />
                                Quick Stats
                            </h2>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-6 rounded-3xl bg-primary-50 border border-primary-100 text-center space-y-1">
                                    <p className="text-primary-600 font-extrabold text-3xl">0</p>
                                    <p className="text-primary-400 text-[10px] font-bold uppercase tracking-widest">Events</p>
                                </div>
                                <div className="p-6 rounded-3xl bg-accent-50 border border-accent-100 text-center space-y-1">
                                    <p className="text-accent-600 font-extrabold text-3xl">Active</p>
                                    <p className="text-accent-400 text-[10px] font-bold uppercase tracking-widest">Status</p>
                                </div>
                            </div>

                            <div className="p-4 rounded-2xl border border-dashed border-slate-200 text-center">
                                <p className="text-xs text-slate-400 italic">Account created on {new Date(user.createdAt || Date.now()).toLocaleDateString()}</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-center pt-8">
                        <button className="btn-secondary">
                            Update Preferences
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ProfilePage;
