import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, User } from "lucide-react";

function Register() {
  const [data, setData] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!data.username || !data.email || !data.password) {
      setError("Please fill in all fields");
      return;
    }

    if (data.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);
      await API.post("/auth/register", data);
      navigate("/", { state: { message: "Registration successful! Please login." } });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-primary flex items-center justify-center p-4">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-grid-pattern" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="40" height="40" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0 0h40v40H0z" fill="none" stroke="%233b82f6" stroke-width="0.5"/%3E%3C/svg%3E")',
        }} />
      </div>

      <div className="relative max-w-md w-full animate-fade-up">
        <div className="glass-card p-8 lg:p-10">
          <h1 className="text-4xl font-sora font-bold gradient-text mb-2">Join Us</h1>
          <p className="text-slate-400 mb-8">Create your account to start booking</p>

          <form onSubmit={handleRegister} className="space-y-6">
            {/* Error Alert */}
            {error && (
              <div className="bg-red-500 bg-opacity-20 border border-red-400 text-red-200 px-4 py-3 rounded-xl animate-slide-in">
                <p className="font-medium">✗ {error}</p>
              </div>
            )}

            {/* Username Field */}
            <div className="animate-fade-up-1">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 w-5 h-5 text-accent pointer-events-none" />
                <input
                  type="text"
                  placeholder="Choose a username"
                  value={data.username}
                  onChange={(e) => setData({ ...data, username: e.target.value })}
                  className="w-full bg-secondary bg-opacity-50 border border-slate-600 rounded-xl px-4 py-3 pl-10 text-white placeholder-slate-500 focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="animate-fade-up-2">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-accent pointer-events-none" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={data.email}
                  onChange={(e) => setData({ ...data, email: e.target.value })}
                  className="w-full bg-secondary bg-opacity-50 border border-slate-600 rounded-xl px-4 py-3 pl-10 text-white placeholder-slate-500 focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="animate-fade-up-3">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-accent pointer-events-none" />
                <input
                  type="password"
                  placeholder="Minimum 6 characters"
                  value={data.password}
                  onChange={(e) => setData({ ...data, password: e.target.value })}
                  className="w-full bg-secondary bg-opacity-50 border border-slate-600 rounded-xl px-4 py-3 pl-10 text-white placeholder-slate-500 focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition"
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">Must be at least 6 characters long</p>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-accent to-blue-600 hover:shadow-lg hover:shadow-accent/50 text-white font-semibold py-3 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed shimmer-btn"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Creating account...
                </span>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-slate-400">
              Already have an account?{" "}
              <Link to="/" className="text-accent hover:text-accent-light font-semibold transition">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
