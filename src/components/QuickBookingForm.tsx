"use client";

import { useState, useEffect, type FormEvent } from "react";

interface QuickBookingFormProps {
  compact?: boolean;
  whatsappDigits?: string;
  phone?: string;
  defaultVehicle?: string;
  defaultDestination?: string;
  defaultBudget?: string;
}

export default function QuickBookingForm({
  compact = false,
  whatsappDigits = "917840871273",
  phone = "+91 7840871273",
  defaultVehicle = "Maruti Suzuki Ertiga",
  defaultDestination = "",
  defaultBudget = "",
}: QuickBookingFormProps) {
  const [name, setName] = useState("");
  const [userPhone, setUserPhone] = useState("");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState(defaultDestination);
  const [vehicle, setVehicle] = useState(defaultVehicle);
  const [budget, setBudget] = useState(defaultBudget);
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("4");
  const [tripType, setTripType] = useState("Round Trip");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [waUrl, setWaUrl] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  useEffect(() => {
    if (defaultVehicle) setVehicle(defaultVehicle);
    if (defaultDestination) setDestination(defaultDestination);
    if (defaultBudget) setBudget(defaultBudget);
  }, [defaultVehicle, defaultDestination, defaultBudget]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: userPhone,
          pickup,
          destination,
          vehicle,
          budget,
          date: date || "Flexible",
          passengers,
          tripType,
          notes,
        }),
      });
      const data = await res.json();
      if (data?.booking?.id) {
        setSavedId(data.booking.id);
      }
    } catch {
      // Fallback still generates WhatsApp link even if API write fails
    } finally {
      const lines = [
        "Namaste Awarabook Team!",
        `Name: ${name || "Traveller"}`,
        userPhone ? `Phone: ${userPhone}` : null,
        `Pickup: ${pickup || "Delhi"}`,
        `Destination: ${destination || "Manali"}`,
        `Preferred Vehicle: ${vehicle}`,
        !compact ? `Travel Date: ${date || "Flexible"}` : null,
        !compact ? `Passengers: ${passengers}` : null,
        !compact ? `Trip Type: ${tripType}` : null,
        `Expected Budget: Rs. ${budget || "Flexible"}`,
        notes ? `Custom Notes: ${notes}` : null,
      ].filter(Boolean);

      setWaUrl(`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(lines.join("\n"))}`);
      setSubmitting(false);
    }
  }

  if (compact) {
    return (
      <div className="hero-booking-card p-3 p-md-4">
        <h2 className="h6 fw-bold mb-1">Plan Your Dream Trip</h2>
        <p className="text-muted mb-3" style={{ fontSize: "0.78rem" }}>
          Share your route and budget for an instant quote.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="row g-2">
            <div className="col-6">
              <label className="form-label">Your Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Aarav Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="col-6">
              <label className="form-label">Phone / WhatsApp</label>
              <input
                type="tel"
                className="form-control"
                placeholder="+91 98XXXXXX"
                value={userPhone}
                onChange={(e) => setUserPhone(e.target.value)}
                required
              />
            </div>
            <div className="col-6">
              <label className="form-label">Pickup City</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Delhi"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                required
              />
            </div>
            <div className="col-6">
              <label className="form-label">Destination</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Manali"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
              />
            </div>
            <div className="col-6">
              <label className="form-label">Indian Vehicle</label>
              <select
                className="form-select"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
              >
                <option value="Maruti Suzuki Dzire">Dzire (4+1)</option>
                <option value="Maruti Suzuki Ertiga">Ertiga (6+1)</option>
                <option value="Toyota Innova Crysta">Crysta (7+1)</option>
                <option value="Mahindra Scorpio-N">Scorpio-N (6+1)</option>
                <option value="Force Tempo Traveller">Tempo (12-17)</option>
                <option value="Force Urbania Luxury">Urbania (13-17)</option>
              </select>
            </div>
            <div className="col-6">
              <label className="form-label">Expected Budget (₹)</label>
              <input
                type="number"
                className="form-control"
                placeholder="e.g. 12000"
                min={1500}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />
            </div>
            <div className="col-12 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-ab-orange w-100 py-2"
                style={{ fontSize: "0.88rem" }}
              >
                {submitting ? "Sending..." : "Discuss & Negotiate Price"}
              </button>
            </div>
          </div>

          {waUrl && (
            <div className="alert alert-success mt-3 mb-0 rounded-3 p-2">
              <div className="small fw-medium mb-1">
                {savedId ? `Request #${savedId} saved!` : "Request ready!"} Send directly on WhatsApp:
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success btn-sm w-100 rounded-pill"
              >
                <i className="bi bi-whatsapp me-1"></i> Send to {phone}
              </a>
            </div>
          )}
        </form>
      </div>
    );
  }

  return (
    <div className="ab-form-box p-3 p-md-4">
      <span className="eyebrow">Plan Your Dream Trip</span>
      <h2 className="h4 fw-bold mb-1">Customize &amp; Book Your Ride</h2>
      <p className="small text-muted mb-3">
        Submit your details to save your request and generate an instant WhatsApp summary.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="row g-2 g-md-3">
          <div className="col-md-6">
            <label htmlFor="bookingName" className="form-label">Full Name *</label>
            <input
              type="text"
              id="bookingName"
              className="form-control"
              placeholder="Vikrant Mehta"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="bookingPhone" className="form-label">Phone / WhatsApp *</label>
            <input
              type="tel"
              id="bookingPhone"
              className="form-control"
              placeholder="+91 98XXXXXXXX"
              value={userPhone}
              onChange={(e) => setUserPhone(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="bookingPickup" className="form-label">Pickup City *</label>
            <input
              type="text"
              id="bookingPickup"
              className="form-control"
              placeholder="e.g. Delhi / Chandigarh"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="bookingDestination" className="form-label">Destination *</label>
            <input
              type="text"
              id="bookingDestination"
              className="form-control"
              placeholder="e.g. Manali / Kedarnath"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="bookingVehicle" className="form-label">Choose Indian Vehicle *</label>
            <select
              id="bookingVehicle"
              className="form-select"
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
            >
              <option value="Maruti Suzuki Dzire">Maruti Dzire (4+1 Sedan)</option>
              <option value="Maruti Suzuki Ertiga">Maruti Ertiga (6+1 MPV)</option>
              <option value="Toyota Innova Crysta">Innova Crysta (7+1 MPV)</option>
              <option value="Mahindra Scorpio-N">Scorpio-N (6+1 SUV)</option>
              <option value="Force Tempo Traveller">Tempo Traveller (12/17S)</option>
              <option value="Force Urbania Luxury">Force Urbania (13/17S)</option>
            </select>
          </div>
          <div className="col-6 col-md-3">
            <label htmlFor="bookingDate" className="form-label">Start Date</label>
            <input
              type="date"
              id="bookingDate"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="col-6 col-md-3">
            <label htmlFor="bookingPassengers" className="form-label">Travellers</label>
            <input
              type="number"
              id="bookingPassengers"
              className="form-control"
              min={1}
              max={30}
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="bookingBudget" className="form-label">Expected Budget (₹)</label>
            <input
              type="number"
              id="bookingBudget"
              className="form-control"
              placeholder="e.g. 15000"
              min={1500}
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <label htmlFor="bookingTripType" className="form-label">Trip Type</label>
            <select
              id="bookingTripType"
              className="form-select"
              value={tripType}
              onChange={(e) => setTripType(e.target.value)}
            >
              <option value="Round Trip">Round Trip (Outstation)</option>
              <option value="One-Way Drop">One-Way Intercity Drop</option>
              <option value="Custom Multi-City Package">Custom Multi-City</option>
              <option value="Char Dham / Pilgrimage">Char Dham Yatra</option>
            </select>
          </div>
          <div className="col-12">
            <label htmlFor="bookingNotes" className="form-label">Custom Stops / Notes</label>
            <textarea
              id="bookingNotes"
              rows={2}
              className="form-control"
              placeholder="Mention trip days, hill stops, or carrier needs..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          <div className="col-12 pt-1">
            <button type="submit" disabled={submitting} className="btn btn-ab-orange w-100 py-2">
              {submitting ? "Saving Quote..." : "Book Your Ride Today"}
            </button>
          </div>
        </div>

        {waUrl && (
          <div className="alert alert-success mt-3 mb-0 rounded-3 p-3">
            <h3 className="h6 fw-bold mb-1">
              {savedId ? `Quote Request #${savedId} Saved` : "Custom Quote Prepared"}
            </h3>
            <p className="small mb-2">
              Send your vehicle and budget details directly to Awarabook on WhatsApp:
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success btn-sm rounded-pill px-4"
            >
              <i className="bi bi-whatsapp me-1"></i> Confirm via WhatsApp ({phone})
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
