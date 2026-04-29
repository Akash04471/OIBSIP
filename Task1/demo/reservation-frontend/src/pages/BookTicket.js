import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import { User, Train, MapPin, Calendar, Ticket, CheckCircle } from "lucide-react";

function BookTicket() {
  const [form, setForm] = useState({
    passengerName: "",
    trainNumber: "",
    trainName: "",
    classType: "Economy",
    fromStation: "",
    toStation: "",
    journeyDate: "",
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (
      !form.passengerName ||
      !form.trainNumber ||
      !form.trainName ||
      !form.classType ||
      !form.fromStation ||
      !form.toStation ||
      !form.journeyDate
    ) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      const res = await API.post("/reservation/book", form);
      const savedReservations = JSON.parse(localStorage.getItem("reservations") || "[]");
      localStorage.setItem(
        "reservations",
        JSON.stringify([res.data, ...savedReservations])
      );
      setSuccess(`✓ Ticket booked successfully! PNR: ${res.data.pnr}`);
      setForm({
        passengerName: "",
        trainNumber: "",
        trainName: "",
        classType: "Economy",
        fromStation: "",
        toStation: "",
        journeyDate: "",
      });
      setTimeout(() => navigate("/reservations"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to book ticket");
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { number: 1, label: "Passenger", icon: User },
    { number: 2, label: "Train Details", icon: Train },
    { number: 3, label: "Journey", icon: Calendar },
  ];

  const isStepComplete = (step) => {
    switch (step) {
      case 1:
        return form.passengerName.trim() !== "";
      case 2:
        return form.trainNumber.trim() !== "" && form.trainName.trim() !== "";
      case 3:
        return form.fromStation.trim() !== "" && form.toStation.trim() !== "" && form.journeyDate.trim() !== "";
      default:
        return false;
    }
  };

  const nextStep = () => {
    if (isStepComplete(currentStep)) {
      if (currentStep < 3) setCurrentStep(currentStep + 1);
    } else {
      setError("Please complete this step before proceeding");
    }
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-primary py-8 px-4">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-grid-pattern" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="40" height="40" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0 0h40v40H0z" fill="none" stroke="%233b82f6" stroke-width="0.5"/%3E%3C/svg%3E")',
        }} />
      </div>

      <div className="max-w-3xl mx-auto relative">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center animate-fade-up">
          <div>
            <h1 className="text-4xl font-sora font-bold gradient-text flex items-center gap-2">
              <Ticket className="w-8 h-8" />
              Book Your Journey
            </h1>
            <p className="text-slate-400 mt-2">Complete your reservation in 3 easy steps</p>
          </div>
          <Link
            to="/dashboard"
            className="text-accent hover:text-accent-light font-semibold transition"
          >
            ← Dashboard
          </Link>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 animate-fade-up-1">
          <div className="flex justify-between mb-4">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <div key={step.number} className="flex flex-col items-center flex-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (step.number < currentStep || isStepComplete(step.number - 1)) {
                        setCurrentStep(step.number);
                      }
                    }}
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition mb-2 ${
                      currentStep === step.number
                        ? "bg-gradient-to-r from-accent to-blue-600 text-white ring-2 ring-gold ring-offset-2 ring-offset-primary"
                        : isStepComplete(step.number)
                        ? "bg-green-500 text-white"
                        : "bg-slate-700 text-slate-400"
                    }`}
                  >
                    {isStepComplete(step.number) && currentStep > step.number ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <StepIcon className="w-6 h-6" />
                    )}
                  </button>
                  <span className="text-xs font-medium text-slate-400 text-center">{step.label}</span>

                  {idx < steps.length - 1 && (
                    <div
                      className={`absolute w-16 h-1 mt-6 transition ${
                        isStepComplete(step.number)
                          ? "bg-gradient-to-r from-accent to-blue-600"
                          : "bg-slate-700"
                      }`}
                      style={{
                        top: "24px",
                        left: `calc(50% + ${(idx + 1) * 33.33 - 33.33}%)`,
                        width: "33.33%",
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Actual Progress Bar */}
          <div className="w-full h-1 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-blue-600 transition-all duration-300"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Card */}
        <div className="glass-card p-8 lg:p-10 animate-fade-up-2">
          {error && (
            <div className="bg-red-500 bg-opacity-20 border border-red-400 text-red-200 px-4 py-3 rounded-xl mb-6 animate-slide-in">
              <p className="font-medium">✗ {error}</p>
            </div>
          )}

          {success && (
            <div className="bg-green-500 bg-opacity-20 border border-green-400 text-green-200 px-4 py-3 rounded-xl mb-6 animate-slide-in">
              <p className="font-medium flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                {success}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Passenger Info */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-fade-up">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-3">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-4 w-5 h-5 text-accent pointer-events-none" />
                    <input
                      type="text"
                      name="passengerName"
                      placeholder="Enter passenger name"
                      value={form.passengerName}
                      onChange={handleChange}
                      className="w-full bg-secondary bg-opacity-50 border border-slate-600 rounded-xl px-4 py-3 pl-12 text-white placeholder-slate-500 focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition"
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-2">As shown in your ID/Passport</p>
                </div>
              </div>
            )}

            {/* Step 2: Train Details */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-fade-up">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-3">
                      Train Number *
                    </label>
                    <div className="relative">
                      <Train className="absolute left-4 top-4 w-5 h-5 text-accent pointer-events-none" />
                      <input
                        type="text"
                        name="trainNumber"
                        placeholder="e.g., 12001"
                        value={form.trainNumber}
                        onChange={handleChange}
                        className="w-full bg-secondary bg-opacity-50 border border-slate-600 rounded-xl px-4 py-3 pl-12 text-white placeholder-slate-500 focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-3">
                      Train Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="trainName"
                        placeholder="e.g., Rajdhani Express"
                        value={form.trainName}
                        onChange={handleChange}
                        className="w-full bg-secondary bg-opacity-50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition"
                      />
                    </div>
                    {form.trainName && (
                      <div className="mt-3 inline-block bg-gradient-to-r from-accent to-blue-600 px-4 py-2 rounded-full text-sm font-semibold text-white">
                        🚆 {form.trainName}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-3">
                    Class Type *
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Economy", "Business", "First"].map((cls) => (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setForm({ ...form, classType: cls })}
                        className={`py-3 px-4 rounded-xl font-semibold transition border-2 ${
                          form.classType === cls
                            ? "border-gold bg-gradient-to-r from-accent to-blue-600 text-white"
                            : "border-slate-600 bg-secondary bg-opacity-50 text-slate-300 hover:border-accent"
                        }`}
                      >
                        {cls}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Journey Details */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-fade-up">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-3">
                      From Station *
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-4 w-5 h-5 text-accent pointer-events-none" />
                      <input
                        type="text"
                        name="fromStation"
                        placeholder="e.g., Delhi Central"
                        value={form.fromStation}
                        onChange={handleChange}
                        className="w-full bg-secondary bg-opacity-50 border border-slate-600 rounded-xl px-4 py-3 pl-12 text-white placeholder-slate-500 focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-3">
                      To Station *
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-4 w-5 h-5 text-gold pointer-events-none" />
                      <input
                        type="text"
                        name="toStation"
                        placeholder="e.g., Mumbai Central"
                        value={form.toStation}
                        onChange={handleChange}
                        className="w-full bg-secondary bg-opacity-50 border border-slate-600 rounded-xl px-4 py-3 pl-12 text-white placeholder-slate-500 focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-3">
                    Journey Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-4 w-5 h-5 text-accent pointer-events-none" />
                    <input
                      type="date"
                      name="journeyDate"
                      value={form.journeyDate}
                      onChange={handleChange}
                      className="w-full bg-secondary bg-opacity-50 border border-slate-600 rounded-xl px-4 py-3 pl-12 text-white placeholder-slate-500 focus:border-accent focus:ring-2 focus:ring-accent focus:ring-opacity-50 transition [color-scheme:dark]"
                    />
                  </div>
                </div>

                {/* Summary */}
                <div className="bg-gradient-to-r from-accent to-blue-600 bg-opacity-10 border border-accent border-opacity-30 rounded-xl p-4 mt-6">
                  <p className="text-sm text-slate-300 mb-2">
                    <span className="font-semibold text-white">{form.passengerName}</span> booking on <span className="text-gold">{form.trainName}</span>
                  </p>
                  <p className="text-sm text-slate-400">
                    {form.fromStation} → {form.toStation} | {form.classType} Class | {form.journeyDate}
                  </p>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4 pt-6">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-4 rounded-xl transition"
                >
                  ← Previous
                </button>
              )}

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex-1 bg-gradient-to-r from-accent to-blue-600 hover:shadow-lg hover:shadow-accent/50 text-white font-semibold py-3 px-4 rounded-xl transition shimmer-btn"
                >
                  Next →
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-gold to-gold-dark hover:shadow-lg hover:shadow-gold/50 text-primary font-semibold py-3 px-4 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed shimmer-btn"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin mr-2" />
                      Booking...
                    </span>
                  ) : (
                    "✓ Complete Booking"
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookTicket;
