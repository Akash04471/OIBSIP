import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { User, Lock, Eye, EyeOff, Train } from "lucide-react";

function Login() {
  const [data, setData] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!data.username || !data.password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      const res = await API.post("/auth/login", data);
      if (res.data.data) {
        localStorage.setItem("token", res.data.data);
        if (rememberMe) {
          localStorage.setItem("rememberedUsername", data.username);
        }
        navigate("/dashboard");
      } else {
        setError(res.data.message || "Login failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    const remembered = localStorage.getItem("rememberedUsername");
    if (remembered) {
      setData((prev) => ({ ...prev, username: remembered }));
      setRememberMe(true);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-primary flex items-center justify-center p-4">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-grid-pattern" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="40" height="40" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0 0h40v40H0z" fill="none" stroke="%233b82f6" stroke-width="0.5"/%3E%3C/svg%3E")',
        }} />
      </div>

      <div className="relative max-w-5xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Illustration */}
          <div className="hidden lg:flex flex-col items-center justify-center animate-fade-up">
            <div className="relative">
              {/* Train SVG Art */}
              <svg className="w-64 h-64 animate-float" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                {/* Track */}
                <line x1="20" y1="140" x2="180" y2="140" stroke="#f59e0b" strokeWidth="3" />
                <line x1="20" y1="150" x2="180" y2="150" stroke="#f59e0b" strokeWidth="1" opacity="0.5" />
                
                {/* Sleepers */}
                {[20, 40, 60, 80, 100, 120, 140, 160].map((x) => (
                  <line key={x} x1={x} y1="138" x2={x} y2="152" stroke="#f59e0b" strokeWidth="2" opacity="0.6" />
                ))}

                {/* Train Body */}
                <rect x="40" y="80" width="120" height="50" fill="#3b82f6" rx="8" />
                
                {/* Train Engine */}
                <rect x="40" y="70" width="30" height="20" fill="#1e3a8a" rx="4" />
                <circle cx="50" cy="95" r="8" fill="#f59e0b" />
                
                {/* Windows */}
                <rect x="50" y="85" width="15" height="12" fill="#60a5fa" opacity="0.7" rx="2" />
                <rect x="75" y="85" width="15" height="12" fill="#60a5fa" opacity="0.7" rx="2" />
                <rect x="100" y="85" width="15" height="12" fill="#60a5fa" opacity="0.7" rx="2" />
                <rect x="125" y="85" width="15" height="12" fill="#60a5fa" opacity="0.7" rx="2" />
                
                {/* Wheels */}
                <circle cx="60" cy="135" r="6" fill="#f59e0b" />
                <circle cx="90" cy="135" r="6" fill="#f59e0b" />
                <circle cx="120" cy="135" r="6" fill="#f59e0b" />
                <circle cx="150" cy="135" r="6" fill="#f59e0b" />
                
                {/* Smoke */}
                <circle cx="45" cy="60" r="8" fill="#60a5fa" opacity="0.4" />
                <circle cx="52" cy="50" r="10" fill="#60a5fa" opacity="0.3" />
                <circle cx="38" cy="48" r="9" fill="#60a5fa" opacity="0.3" />
              </svg>

              {/* Decorative Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-gold opacity-20 blur-3xl -z-10" />
            </div>

            <h2 className="text-2xl font-sora font-bold gradient-text mt-8">Premium Railway</h2>
            <p className="text-accent-light text-center mt-2 max-w-xs">Book your journey with confidence and ease</p>
          </div>

          {/* Right Side - Login Form */}
          <div className="animate-fade-up-1">
            <div className="glass-card p-8 lg:p-10">
              <h1 className="text-4xl font-sora font-bold gradient-text mb-2">Welcome Back</h1>
              <p className="text-slate-400 mb-8">Sign in to your account to continue</p>

              <form onSubmit={handleLogin} className="space-y-6">
                {/* Error Alert */}
                {error && (
                  <div className="bg-red-500 bg-opacity-20 border border-red-400 text-red-200 px-4 py-3 rounded-xl animate-slide-in">
                    <p className="font-medium">✗ {error}</p>
                  </div>
                )}

                {/* Username Field */}
                <div className="animate-fade-up-2">
                  <div className="relative">
                    <label htmlFor="username" className="block text-sm font-medium text-slate-300 mb-2">
                      Username
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 w-5 h-5 text-accent pointer-events-none" />
                      <input
                        id="username"
                        type="text"
                        placeholder="Enter your username"
                        value={data.username}
                        onChange={(e) => setData({ ...data, username: e.target.value })}
                        className="w-full bg-secondary bg-opacity-50 border border-slate-600 rounded-xl px-4 py-3 pl-10 text-white placeholder-slate-500 focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Password Field */}
                <div className="animate-fade-up-3">
                  <div className="relative">
                    <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 w-5 h-5 text-accent pointer-events-none" />
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={data.password}
                        onChange={(e) => setData({ ...data, password: e.target.value })}
                        className="w-full bg-secondary bg-opacity-50 border border-slate-600 rounded-xl px-4 py-3 pl-10 pr-10 text-white placeholder-slate-500 focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3.5 text-slate-400 hover:text-accent transition"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center">
                  <input
                    id="remember"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-600 text-accent focus:ring-accent cursor-pointer"
                  />
                  <label htmlFor="remember" className="ml-2 text-sm text-slate-400 cursor-pointer">
                    Remember me
                  </label>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-accent to-blue-600 hover:shadow-lg hover:shadow-accent/50 text-white font-semibold py-3 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed shimmer-btn"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Signing in...
                    </span>
                  ) : (
                    "Sign In"
                  )}
                </button>
              </form>

              {/* Register Link */}
              <div className="mt-6 text-center">
                <p className="text-slate-400">
                  Don't have an account?{" "}
                  <Link to="/register" className="text-accent hover:text-accent-light font-semibold transition">
                    Register here
                  </Link>
                </p>
              </div>

              {/* Demo Credentials */}
              <div className="mt-4 p-3 bg-slate-800 bg-opacity-50 rounded-lg text-center border border-slate-700">
                <p className="text-xs text-slate-500">Demo: <span className="text-accent">prabir123</span> / <span className="text-gold">password123</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

