"use client";

import { useState } from "react";
import Link from "next/link";
import type { TourPackage } from "@/lib/store";

export default function PackagesClient({
  packages,
  phone,
  whatsappDigits,
}: {
  packages: TourPackage[];
  phone: string;
  whatsappDigits: string;
}) {
  const [filter, setFilter] = useState("all");
  const [openItineraryId, setOpenItineraryId] = useState<string | null>(
    packages[0]?.id ?? null
  );
  const [destination, setDestination] = useState("Khatu Shyam Ji & Salasar Balaji");
  const [vehicle, setVehicle] = useState("Maruti Suzuki Ertiga");
  const [days, setDays] = useState(2);
  const [travellers, setTravellers] = useState(5);
  const [budget, setBudget] = useState("");

  const activePackages = packages.filter((p) => p.active);
  const filtered =
    filter === "all"
      ? activePackages
      : activePackages.filter((p) => p.regionKey === filter);

  const budgetQuery = budget ? `&budget=${encodeURIComponent(budget)}` : "";
  const quoteHref = `/contact?vehicle=${encodeURIComponent(vehicle)}&destination=${encodeURIComponent(destination)}${budgetQuery}#bookingFormSection`;

  return (
    <>
      <section className="section-pad bg-white">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5" data-anim="slide-right">
              <span className="eyebrow">Custom Trip &amp; Yatra Builder</span>
              <h2 className="fw-bold mb-3">Customize Your Package &amp; Rate on Call</h2>
              <p className="text-muted mb-4">
                Whether it&apos;s a mountain trip to Manali or a temple darshan to Khatu Shyam Ji, Vrindavan, or Ayodhya — pick your vehicle, days, and call us to finalize your custom rate.
              </p>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-center gap-3">
                  <div className="step-icon-circle mb-0" style={{ width: 44, height: 44, fontSize: "1.15rem" }}>
                    <i className="bi bi-telephone-outbound"></i>
                  </div>
                  <div>
                    <div className="fw-semibold small">Customize Directly on Call</div>
                    <div className="small text-muted">
                      Talk on {phone} to negotiate vehicle &amp; temple yatra rates.
                    </div>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <div className="step-icon-circle mb-0" style={{ width: 44, height: 44, fontSize: "1.15rem" }}>
                    <i className="bi bi-signpost-2"></i>
                  </div>
                  <div>
                    <div className="fw-semibold small">Add Any Temple or Hill Stop</div>
                    <div className="small text-muted">
                      Combine Khatu Shyam Ji, Salasar Balaji, Mehandipur, or Kasol anytime.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7" data-anim="slide-left">
              <div className="ab-form-box p-3 p-md-4 bg-ab-warm">
                <div className="row g-2 g-md-3">
                  <div className="col-md-6">
                    <label htmlFor="calcDestination" className="form-label">Destination / Temple</label>
                    <input
                      type="text"
                      id="calcDestination"
                      className="form-control"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="calcVehicle" className="form-label">Indian Vehicle</label>
                    <select
                      id="calcVehicle"
                      className="form-select"
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                    >
                      <option value="Maruti Suzuki Dzire">Maruti Suzuki Dzire (4+1)</option>
                      <option value="Maruti Suzuki Ertiga">Maruti Suzuki Ertiga (6+1)</option>
                      <option value="Toyota Innova Crysta">Toyota Innova Crysta (7+1)</option>
                      <option value="Mahindra Scorpio-N">Mahindra Scorpio-N (6+1)</option>
                      <option value="Force Tempo Traveller">Force Tempo Traveller (12-17)</option>
                      <option value="Force Urbania Luxury">Force Urbania Luxury (13-17)</option>
                    </select>
                  </div>
                  <div className="col-4">
                    <label htmlFor="calcDays" className="form-label">Trip Days</label>
                    <input
                      type="number"
                      id="calcDays"
                      className="form-control"
                      min={1}
                      max={30}
                      value={days}
                      onChange={(e) => setDays(Math.max(1, Number(e.target.value || 1)))}
                    />
                  </div>
                  <div className="col-4">
                    <label htmlFor="calcTravellers" className="form-label">Travellers</label>
                    <input
                      type="number"
                      id="calcTravellers"
                      className="form-control"
                      min={1}
                      max={30}
                      value={travellers}
                      onChange={(e) => setTravellers(Math.max(1, Number(e.target.value || 1)))}
                    />
                  </div>
                  <div className="col-4">
                    <label htmlFor="calcExpectedBudget" className="form-label">Your Budget (₹)</label>
                    <input
                      type="number"
                      id="calcExpectedBudget"
                      className="form-control"
                      placeholder="Optional"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                    />
                  </div>
                </div>

                <div className="mt-3 p-3 rounded-4 bg-white border d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                  <div>
                    <span className="small text-muted d-block">Selected Custom Plan</span>
                    <div className="fw-bold text-ab-charcoal">
                      {days} Days • {destination || "Custom Route"} • {vehicle} ({travellers} Pax)
                    </div>
                    <div className="small text-ab-orange fw-medium mt-1">
                      {budget
                        ? `Target Budget: ₹${Number(budget).toLocaleString("en-IN")} — call ${phone} or send request to lock your custom rate.`
                        : `Call ${phone} or share your expected budget to customize rates.`}
                    </div>
                  </div>
                  <div className="d-flex flex-wrap gap-2 flex-shrink-0">
                    <a href={`tel:${phone.replace(/\s+/g, "")}`} className="btn btn-ab-outline btn-sm px-3">
                      <i className="bi bi-telephone me-1"></i> Call
                    </a>
                    <Link href={quoteHref} className="btn btn-ab-orange btn-sm px-3">
                      Request Quote
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ab-warm">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-5">
            <div>
              <span className="eyebrow">Curated Itineraries</span>
              <h2 className="fw-bold mb-0">Mountains, Heritage &amp; Famous Temples</h2>
            </div>
            <div className="d-flex flex-wrap gap-2">
              {[
                { key: "all", label: "All Itineraries" },
                { key: "temple", label: "Temples & Pilgrimage" },
                { key: "himachal", label: "Himachal & Ladakh" },
                { key: "uttarakhand", label: "Uttarakhand" },
                { key: "rajasthan", label: "Rajasthan Heritage" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`filter-btn ${filter === tab.key ? "active" : ""}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4">
            {filtered.map((pkg, idx) => {
              const isOpen = openItineraryId === pkg.id;
              return (
                <div
                  key={pkg.id}
                  className="col-md-6 col-lg-4"
                  data-anim="slide-up"
                  data-delay={(idx % 3) * 80}
                >
                  <div className="ab-card d-flex flex-column">
                    <div className="vehicle-img-wrap">
                      <img src={pkg.image} alt={pkg.title} />
                    </div>
                    <div className="p-4 d-flex flex-column flex-grow-1">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="clean-chip">{pkg.regionLabel}</span>
                        <span className="small text-muted">{pkg.duration}</span>
                      </div>
                      <h3 className="h5 fw-bold mb-2">{pkg.title}</h3>
                      <p className="small text-muted mb-3">{pkg.description}</p>

                      {pkg.itinerary && pkg.itinerary.length > 0 && (
                        <div className="mb-3">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenItineraryId(isOpen ? null : pkg.id)
                            }
                            className="btn btn-link p-0 text-decoration-none small fw-semibold text-ab-orange"
                          >
                            <i
                              className={`bi ${
                                isOpen ? "bi-chevron-up" : "bi-list-check"
                              } me-1`}
                            ></i>
                            {isOpen ? "Hide Itinerary" : "View Day-by-Day Itinerary"}
                          </button>

                          {isOpen && (
                            <ul className="list-unstyled mt-2 mb-0 p-2 rounded-3 bg-ab-warm border small text-muted d-flex flex-column gap-1">
                              {pkg.itinerary.map((stop, i) => (
                                <li key={i} className="d-flex gap-2">
                                  <i className="bi bi-geo-alt-fill text-ab-orange flex-shrink-0 mt-1"></i>
                                  <span>{stop}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}

                      <div className="mt-auto d-flex justify-content-between align-items-center pt-3 border-top gap-2">
                        <a
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="small fw-semibold text-ab-orange d-inline-flex align-items-center gap-1"
                        >
                          <i className="bi bi-telephone-fill"></i> Call for Rate
                        </a>
                        <Link
                          href={`/contact?destination=${encodeURIComponent(pkg.title)}&vehicle=${encodeURIComponent(pkg.suggestedVehicle)}#bookingFormSection`}
                          className="btn btn-ab-orange btn-sm px-3"
                        >
                          Customize
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mountain-band-highway">
        <div
          className="container d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-4"
          data-anim="zoom"
        >
          <div>
            <span className="eyebrow text-ab-yellow">Custom Route &amp; Yatra Builder</span>
            <h2 className="fw-bold mb-1">
              Want to Combine Khatu Shyam Ji, Salasar &amp; Jaipur or Manali?
            </h2>
            <p className="text-white-50 mb-0">
              Share your temples or hill stops and budget on WhatsApp — we&apos;ll craft your custom itinerary in minutes.
            </p>
          </div>
          <a
            href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
              "Namaste Awarabook! I want to customize a temple yatra or mountain package."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ab-orange btn-lg flex-shrink-0"
          >
            <i className="bi bi-whatsapp me-2"></i> Customize on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
