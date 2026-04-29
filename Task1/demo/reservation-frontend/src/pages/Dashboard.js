import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Ticket, List, LogOut, Menu, X } from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    // Decode JWT to get username
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setUsername(payload.sub || "User");
    } catch (err) {
      console.error("Failed to decode token");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-primary">
      {/* Navigation Bar */}
      <nav className="bg-secondary bg-opacity-80 backdrop-blur-lg border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/dashboard" className="flex items-center gap-2">
              <div className="text-3xl">🚂</div>
              <h1 className="text-xl font-sora font-bold gradient-text hidden md:block">
                Railway Reservation
              </h1>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                to="/dashboard"
                className="text-slate-300 hover:text-accent transition font-semibold flex items-center gap-2"
              >
                Dashboard
              </Link>
              <Link
                to="/book"
                className="text-slate-300 hover:text-accent transition font-semibold flex items-center gap-2"
              >
                <Ticket className="w-4 h-4" />
                Book Ticket
              </Link>
              <Link
                to="/reservations"
                className="text-slate-300 hover:text-accent transition font-semibold flex items-center gap-2"
              >
                <List className="w-4 h-4" />
                My Reservations
              </Link>
              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-red-500 to-red-600 hover:shadow-lg hover:shadow-red-500/50 text-white px-4 py-2 rounded-lg transition font-semibold flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-accent"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 space-y-3 pb-4 animate-fade-up">
              <Link
                to="/dashboard"
                className="block text-slate-300 hover:text-accent transition font-semibold py-2"
              >
                Dashboard
              </Link>
              <Link
                to="/book"
                className="block text-slate-300 hover:text-accent transition font-semibold py-2"
              >
                Book Ticket
              </Link>
              <Link
                to="/reservations"
                className="block text-slate-300 hover:text-accent transition font-semibold py-2"
              >
                My Reservations
              </Link>
              <button
                onClick={handleLogout}
                className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-2 rounded-lg transition font-semibold"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Welcome Section */}
        <div className="mb-12 animate-fade-up">
          <h2 className="text-5xl font-sora font-bold gradient-text mb-3">
            Welcome back, {username}! 👋
          </h2>
          <p className="text-slate-400 text-lg">
            Ready to book your next journey? Choose an option below to get started.
          </p>
        </div>

        {/* Quick Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Book Ticket Card */}
          <Link
            to="/book"
            className="glass-card p-8 hover:border-gold hover:shadow-lg hover:shadow-accent/30 transition transform hover:scale-105 group animate-fade-up-1 cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-4xl">🎫</div>
              <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center group-hover:bg-opacity-40 transition">
                <Ticket className="w-6 h-6 text-accent" />
              </div>
            </div>
            <h3 className="text-2xl font-sora font-bold text-white mb-2">
              Book a Ticket
            </h3>
            <p className="text-slate-400 mb-4">
              Reserve your seat on your favorite train routes
            </p>
            <div className="inline-flex items-center text-accent font-semibold group-hover:gap-2 transition gap-1">
              Start Booking →
            </div>
          </Link>

          {/* My Reservations Card */}
          <Link
            to="/reservations"
            className="glass-card p-8 hover:border-gold hover:shadow-lg hover:shadow-accent/30 transition transform hover:scale-105 group animate-fade-up-2 cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-4xl">📋</div>
              <div className="w-12 h-12 bg-gold bg-opacity-20 rounded-lg flex items-center justify-center group-hover:bg-opacity-40 transition">
                <List className="w-6 h-6 text-gold" />
              </div>
            </div>
            <h3 className="text-2xl font-sora font-bold text-white mb-2">
              My Reservations
            </h3>
            <p className="text-slate-400 mb-4">
              View, manage, and cancel your existing bookings
            </p>
            <div className="inline-flex items-center text-gold font-semibold group-hover:gap-2 transition gap-1">
              View Reservations →
            </div>
          </Link>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 animate-fade-up-2 border-l-4 border-accent">
            <h4 className="font-semibold text-slate-300 mb-2">💡 Tip</h4>
            <p className="text-sm text-slate-400">Book in advance for better seat selections and prices</p>
          </div>
          <div className="glass-card p-6 animate-fade-up-3 border-l-4 border-gold">
            <h4 className="font-semibold text-slate-300 mb-2">🔔 Remember</h4>
            <p className="text-sm text-slate-400">Keep your PNR number safe for future reference</p>
          </div>
          <div className="glass-card p-6 animate-fade-up-2 border-l-4 border-accent-light">
            <h4 className="font-semibold text-slate-300 mb-2">⏰ Note</h4>
            <p className="text-sm text-slate-400">Cancellations must be done 24 hours before journey</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
