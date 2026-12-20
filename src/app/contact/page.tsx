import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import QuickBookingForm from "@/components/QuickBookingForm";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ vehicle?: string; destination?: string; budget?: string }>;
}) {
  const { settings } = readStore();
  const params = await searchParams;

  return (
    <>
      <Navbar phone={settings.phone} tagline={settings.tagline} />

      <section className="page-hero">
        <div className="container" data-anim="slide-right">
          <nav aria-label="breadcrumb" className="mb-2">
            <ol className="breadcrumb small mb-0">
              <li className="breadcrumb-item">
                <Link href="/">Home</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Contact &amp; Book
              </li>
            </ol>
          </nav>
          <h1 className="display-5 fw-bold mb-2">
            Book Your <span className="text-ab-yellow">Ride Today</span>
          </h1>
          <p className="text-white-50 mb-0" style={{ maxWidth: 600 }}>
            Share your route, Indian vehicle choice, and expected budget — or call us directly to customize your rate.
          </p>
        </div>
      </section>

      <section id="bookingFormSection" className="section-pad bg-ab-warm">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5" data-anim="slide-right">
              <div className="d-flex flex-column gap-4">
                <div className="ab-card p-4">
                  <span className="eyebrow">Direct Travel Desk</span>
                  <h2 className="h4 fw-bold mb-2">Talk Directly With Us</h2>
                  <p className="small text-muted mb-4">
                    Reach Awarabook anytime on WhatsApp, phone call, or Instagram DM.
                  </p>

                  <div className="d-flex flex-column gap-3">
                    <a
                      href={`https://wa.me/${settings.whatsappDigits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-flex align-items-center gap-3 p-3 rounded-4 border bg-ab-warm text-dark"
                    >
                      <div
                        className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center"
                        style={{ width: 44, height: 44 }}
                      >
                        <i className="bi bi-whatsapp fs-5"></i>
                      </div>
                      <div>
                        <div className="small text-muted">Call &amp; WhatsApp</div>
                        <div className="fw-semibold">{settings.phone}</div>
                      </div>
                    </a>

                    <a
                      href={settings.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-flex align-items-center gap-3 p-3 rounded-4 border bg-ab-warm text-dark"
                    >
                      <div
                        className="rounded-circle bg-ab-soft-orange text-ab-orange d-flex align-items-center justify-content-center"
                        style={{ width: 44, height: 44 }}
                      >
                        <i className="bi bi-instagram fs-5"></i>
                      </div>
                      <div>
                        <div className="small text-muted">Instagram</div>
                        <div className="fw-semibold">{settings.instagram}</div>
                      </div>
                    </a>

                    <div className="d-flex align-items-center gap-3 p-3 rounded-4 border bg-ab-warm text-dark">
                      <div
                        className="rounded-circle bg-ab-soft-yellow text-ab-charcoal d-flex align-items-center justify-content-center"
                        style={{ width: 44, height: 44 }}
                      >
                        <i className="bi bi-geo-alt fs-5"></i>
                      </div>
                      <div>
                        <div className="small text-muted">Pickup Hubs</div>
                        <div className="fw-semibold small">{settings.hubs}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ab-card p-4">
                  <h3 className="h6 fw-bold mb-3">Quick Trip FAQs</h3>
                  <div className="accordion accordion-flush" id="faqAccordion">
                    <div className="accordion-item">
                      <h4 className="accordion-header">
                        <button
                          className="accordion-button px-0 fw-medium small"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#faq1"
                        >
                          How does &quot;Share Your Expected Budget&quot; work?
                        </button>
                      </h4>
                      <div
                        id="faq1"
                        className="accordion-collapse collapse show"
                        data-bs-parent="#faqAccordion"
                      >
                        <div className="accordion-body px-0 small text-muted">
                          Enter what you&apos;re comfortable spending for your route and days. We match the right Indian cab and customize the rate directly with you on call.
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h4 className="accordion-header">
                        <button
                          className="accordion-button collapsed px-0 fw-medium small"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#faq2"
                        >
                          Are all vehicles yellow-plate commercial cabs?
                        </button>
                      </h4>
                      <div
                        id="faq2"
                        className="accordion-collapse collapse"
                        data-bs-parent="#faqAccordion"
                      >
                        <div className="accordion-body px-0 small text-muted">
                          Yes. Every vehicle carries valid All-India commercial tourist permits and hill-experienced drivers.
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h4 className="accordion-header">
                        <button
                          className="accordion-button collapsed px-0 fw-medium small"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#faq3"
                        >
                          Can we customize halts mid-journey?
                        </button>
                      </h4>
                      <div
                        id="faq3"
                        className="accordion-collapse collapse"
                        data-bs-parent="#faqAccordion"
                      >
                        <div className="accordion-body px-0 small text-muted">
                          Yes — add sightseeing viewpoints, cafes, or temple stops along your route anytime.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7" data-anim="slide-left">
              <QuickBookingForm
                whatsappDigits={settings.whatsappDigits}
                phone={settings.phone}
                defaultVehicle={params.vehicle || "Maruti Suzuki Ertiga"}
                defaultDestination={params.destination || ""}
                defaultBudget={params.budget || ""}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mountain-band-highway">
        <div className="container text-center" data-anim="zoom">
          <span className="hero-pill mb-2">{settings.hashtag}</span>
          <h2 className="fw-bold mb-2">Ready for the Mountains? Let&apos;s Hit the Road</h2>
          <p className="text-white-50 mx-auto mb-0" style={{ maxWidth: 560 }}>
            Instant call &amp; WhatsApp dispatch available on{" "}
            <strong className="text-white">{settings.phone}</strong> and Instagram{" "}
            <strong className="text-ab-yellow">{settings.instagram}</strong>.
          </p>
        </div>
      </section>

      <Footer settings={settings} />
      <WhatsAppFloat whatsappDigits={settings.whatsappDigits} />
    </>
  );
}
