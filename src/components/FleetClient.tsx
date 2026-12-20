"use client";

import { useState } from "react";
import Link from "next/link";
import type { Vehicle } from "@/lib/store";

export default function FleetClient({
  vehicles,
  phone,
}: {
  vehicles: Vehicle[];
  phone: string;
}) {
  const [filter, setFilter] = useState<string>("all");

  const activeVehicles = vehicles.filter((v) => v.active);
  const filtered =
    filter === "all"
      ? activeVehicles
      : activeVehicles.filter((v) => v.category === filter);

  return (
    <>
      <section className="section-pad bg-ab-warm">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-5">
            <div className="d-flex flex-wrap gap-2">
              {[
                { key: "all", label: "All Vehicles" },
                { key: "sedan", label: "Sedan (4+1)" },
                { key: "mpv", label: "Family MPV (6–7)" },
                { key: "suv", label: "Mountain SUV" },
                { key: "van", label: "Tempo & Urbania" },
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
            <span className="small text-muted">
              Call {phone} to customize rates for your route
            </span>
          </div>

          <div className="row g-4">
            {filtered.map((v, idx) => (
              <div
                key={v.id}
                className="col-md-6 col-lg-4"
                data-anim="slide-up"
                data-delay={(idx % 3) * 80}
              >
                <div className="ab-card d-flex flex-column">
                  <div className="vehicle-img-wrap">
                    <img src={v.image} alt={v.name} />
                  </div>
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="clean-chip">{v.categoryLabel}</span>
                      <span className="small text-muted">{v.seatsLabel}</span>
                    </div>
                    <h2 className="h5 fw-bold mb-2">{v.name}</h2>
                    <p className="small text-muted mb-4">{v.description}</p>
                    <div className="mt-auto d-flex justify-content-between align-items-center pt-3 border-top gap-2">
                      <a
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="small fw-semibold text-ab-orange d-inline-flex align-items-center gap-1"
                      >
                        <i className="bi bi-telephone-fill"></i> Call for Rate
                      </a>
                      <Link
                        href={`/contact?vehicle=${encodeURIComponent(v.name)}#bookingFormSection`}
                        className="btn btn-ab-orange btn-sm px-3"
                      >
                        Customize
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mountain-band">
        <div
          className="container d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-4"
          data-anim="zoom"
        >
          <div>
            <span className="eyebrow text-ab-yellow">Himalaya-Ready Vehicles</span>
            <h2 className="fw-bold mb-1">Every Vehicle Inspected Before Your Climb</h2>
            <p className="text-white-50 mb-0">
              Valid hill-state permits, roof carriers, and experienced mountain drivers included.
            </p>
          </div>
          <Link href="/contact#bookingFormSection" className="btn btn-ab-orange btn-lg flex-shrink-0">
            Book Your Cab
          </Link>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container">
          <div className="text-center mb-5" data-anim="fade">
            <span className="eyebrow">Custom Rate Desk</span>
            <h2 className="fw-bold mb-2">Compare Vehicles &amp; Customize Your Rate</h2>
            <p className="text-muted mb-0">
              Every trip is different — call us on{" "}
              <a href={`tel:${phone.replace(/\s+/g, "")}`} className="fw-semibold text-ab-orange">
                {phone}
              </a>{" "}
              or request a quote to finalize your custom package or vehicle rate.
            </p>
          </div>

          <div className="table-responsive rounded-4 border">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-ab-warm">
                <tr>
                  <th className="py-3 px-4 fw-semibold">Indian Vehicle</th>
                  <th className="py-3 fw-semibold">Seating</th>
                  <th className="py-3 fw-semibold">Best For</th>
                  <th className="py-3 fw-semibold">Pricing</th>
                  <th className="py-3 pe-4 text-end fw-semibold">Customize</th>
                </tr>
              </thead>
              <tbody>
                {activeVehicles.map((v) => (
                  <tr key={v.id}>
                    <td className="px-4 fw-medium">{v.name}</td>
                    <td>{v.seatsLabel}</td>
                    <td>{v.bestFor}</td>
                    <td className="text-ab-orange fw-medium">Custom on Call</td>
                    <td className="pe-4 text-end">
                      <Link
                        href={`/contact?vehicle=${encodeURIComponent(v.name)}#bookingFormSection`}
                        className="btn btn-sm btn-ab-outline"
                      >
                        Get Quote
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small text-muted mt-3 mb-0">
            * No fixed rigid rates — discuss your route, days, and budget directly on{" "}
            <a href={`tel:${phone.replace(/\s+/g, "")}`} className="text-ab-orange fw-semibold">
              {phone}
            </a>{" "}
            for the best customized deal.
          </p>
        </div>
      </section>
    </>
  );
}
