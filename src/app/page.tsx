import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import QuickBookingForm from "@/components/QuickBookingForm";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const { fleet, settings } = readStore();
  const featuredVehicles = fleet.filter((v) => v.active).slice(0, 3);

  return (
    <>
      <Navbar phone={settings.phone} tagline={settings.tagline} />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-lg-7" data-anim="slide-right">
              <span className="hero-pill mb-3">
                <i className="bi bi-compass"></i> Indian Road Trips &amp; Mountain Tours
              </span>
              <h1 className="display-4 fw-bold lh-sm mb-3">
                Need a Ride for <br />
                <span className="text-ab-yellow">Your Next Trip?</span>
              </h1>
              <p className="fs-5 text-white-50 mb-4" style={{ maxWidth: 550 }}>
                Choose your Indian vehicle, share your expected budget, and travel comfortably to Manali, Rishikesh, Jaipur, or Kedarnath —{" "}
                <span className="font-script text-ab-yellow fs-3 align-middle">
                  Travel Your Way!
                </span>
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link href="/contact#bookingFormSection" className="btn btn-ab-orange btn-lg">
                  Book Your Ride Today
                </Link>
                <Link href="/fleet" className="btn btn-ab-yellow btn-lg">
                  Explore Indian Fleet
                </Link>
              </div>
            </div>

            <div className="col-lg-5" data-anim="slide-left">
              <QuickBookingForm
                compact
                whatsappDigits={settings.whatsappDigits}
                phone={settings.phone}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Clean Workflow */}
      <section className="section-pad bg-ab-warm">
        <div className="container">
          <div className="text-center mb-5" data-anim="fade">
            <span className="eyebrow">How It Works</span>
            <h2 className="fw-bold mb-2">
              Your Budget, <span className="accent-underline">Your Package</span>
            </h2>
            <p className="text-muted mx-auto mb-0" style={{ maxWidth: 560 }}>
              Simple, transparent trip planning without rigid tourist packages.
            </p>
          </div>

          <div className="row g-4">
            {[
              {
                icon: "bi-sliders",
                title: "Customize Your Package",
                text: "Choose sightseeing stops, mountain halts, and trip duration that fit your group.",
              },
              {
                icon: "bi-wallet2",
                title: "Share Expected Budget",
                text: "Tell us what you want to spend upfront with zero hidden charges.",
              },
              {
                icon: "bi-chat-dots",
                title: "Discuss & Negotiate",
                text: "Talk directly with our coordinator to lock a fair, comfortable fare.",
              },
              {
                icon: "bi-geo-alt",
                title: "Pickup & Destination",
                text: "Doorstep pickup from home, railway station, or airport anywhere in India.",
              },
            ].map((step, i) => (
              <div
                key={step.title}
                className="col-sm-6 col-lg-3"
                data-anim="bounce-right"
                data-delay={i * 120}
              >
                <div className="step-card">
                  <div className="step-icon-circle">
                    <i className={`bi ${step.icon}`}></i>
                  </div>
                  <h3 className="h6 fw-bold mb-2">{step.title}</h3>
                  <p className="small text-muted mb-0">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mountain Expeditions Gallery */}
      <section className="section-pad bg-white">
        <div className="container">
          <div
            className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-5 gap-3"
            data-anim="fade"
          >
            <div>
              <span className="eyebrow">Himalayan Trails</span>
              <h2 className="fw-bold mb-1">Built for Indian Mountain Roads</h2>
              <p className="text-muted mb-0">
                Experience sunrise peaks, pine valleys, and scenic mountain passes in comfort.
              </p>
            </div>
            <Link href="/packages" className="btn btn-ab-outline">
              View Mountain Packages
            </Link>
          </div>

          <div className="row g-4">
            <div className="col-lg-6" data-anim="slide-right">
              <div className="scenic-card tall">
                <img
                  src="/images/mountain-sunrise.jpg"
                  alt="Himalayan snow peaks at golden sunrise"
                />
                <div className="scenic-overlay">
                  <span className="clean-chip align-self-start mb-2">Himachal &amp; Uttarakhand</span>
                  <h3 className="h4 fw-bold mb-1">Himalayan Sunrise Routes</h3>
                  <p className="small text-white-50 mb-0">
                    Manali, Shimla, Auli, and Chopta with experienced hill drivers.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6" data-anim="slide-left">
              <div className="row g-4">
                <div className="col-12">
                  <div className="scenic-card" style={{ height: 220 }}>
                    <img
                      src="/images/mountain-highway.jpg"
                      alt="Winding Himalayan mountain highway"
                    />
                    <div className="scenic-overlay">
                      <h3 className="h5 fw-bold mb-1">Spiti &amp; Ladakh High Passes</h3>
                      <p className="small text-white-50 mb-0">
                        Scorpio-N, Innova Crysta &amp; Tempo Travellers for rugged terrain.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="scenic-card" style={{ height: 210 }}>
                    <img src="/images/dest-manali.jpg" alt="Manali snow mountains" />
                    <div className="scenic-overlay">
                      <h3 className="h6 fw-bold mb-0">Manali &amp; Solang</h3>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="scenic-card" style={{ height: 210 }}>
                    <img src="/images/dest-kedarnath.jpg" alt="Kedarnath Himalayan mountains" />
                    <div className="scenic-overlay">
                      <h3 className="h6 fw-bold mb-0">Kedarnath Valley</h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Indian Fleet Preview */}
      <section className="section-pad bg-ab-warm">
        <div className="container">
          <div
            className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-5 gap-3"
            data-anim="fade"
          >
            <div>
              <span className="eyebrow">100% Indian Fleet</span>
              <h2 className="fw-bold mb-1">Choose Your Vehicle</h2>
              <p className="text-muted mb-0">
                Clean, yellow-plate Indian vehicles maintained for highway and hill comfort.
              </p>
            </div>
            <Link href="/fleet" className="btn btn-ab-outline">
              See All {fleet.filter((v) => v.active).length} Vehicles
            </Link>
          </div>

          <div className="row g-4">
            {featuredVehicles.map((v, idx) => (
              <div
                key={v.id}
                className="col-md-6 col-lg-4"
                data-anim="slide-up"
                data-delay={idx * 120}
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
                    <h3 className="h5 fw-bold mb-2">{v.name}</h3>
                    <p className="small text-muted mb-4">{v.description}</p>
                    <div className="mt-auto d-flex justify-content-between align-items-center pt-3 border-top gap-2">
                      <a
                        href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                        className="small fw-semibold text-ab-orange d-inline-flex align-items-center gap-1"
                      >
                        <i className="bi bi-telephone-fill"></i> Call for Rate
                      </a>
                      <Link
                        href={`/contact?vehicle=${encodeURIComponent(v.name)}#bookingFormSection`}
                        className="btn btn-ab-orange btn-sm px-3"
                      >
                        Customize Ride
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Indian Destinations & Sacred Temples */}
      <section className="section-pad bg-white">
        <div className="container">
          <div className="text-center mb-5" data-anim="fade">
            <span className="eyebrow">Top Destinations &amp; Famous Temples</span>
            <h2 className="fw-bold mb-2">Where Are We Driving Next?</h2>
            <p className="text-muted mb-0">
              Mountain road trips and sacred temple yatras across North &amp; West India.
            </p>
          </div>

          <div className="row g-4">
            {[
              {
                img: "/images/temple-khatushyam.jpg",
                state: "Rajasthan Temple Yatra",
                city: "Khatu Shyam Ji",
                tag: "1N/2D • Salasar & Jeen Mata",
              },
              {
                img: "/images/temple-pilgrimage.jpg",
                state: "Braj & Sacred Temples",
                city: "Vrindavan & Ayodhya",
                tag: "Custom Darshan Cab",
              },
              {
                img: "/images/dest-manali.jpg",
                state: "Himachal Pradesh",
                city: "Manali",
                tag: "4N/5D • Custom Cab",
              },
              {
                img: "/images/dest-kedarnath.jpg",
                state: "Char Dham",
                city: "Kedarnath & Badrinath",
                tag: "5N/6D • Yatra Special",
              },
              {
                img: "/images/dest-rishikesh.jpg",
                state: "Uttarakhand",
                city: "Rishikesh & Haridwar",
                tag: "2N/3D • Ganga Aarti",
              },
              {
                img: "/images/dest-jaipur.jpg",
                state: "Rajasthan",
                city: "Jaipur & Govind Dev Ji",
                tag: "2N/3D • Heritage Tour",
              },
              {
                img: "/images/mountain-sunrise.jpg",
                state: "Jammu & Kashmir",
                city: "Vaishno Devi (Katra)",
                tag: "3N/4D • Family Yatra",
              },
              {
                img: "/images/mountain-highway.jpg",
                state: "Himachal Adventure",
                city: "Spiti & Ladakh",
                tag: "6N/7D • Scorpio-N / Tempo",
              },
            ].map((d, idx) => (
              <div
                key={d.city}
                className="col-sm-6 col-lg-3"
                data-anim="zoom"
                data-delay={(idx % 4) * 90}
              >
                <Link href="/packages" className="d-block scenic-card">
                  <img src={d.img} alt={`${d.city} ${d.state}`} />
                  <div className="scenic-overlay">
                    <span className="small text-ab-yellow fw-semibold">{d.state}</span>
                    <h3 className="h5 fw-bold mb-1">{d.city}</h3>
                    <span className="small text-white-50">{d.tag}</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mountain CTA Band */}
      <section className="mountain-band">
        <div className="container text-center" data-anim="zoom">
          <span className="hero-pill mb-3">Don&apos;t Just Travel. Travel Your Way!</span>
          <h2 className="display-6 fw-bold mb-3">Ready to Plan Your Indian Road Trip?</h2>
          <p className="text-white-50 mx-auto mb-4" style={{ maxWidth: 580 }}>
            Share your expected budget and vehicle choice today — zero surge pricing, direct WhatsApp coordination.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link href="/contact#bookingFormSection" className="btn btn-ab-orange btn-lg">
              Book Your Ride Today
            </Link>
            <a
              href={`https://wa.me/${settings.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ab-yellow btn-lg"
            >
              <i className="bi bi-whatsapp me-2"></i> {settings.phone}
            </a>
          </div>
        </div>
      </section>

      <Footer settings={settings} />
      <WhatsAppFloat whatsappDigits={settings.whatsappDigits} />
    </>
  );
}
