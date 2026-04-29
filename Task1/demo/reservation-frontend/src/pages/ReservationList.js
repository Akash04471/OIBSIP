import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { Trash2, Plus, RefreshCw, AlertTriangle } from "lucide-react";

function ReservationList() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingPNR, setCancellingPNR] = useState(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    fetchReservations();
  }, [navigate]);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      setError("");
      const cachedReservations = JSON.parse(
        localStorage.getItem("reservations") || "[]"
      );
      setReservations(cachedReservations);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load reservations");
      setReservations([]);
    } finally {
      setLoading(false);
    }
  };

  const openCancelModal = (reservation) => {
    setSelectedReservation(reservation);
    setShowCancelModal(true);
  };

  const handleCancelReservation = async (pnr) => {
    try {
      setCancellingPNR(pnr);
      await API.delete(`/reservation/${pnr}`);
      const updatedReservations = reservations.filter((res) => res.pnr !== pnr);
      setReservations(updatedReservations);
      localStorage.setItem("reservations", JSON.stringify(updatedReservations));
      setShowCancelModal(false);
      setSelectedReservation(null);
      // Show success notification
      setTimeout(() => {
        fetchReservations();
      }, 500);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to cancel reservation");
    } finally {
      setCancellingPNR(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-primary py-8 px-4">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-grid-pattern" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="40" height="40" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0 0h40v40H0z" fill="none" stroke="%233b82f6" stroke-width="0.5"/%3E%3C/svg%3E")',
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="mb-8 flex justify-between items-start animate-fade-up">
          <div>
            <h1 className="text-4xl font-sora font-bold gradient-text mb-2">
              🎫 My Reservations
            </h1>
            <p className="text-slate-400">Manage and track your train bookings</p>
          </div>
          <Link
            to="/dashboard"
            className="text-accent hover:text-accent-light font-semibold transition"
          >
            ← Dashboard
          </Link>
        </div>

        {/* Main Card */}
        <div className="glass-card p-8 lg:p-10 animate-fade-up-1">
          {error && (
            <div className="bg-red-500 bg-opacity-20 border border-red-400 text-red-200 px-4 py-3 rounded-xl mb-6 animate-slide-in flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <p className="font-medium">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-accent border-t-transparent mb-4" />
              <p className="text-slate-400 text-lg">Loading your reservations...</p>
            </div>
          ) : reservations.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🚂</div>
              <p className="text-slate-400 text-lg mb-6">No reservations yet</p>
              <p className="text-slate-500 mb-8">Book your first ticket and start your journey!</p>
              <Link
                to="/book"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-accent to-blue-600 hover:shadow-lg hover:shadow-accent/50 text-white font-semibold py-3 px-8 rounded-xl transition"
              >
                <Plus className="w-5 h-5" />
                Book Your First Ticket
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {reservations.map((res) => (
                <div
                  key={res.pnr}
                  className="bg-secondary bg-opacity-50 border border-slate-700 rounded-xl p-6 hover:border-accent transition hover:shadow-lg hover:shadow-accent/10"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                    {/* PNR */}
                    <div>
                      <p className="text-xs text-slate-500 mb-1 font-semibold">PNR</p>
                      <p className="text-lg font-bold text-accent">{res.pnr}</p>
                    </div>

                    {/* Passenger Name */}
                    <div>
                      <p className="text-xs text-slate-500 mb-1 font-semibold">PASSENGER</p>
                      <p className="text-white font-semibold">{res.passengerName}</p>
                    </div>

                    {/* Train Info */}
                    <div>
                      <p className="text-xs text-slate-500 mb-1 font-semibold">TRAIN</p>
                      <p className="text-white font-semibold">{res.trainName}</p>
                      <p className="text-sm text-slate-400">#{res.trainNumber}</p>
                    </div>

                    {/* Class */}
                    <div>
                      <p className="text-xs text-slate-500 mb-1 font-semibold">CLASS</p>
                      <div className="inline-block bg-gradient-to-r from-gold to-gold-dark px-3 py-1 rounded-full text-sm font-semibold text-primary">
                        {res.classType}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 pt-4 border-t border-slate-700">
                    {/* Route */}
                    <div>
                      <p className="text-xs text-slate-500 mb-1 font-semibold">ROUTE</p>
                      <p className="text-white">
                        <span className="text-accent font-semibold">{res.fromStation}</span>
                        <span className="text-slate-500 mx-2">→</span>
                        <span className="text-gold font-semibold">{res.toStation}</span>
                      </p>
                    </div>

                    {/* Date */}
                    <div>
                      <p className="text-xs text-slate-500 mb-1 font-semibold">JOURNEY DATE</p>
                      <p className="text-white font-semibold">
                        {new Date(res.journeyDate).toLocaleDateString("en-US", {
                          weekday: "short",
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>

                    {/* Action */}
                    <div className="flex items-end">
                      <button
                        onClick={() => openCancelModal(res)}
                        disabled={cancellingPNR === res.pnr}
                        className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:shadow-lg hover:shadow-red-500/50 text-white font-semibold py-2 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        {cancellingPNR === res.pnr ? "Cancelling..." : "Cancel"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          {reservations.length > 0 && (
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/book"
                className="flex-1 bg-gradient-to-r from-accent to-blue-600 hover:shadow-lg hover:shadow-accent/50 text-white font-semibold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 shimmer-btn"
              >
                <Plus className="w-5 h-5" />
                Book Another Ticket
              </Link>
              <button
                onClick={fetchReservations}
                disabled={loading}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-4 rounded-xl transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-5 h-5" />
                Refresh
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Cancellation Modal */}
      {showCancelModal && selectedReservation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-up">
          <div className="glass-card max-w-md w-full p-8 animate-fade-up">
            <div className="flex items-center justify-center w-12 h-12 bg-red-500 bg-opacity-20 rounded-full mx-auto mb-4">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>

            <h3 className="text-2xl font-sora font-bold text-white text-center mb-2">
              Cancel Reservation?
            </h3>

            <p className="text-slate-400 text-center mb-6">
              You're about to cancel PNR <span className="text-accent font-bold">{selectedReservation.pnr}</span> for <span className="text-white font-semibold">{selectedReservation.passengerName}</span>. This action cannot be undone.
            </p>

            {/* Reservation Summary */}
            <div className="bg-secondary bg-opacity-50 rounded-lg p-4 mb-6 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Train:</span>
                <span className="text-white font-semibold">{selectedReservation.trainName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Route:</span>
                <span className="text-white font-semibold">
                  {selectedReservation.fromStation} → {selectedReservation.toStation}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Date:</span>
                <span className="text-white font-semibold">
                  {new Date(selectedReservation.journeyDate).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Warning */}
            <div className="bg-red-500 bg-opacity-10 border border-red-400 border-opacity-30 rounded-lg p-3 mb-6">
              <p className="text-red-200 text-sm flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Cancellation refunds will be processed within 5-7 business days</span>
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowCancelModal(false);
                  setSelectedReservation(null);
                }}
                disabled={cancellingPNR === selectedReservation.pnr}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg transition disabled:opacity-50"
              >
                Keep Reservation
              </button>
              <button
                onClick={() => handleCancelReservation(selectedReservation.pnr)}
                disabled={cancellingPNR === selectedReservation.pnr}
                className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:shadow-lg hover:shadow-red-500/50 text-white font-semibold py-2 px-4 rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {cancellingPNR === selectedReservation.pnr ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Cancelling...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    Yes, Cancel
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReservationList;

