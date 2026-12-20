"use client";

import { useState, useEffect, type FormEvent } from "react";
import Link from "next/link";
import type {
  AgencySettings,
  Booking,
  BookingStatus,
  StoreData,
  TourPackage,
  Vehicle,
} from "@/lib/store";

type AdminTab = "overview" | "inquiries" | "fleet" | "packages" | "settings";

const STATUS_BADGE: Record<BookingStatus, string> = {
  New: "bg-warning-subtle text-warning-emphasis border border-warning-subtle",
  Negotiating: "bg-ab-soft-orange text-ab-orange border border-warning-subtle",
  Confirmed: "bg-success-subtle text-success-emphasis border border-success-subtle",
  Completed: "bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle",
};

export default function AdminDashboard({ initialData }: { initialData: StoreData }) {
  const [authed, setAuthed] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");

  const [tab, setTab] = useState<AdminTab>("overview");
  const [bookings, setBookings] = useState<Booking[]>(initialData.bookings);
  const [fleet, setFleet] = useState<Vehicle[]>(initialData.fleet);
  const [packages, setPackages] = useState<TourPackage[]>(initialData.packages);
  const [settings, setSettings] = useState<AgencySettings>(initialData.settings);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [toast, setToast] = useState<string | null>(null);

  // Add Vehicle form state
  const [newVehName, setNewVehName] = useState("");
  const [newVehCat, setNewVehCat] = useState<Vehicle["category"]>("mpv");
  const [newVehSeats, setNewVehSeats] = useState("6+1 Seats");
  const [newVehBest, setNewVehBest] = useState("");
  const [newVehDesc, setNewVehDesc] = useState("");
  const [newVehImg, setNewVehImg] = useState("/images/vehicle-ertiga.jpg");

  // Add Package form state
  const [newPkgTitle, setNewPkgTitle] = useState("");
  const [newPkgRegion, setNewPkgRegion] = useState<TourPackage["regionKey"]>("temple");
  const [newPkgDuration, setNewPkgDuration] = useState("1 Night / 2 Days");
  const [newPkgVehicle, setNewPkgVehicle] = useState("Maruti Suzuki Ertiga");
  const [newPkgDesc, setNewPkgDesc] = useState("");
  const [newPkgItinerary, setNewPkgItinerary] = useState("");
  const [newPkgImg, setNewPkgImg] = useState("/images/temple-khatushyam.jpg");

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("ab_admin_auth") === "1") {
      setAuthed(true);
    }
  }, []);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (passcode.trim() === "awara2026") {
      sessionStorage.setItem("ab_admin_auth", "1");
      setAuthed(true);
      setAuthError("");
    } else {
      setAuthError("Invalid passcode. Use demo passcode: awara2026");
    }
  }

  function handleDemoLogin() {
    sessionStorage.setItem("ab_admin_auth", "1");
    setAuthed(true);
  }

  function handleLogout() {
    sessionStorage.removeItem("ab_admin_auth");
    setAuthed(false);
    setPasscode("");
  }

  async function updateBooking(id: string, patch: { status?: BookingStatus; adminNotes?: string }) {
    const res = await fetch("/api/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (res.ok) {
      const data = await res.json();
      setBookings((prev) => prev.map((b) => (b.id === id ? data.booking : b)));
      notify(`Updated inquiry ${id}`);
    }
  }

  async function deleteBooking(id: string) {
    const res = await fetch(`/api/bookings?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setBookings((prev) => prev.filter((b) => b.id !== id));
      notify(`Deleted inquiry ${id}`);
    }
  }

  async function toggleVehicle(v: Vehicle) {
    const res = await fetch("/api/fleet", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: v.id, active: !v.active }),
    });
    if (res.ok) {
      const data = await res.json();
      setFleet((prev) => prev.map((item) => (item.id === v.id ? data.vehicle : item)));
      notify(`${v.name} is now ${!v.active ? "Visible" : "Hidden"}`);
    }
  }

  async function addVehicle(e: FormEvent) {
    e.preventDefault();
    if (!newVehName.trim()) return;
    const catLabels: Record<Vehicle["category"], string> = {
      sedan: "Sedan",
      mpv: "Family MPV",
      suv: "Mountain SUV",
      van: "Group Van",
    };
    const res = await fetch("/api/fleet", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newVehName,
        category: newVehCat,
        categoryLabel: catLabels[newVehCat],
        seatsLabel: newVehSeats,
        bestFor: newVehBest || "Outstation & Mountain Tours",
        description: newVehDesc || "Clean Indian tourist vehicle ready for highway and hill travel.",
        image: newVehImg,
        active: true,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setFleet((prev) => [...prev, data.vehicle]);
      setNewVehName("");
      setNewVehBest("");
      setNewVehDesc("");
      notify(`Added ${data.vehicle.name} to fleet`);
    }
  }

  async function deleteVehicle(id: string) {
    const res = await fetch(`/api/fleet?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setFleet((prev) => prev.filter((v) => v.id !== id));
      notify("Vehicle removed");
    }
  }

  async function togglePackage(pkg: TourPackage) {
    const res = await fetch("/api/packages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: pkg.id, active: !pkg.active }),
    });
    if (res.ok) {
      const data = await res.json();
      setPackages((prev) => prev.map((item) => (item.id === pkg.id ? data.package : item)));
      notify(`${pkg.title} is now ${!pkg.active ? "Active" : "Hidden"}`);
    }
  }

  async function addPackage(e: FormEvent) {
    e.preventDefault();
    if (!newPkgTitle.trim()) return;
    const regionLabels: Record<TourPackage["regionKey"], string> = {
      temple: "Famous Temples",
      himachal: "Himachal & Ladakh",
      uttarakhand: "Uttarakhand",
      rajasthan: "Rajasthan Heritage",
    };
    const res = await fetch("/api/packages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: newPkgTitle,
        regionKey: newPkgRegion,
        regionLabel: regionLabels[newPkgRegion],
        duration: newPkgDuration,
        suggestedVehicle: newPkgVehicle,
        description: newPkgDesc || "Customizable Indian road trip with doorstep pickup.",
        itinerary: newPkgItinerary
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
        image: newPkgImg,
        active: true,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setPackages((prev) => [...prev, data.package]);
      setNewPkgTitle("");
      setNewPkgDesc("");
      setNewPkgItinerary("");
      notify(`Added package: ${data.package.title}`);
    }
  }

  async function deletePackage(id: string) {
    const res = await fetch(`/api/packages?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setPackages((prev) => prev.filter((p) => p.id !== id));
      notify("Package removed");
    }
  }

  async function saveSettings(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      notify("Agency settings saved & updated across live site");
    }
  }

  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = statusFilter === "All" || b.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.destination.toLowerCase().includes(q) ||
      b.pickup.toLowerCase().includes(q) ||
      b.vehicle.toLowerCase().includes(q) ||
      b.id.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  if (!authed) {
    return (
      <div className="admin-shell d-flex align-items-center justify-content-center p-3">
        <div className="ab-form-box p-4 p-md-5 w-100" style={{ maxWidth: 420 }}>
          <div className="text-center mb-4">
            <div className="ab-brand-text fs-3 mb-1">
              <span className="text-ab-charcoal">AWARA</span>
              <span className="text-ab-orange">BOOK</span>
            </div>
            <span className="clean-chip">Owner Admin Portal</span>
          </div>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label">Admin Passcode</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter passcode (awara2026)"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
              />
            </div>
            {authError && <div className="small text-danger mb-3">{authError}</div>}
            <button type="submit" className="btn btn-ab-orange w-100 py-2 mb-2">
              Sign In to Admin Panel
            </button>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="btn btn-ab-outline w-100 py-2"
            >
              Quick Demo Access (awara2026)
            </button>
          </form>

          <div className="text-center mt-4">
            <Link href="/" className="small text-muted">
              ← Back to Awarabook Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pendingCount = bookings.filter(
    (b) => b.status === "New" || b.status === "Negotiating"
  ).length;
  const activeFleetCount = fleet.filter((v) => v.active).length;
  const activePkgCount = packages.filter((p) => p.active).length;

  return (
    <div className="admin-shell">
      <div className="container-fluid">
        <div className="row min-vh-100">
          {/* Sidebar */}
          <aside className="col-lg-3 col-xl-2 admin-sidebar p-3 p-lg-4 d-flex flex-column">
            <div className="mb-4 pb-3 border-bottom border-secondary border-opacity-25">
              <div className="ab-brand-text fs-4">
                <span className="text-white">AWARA</span>
                <span className="text-ab-orange">BOOK</span>
              </div>
              <div className="small text-secondary mt-1">Travel Agency Admin</div>
            </div>

            <nav className="d-flex flex-column gap-1 mb-4">
              {[
                { id: "overview", icon: "bi-grid-1x2", label: "Dashboard" },
                { id: "inquiries", icon: "bi-chat-left-text", label: `Inquiries (${bookings.length})` },
                { id: "fleet", icon: "bi-car-front", label: `Indian Fleet (${fleet.length})` },
                { id: "packages", icon: "bi-map", label: `Packages (${packages.length})` },
                { id: "settings", icon: "bi-gear", label: "Agency Settings" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id as AdminTab)}
                  className={`admin-nav-btn ${tab === item.id ? "active" : ""}`}
                >
                  <i className={`bi ${item.icon}`}></i>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="mt-auto pt-3 border-top border-secondary border-opacity-25 d-flex flex-column gap-2">
              <Link href="/" className="btn btn-ab-yellow btn-sm w-100">
                <i className="bi bi-box-arrow-up-right me-1"></i> View Live Site
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-outline-light btn-sm rounded-pill w-100"
              >
                Sign Out
              </button>
            </div>
          </aside>

          {/* Main Workspace */}
          <main className="col-lg-9 col-xl-10 p-3 p-md-4 p-lg-5">
            {toast && (
              <div
                className="alert alert-success position-fixed bottom-0 end-0 m-4 shadow rounded-4 py-2 px-3"
                style={{ zIndex: 1050 }}
              >
                <i className="bi bi-check-circle-fill me-2"></i>
                {toast}
              </div>
            )}

            {/* Top Header */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
              <div>
                <span className="eyebrow">Awarabook Control Desk</span>
                <h1 className="h3 fw-bold mb-0">
                  {tab === "overview" && "Agency Dashboard"}
                  {tab === "inquiries" && "Ride & Package Inquiries"}
                  {tab === "fleet" && "Indian Fleet Manager"}
                  {tab === "packages" && "Tour Packages Manager"}
                  {tab === "settings" && "Agency Contact & Brand Settings"}
                </h1>
              </div>
              <div className="d-flex align-items-center gap-2">
                <span className="clean-chip">{settings.instagram}</span>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="btn btn-ab-outline btn-sm"
                >
                  <i className="bi bi-telephone me-1"></i> {settings.phone}
                </a>
              </div>
            </div>

            {/* TAB 1: OVERVIEW */}
            {tab === "overview" && (
              <>
                <div className="row g-3 mb-4">
                  <div className="col-6 col-xl-3">
                    <div className="admin-kpi-card">
                      <div className="small text-muted mb-1">Total Inquiries</div>
                      <div className="h2 fw-bold mb-0">{bookings.length}</div>
                    </div>
                  </div>
                  <div className="col-6 col-xl-3">
                    <div className="admin-kpi-card">
                      <div className="small text-muted mb-1">Pending / Negotiating</div>
                      <div className="h2 fw-bold text-ab-orange mb-0">{pendingCount}</div>
                    </div>
                  </div>
                  <div className="col-6 col-xl-3">
                    <div className="admin-kpi-card">
                      <div className="small text-muted mb-1">Active Indian Fleet</div>
                      <div className="h2 fw-bold mb-0">{activeFleetCount}</div>
                    </div>
                  </div>
                  <div className="col-6 col-xl-3">
                    <div className="admin-kpi-card">
                      <div className="small text-muted mb-1">Active Packages</div>
                      <div className="h2 fw-bold mb-0">{activePkgCount}</div>
                    </div>
                  </div>
                </div>

                <div className="ab-form-box p-3 p-md-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h2 className="h5 fw-bold mb-0">Recent Custom Trip Requests</h2>
                    <button
                      type="button"
                      onClick={() => setTab("inquiries")}
                      className="btn btn-ab-outline btn-sm"
                    >
                      Manage All
                    </button>
                  </div>

                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead className="bg-ab-warm">
                        <tr>
                          <th className="py-2 px-3 small">ID</th>
                          <th className="py-2 small">Customer</th>
                          <th className="py-2 small">Route</th>
                          <th className="py-2 small">Vehicle</th>
                          <th className="py-2 small">Budget</th>
                          <th className="py-2 small">Status</th>
                          <th className="py-2 text-end small">Quick Contact</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.slice(0, 5).map((b) => (
                          <tr key={b.id}>
                            <td className="px-3 small fw-semibold">{b.id}</td>
                            <td>
                              <div className="fw-semibold small">{b.name}</div>
                              <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                                {b.phone}
                              </div>
                            </td>
                            <td className="small">
                              {b.pickup} → <strong>{b.destination}</strong>
                            </td>
                            <td className="small">{b.vehicle}</td>
                            <td className="small fw-semibold text-ab-orange">
                              {b.budget === "Flexible" ? "Flexible" : `₹${b.budget}`}
                            </td>
                            <td>
                              <span className={`badge rounded-pill ${STATUS_BADGE[b.status]}`}>
                                {b.status}
                              </span>
                            </td>
                            <td className="text-end">
                              <a
                                href={`https://wa.me/${b.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
                                  `Namaste ${b.name}! Regarding your Awarabook trip (${b.pickup} to ${b.destination}, ${b.vehicle}), let's finalize your custom rate.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-success btn-sm rounded-pill px-3"
                              >
                                <i className="bi bi-whatsapp"></i>
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}

            {/* TAB 2: INQUIRIES */}
            {tab === "inquiries" && (
              <div className="ab-form-box p-3 p-md-4">
                <div className="row g-2 mb-4 align-items-center">
                  <div className="col-md-5">
                    <input
                      type="search"
                      className="form-control"
                      placeholder="Search name, destination, vehicle, or ID..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                  <div className="col-md-7 d-flex flex-wrap gap-2 justify-content-md-end">
                    {["All", "New", "Negotiating", "Confirmed", "Completed"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`filter-btn ${statusFilter === st ? "active" : ""}`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="d-flex flex-column gap-3">
                  {filteredBookings.length === 0 && (
                    <div className="text-center text-muted py-5">
                      No matching inquiries found.
                    </div>
                  )}

                  {filteredBookings.map((b) => (
                    <div key={b.id} className="p-3 rounded-4 border bg-ab-warm">
                      <div className="row g-3 align-items-center">
                        <div className="col-lg-4">
                          <div className="d-flex align-items-center gap-2 mb-1">
                            <span className="fw-bold small">{b.id}</span>
                            <span className={`badge rounded-pill ${STATUS_BADGE[b.status]}`}>
                              {b.status}
                            </span>
                            <span className="small text-muted">{b.tripType}</span>
                          </div>
                          <div className="fw-bold">{b.name}</div>
                          <div className="small text-muted">
                            {b.phone} • {b.passengers} Pax • Date: {b.date}
                          </div>
                        </div>

                        <div className="col-lg-4">
                          <div className="small fw-semibold">
                            {b.pickup} → <span className="text-ab-orange">{b.destination}</span>
                          </div>
                          <div className="small text-muted">
                            Vehicle: <strong>{b.vehicle}</strong> • Budget:{" "}
                            <strong>{b.budget === "Flexible" ? "Flexible" : `₹${b.budget}`}</strong>
                          </div>
                          {b.notes && (
                            <div className="small text-muted mt-1">
                              <em>&quot;{b.notes}&quot;</em>
                            </div>
                          )}
                        </div>

                        <div className="col-lg-4 d-flex flex-column gap-2">
                          <div className="d-flex gap-2">
                            <select
                              className="form-select form-select-sm"
                              value={b.status}
                              onChange={(e) =>
                                updateBooking(b.id, { status: e.target.value as BookingStatus })
                              }
                            >
                              <option value="New">New</option>
                              <option value="Negotiating">Negotiating</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Completed">Completed</option>
                            </select>
                            <a
                              href={`tel:${b.phone.replace(/\s+/g, "")}`}
                              className="btn btn-sm btn-ab-outline"
                              title="Call customer"
                            >
                              <i className="bi bi-telephone"></i>
                            </a>
                            <a
                              href={`https://wa.me/${b.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
                                `Namaste ${b.name}! Regarding your Awarabook trip (${b.pickup} to ${b.destination}, ${b.vehicle}), let's finalize your custom rate.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm btn-success"
                              title="WhatsApp customer"
                            >
                              <i className="bi bi-whatsapp"></i>
                            </a>
                            <button
                              type="button"
                              onClick={() => deleteBooking(b.id)}
                              className="btn btn-sm btn-outline-danger"
                              title="Delete inquiry"
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </div>
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Add negotiated rate / driver notes..."
                            defaultValue={b.adminNotes}
                            onBlur={(e) => {
                              if (e.target.value !== b.adminNotes) {
                                updateBooking(b.id, { adminNotes: e.target.value });
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: INDIAN FLEET MANAGER */}
            {tab === "fleet" && (
              <div className="row g-4">
                <div className="col-lg-8">
                  <div className="row g-3">
                    {fleet.map((v) => (
                      <div key={v.id} className="col-md-6">
                        <div className="ab-card p-3 d-flex flex-column">
                          <div className="d-flex gap-3 align-items-center mb-2">
                            <img
                              src={v.image}
                              alt={v.name}
                              className="rounded-3 object-fit-cover"
                              style={{ width: 92, height: 64 }}
                            />
                            <div className="flex-grow-1">
                              <div className="fw-bold">{v.name}</div>
                              <div className="small text-muted">
                                {v.categoryLabel} • {v.seatsLabel}
                              </div>
                            </div>
                          </div>
                          <p className="small text-muted mb-3">{v.description}</p>
                          <div className="mt-auto d-flex justify-content-between align-items-center pt-2 border-top">
                            <button
                              type="button"
                              onClick={() => toggleVehicle(v)}
                              className={`btn btn-sm rounded-pill ${
                                v.active ? "btn-success" : "btn-outline-secondary"
                              }`}
                            >
                              {v.active ? "Visible on Site" : "Hidden"}
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteVehicle(v.id)}
                              className="btn btn-sm btn-outline-danger rounded-pill"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="ab-form-box p-3 p-md-4">
                    <h2 className="h5 fw-bold mb-3">Add Indian Vehicle</h2>
                    <form onSubmit={addVehicle} className="d-flex flex-column gap-2">
                      <div>
                        <label className="form-label">Vehicle Name *</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="e.g. Toyota Rumion / Hycross"
                          value={newVehName}
                          onChange={(e) => setNewVehName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="row g-2">
                        <div className="col-6">
                          <label className="form-label">Category</label>
                          <select
                            className="form-select"
                            value={newVehCat}
                            onChange={(e) => setNewVehCat(e.target.value as Vehicle["category"])}
                          >
                            <option value="sedan">Sedan</option>
                            <option value="mpv">Family MPV</option>
                            <option value="suv">Mountain SUV</option>
                            <option value="van">Tempo / Van</option>
                          </select>
                        </div>
                        <div className="col-6">
                          <label className="form-label">Seating</label>
                          <input
                            type="text"
                            className="form-control"
                            value={newVehSeats}
                            onChange={(e) => setNewVehSeats(e.target.value)}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="form-label">Vehicle Image</label>
                        <select
                          className="form-select"
                          value={newVehImg}
                          onChange={(e) => setNewVehImg(e.target.value)}
                        >
                          <option value="/images/vehicle-ertiga.jpg">Ertiga Image</option>
                          <option value="/images/vehicle-dzire.jpg">Dzire Image</option>
                          <option value="/images/vehicle-innova.jpg">Innova Image</option>
                          <option value="/images/vehicle-scorpio.jpg">Scorpio Image</option>
                          <option value="/images/vehicle-tempo.jpg">Tempo Traveller Image</option>
                          <option value="/images/vehicle-urbania.jpg">Force Urbania Image</option>
                        </select>
                      </div>
                      <div>
                        <label className="form-label">Best For</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Manali, Shimla & family tours"
                          value={newVehBest}
                          onChange={(e) => setNewVehBest(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="form-label">Description</label>
                        <textarea
                          rows={2}
                          className="form-control"
                          placeholder="AC, roof carrier, hill comfort..."
                          value={newVehDesc}
                          onChange={(e) => setNewVehDesc(e.target.value)}
                        />
                      </div>
                      <button type="submit" className="btn btn-ab-orange mt-2">
                        Add to Fleet
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: PACKAGES MANAGER */}
            {tab === "packages" && (
              <div className="row g-4">
                <div className="col-lg-8">
                  <div className="row g-3">
                    {packages.map((pkg) => (
                      <div key={pkg.id} className="col-md-6">
                        <div className="ab-card p-3 d-flex flex-column">
                          <div className="d-flex gap-3 align-items-center mb-2">
                            <img
                              src={pkg.image}
                              alt={pkg.title}
                              className="rounded-3 object-fit-cover"
                              style={{ width: 92, height: 64 }}
                            />
                            <div>
                              <div className="fw-bold">{pkg.title}</div>
                              <div className="small text-muted">
                                {pkg.regionLabel} • {pkg.duration}
                              </div>
                            </div>
                          </div>
                          <p className="small text-muted mb-3">{pkg.description}</p>
                          <div className="mt-auto d-flex justify-content-between align-items-center pt-2 border-top">
                            <button
                              type="button"
                              onClick={() => togglePackage(pkg)}
                              className={`btn btn-sm rounded-pill ${
                                pkg.active ? "btn-success" : "btn-outline-secondary"
                              }`}
                            >
                              {pkg.active ? "Active" : "Hidden"}
                            </button>
                            <button
                              type="button"
                              onClick={() => deletePackage(pkg.id)}
                              className="btn btn-sm btn-outline-danger rounded-pill"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="ab-form-box p-3 p-md-4">
                    <h2 className="h5 fw-bold mb-3">Add Tour Package</h2>
                    <form onSubmit={addPackage} className="d-flex flex-column gap-2">
                      <div>
                        <label className="form-label">Package Title *</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="e.g. Shimla – Kufri – Narkanda"
                          value={newPkgTitle}
                          onChange={(e) => setNewPkgTitle(e.target.value)}
                          required
                        />
                      </div>
                      <div className="row g-2">
                        <div className="col-6">
                          <label className="form-label">Region</label>
                          <select
                            className="form-select"
                            value={newPkgRegion}
                            onChange={(e) =>
                              setNewPkgRegion(e.target.value as TourPackage["regionKey"])
                            }
                          >
                            <option value="temple">Temples &amp; Pilgrimage</option>
                            <option value="himachal">Himachal &amp; Ladakh</option>
                            <option value="uttarakhand">Uttarakhand &amp; Yatra</option>
                            <option value="rajasthan">Rajasthan Heritage</option>
                          </select>
                        </div>
                        <div className="col-6">
                          <label className="form-label">Duration</label>
                          <input
                            type="text"
                            className="form-control"
                            value={newPkgDuration}
                            onChange={(e) => setNewPkgDuration(e.target.value)}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="form-label">Suggested Vehicle</label>
                        <select
                          className="form-select"
                          value={newPkgVehicle}
                          onChange={(e) => setNewPkgVehicle(e.target.value)}
                        >
                          {fleet.map((v) => (
                            <option key={v.id} value={v.name}>
                              {v.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="form-label">Destination / Temple Photo</label>
                        <select
                          className="form-select"
                          value={newPkgImg}
                          onChange={(e) => setNewPkgImg(e.target.value)}
                        >
                          <option value="/images/temple-khatushyam.jpg">Khatu Shyam Temple</option>
                          <option value="/images/temple-pilgrimage.jpg">Vrindavan / Ayodhya Temple</option>
                          <option value="/images/dest-manali.jpg">Manali Snow Peaks</option>
                          <option value="/images/dest-rishikesh.jpg">Rishikesh Ganga</option>
                          <option value="/images/dest-jaipur.jpg">Jaipur Heritage</option>
                          <option value="/images/dest-kedarnath.jpg">Kedarnath Temple</option>
                          <option value="/images/mountain-sunrise.jpg">Himalayan Sunrise</option>
                          <option value="/images/mountain-highway.jpg">Mountain Highway</option>
                        </select>
                      </div>
                      <div>
                        <label className="form-label">Highlights</label>
                        <textarea
                          rows={2}
                          className="form-control"
                          placeholder="Key stops, pickup hubs..."
                          value={newPkgDesc}
                          onChange={(e) => setNewPkgDesc(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="form-label">Day-by-Day Itinerary (1 line per day)</label>
                        <textarea
                          rows={2}
                          className="form-control"
                          placeholder={"Day 1: Pickup -> Khatu Shyam Darshan\nDay 2: Salasar Balaji -> Return"}
                          value={newPkgItinerary}
                          onChange={(e) => setNewPkgItinerary(e.target.value)}
                        />
                      </div>
                      <button type="submit" className="btn btn-ab-orange mt-2">
                        Publish Package
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: SETTINGS */}
            {tab === "settings" && (
              <div className="ab-form-box p-3 p-md-4" style={{ maxWidth: 640 }}>
                <h2 className="h5 fw-bold mb-3">Live Website Contact &amp; Brand Details</h2>
                <form onSubmit={saveSettings} className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Phone Display</label>
                    <input
                      type="text"
                      className="form-control"
                      value={settings.phone}
                      onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">WhatsApp Number (digits only)</label>
                    <input
                      type="text"
                      className="form-control"
                      value={settings.whatsappDigits}
                      onChange={(e) =>
                        setSettings({ ...settings, whatsappDigits: e.target.value })
                      }
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Instagram Handle</label>
                    <input
                      type="text"
                      className="form-control"
                      value={settings.instagram}
                      onChange={(e) => setSettings({ ...settings, instagram: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Instagram URL</label>
                    <input
                      type="url"
                      className="form-control"
                      value={settings.instagramUrl}
                      onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Brand Hashtag</label>
                    <input
                      type="text"
                      className="form-control"
                      value={settings.hashtag}
                      onChange={(e) => setSettings({ ...settings, hashtag: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Pickup Hubs</label>
                    <input
                      type="text"
                      className="form-control"
                      value={settings.hubs}
                      onChange={(e) => setSettings({ ...settings, hubs: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Tagline</label>
                    <input
                      type="text"
                      className="form-control"
                      value={settings.tagline}
                      onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                    />
                  </div>
                  <div className="col-12 pt-2">
                    <button type="submit" className="btn btn-ab-orange px-4">
                      Save Live Settings
                    </button>
                  </div>
                </form>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
