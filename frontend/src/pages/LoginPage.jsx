import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authUser";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    login({ email, password }, navigate);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 -left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
      <div className="absolute bottom-0 -right-10 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '1.5s' }}></div>

      {/* Left - Login Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 z-10">
        <div className="glass-card w-full max-w-md p-8 rounded-3xl flex flex-col items-center">
          <img src="/CEMS logo st.png" alt="logo" className="h-16 w-auto mb-6 drop-shadow-sm" />
          <h2 className="text-3xl font-bold mb-2 text-slate-900">Welcome Back</h2>
          <p className="text-slate-500 mb-8 text-center italic">Ready to explore campus events?</p>

          <form onSubmit={handleLogin} className="w-full space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">Email Address</label>
              <input
                type="email"
                className="input-field"
                placeholder="name@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full btn-primary mt-4"
            >
              Sign In
            </button>
          </form>

          <p className="mt-8 text-sm text-slate-600">
            First time here?{" "}
            <Link to="/signup" className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
              Create an account
            </Link>
          </p>
        </div>
      </div>


      <div className="hidden md:flex md:w-1/2 justify-center items-center p-12 z-10">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-400 to-accent-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <img
            src="/CEMS.png"
            alt="CEMS showcase"
            className="relative rounded-2xl shadow-2xl transition duration-500 group-hover:scale-[1.01] max-h-[80vh] object-cover"
          />
        </div>
      </div>

    </div>
  );
};

export default LoginPage;
