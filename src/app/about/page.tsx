import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function AboutPage() {
  const { settings } = readStore();

  return (
    <>
      <Navbar phone={settings.phone} tagline={settings.tagline} />

      <section className="page-hero page-hero-snow">
        <div className="container" data-anim="slide-right">
          <nav aria-label="breadcrumb" className="mb-2">
            <ol className="breadcrumb small mb-0">
              <li className="breadcrumb-item">
                <Link href="/">Home</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                About Us
              </li>
            </ol>
          </nav>
          <h1 className="display-5 fw-bold mb-2">
            Don&apos;t Just Travel. <span className="text-ab-yellow">Travel Your Way</span>
          </h1>
          <p className="text-white-50 mb-0" style={{ maxWidth: 600 }}>
            Honest Indian cab fares, clean vehicles, and complete freedom over your mountain and heritage trips.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-anim="slide-right">
              <div className="rounded-4 overflow-hidden shadow-sm">
                <img
                  src="/images/hero-fleet.jpg"
                  alt="Awarabook Indian tourist vehicles on mountain road"
                  className="img-fluid w-100"
                />
              </div>
            </div>
            <div className="col-lg-6" data-anim="slide-left">
              <span className="eyebrow">About Awarabook</span>
              <h2 className="fw-bold mb-3">{settings.tagline}</h2>
              <p className="text-muted mb-3">
                Most travel portals lock you into fixed itineraries and rigid surge pricing. At{" "}
                <strong>Awarabook</strong>, you pick the Indian vehicle that fits your group — Maruti Dzire, Maruti Ertiga, Toyota Innova Crysta, Mahindra Scorpio-N, or Force Tempo Traveller — share your expected budget, and customize every halt.
              </p>
              <p className="text-muted mb-4">
                From sacred trips to <strong>Kedarnath</strong> and rafting weekends in{" "}
                <strong>Rishikesh</strong> to snow drives in <strong>Manali</strong> and heritage tours in{" "}
                <strong>Jaipur</strong>, our verified drivers make every mile effortless.
              </p>
              <div className="row g-3">
                <div className="col-6">
                  <div className="p-3 rounded-4 bg-ab-warm border text-center">
                    <div className="h3 fw-bold text-ab-orange mb-0">500+</div>
                    <div className="small text-muted">Indian Road Trips</div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-3 rounded-4 bg-ab-warm border text-center">
                    <div className="h3 fw-bold text-ab-orange mb-0">100%</div>
                    <div className="small text-muted">Indian Tourist Fleet</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ab-warm">
        <div className="container">
          <div className="text-center mb-5" data-anim="fade">
            <span className="eyebrow">Our Promise</span>
            <h2 className="fw-bold mb-1">Why Travellers Trust Awarabook</h2>
            <p className="text-muted mb-0">Built on transparency, mountain safety, and Indian hospitality.</p>
          </div>

          <div className="row g-4">
            {[
              {
                icon: "bi-shield-check",
                title: "Hill-Expert Drivers",
                text: "Verified commercial drivers experienced in Uttarakhand, Himachal & Ladakh ghats.",
              },
              {
                icon: "bi-cash-coin",
                title: "Custom Call Pricing",
                text: "Share your expected budget and negotiate a clear, zero-surprise rate directly on call.",
              },
              {
                icon: "bi-card-checklist",
                title: "All-India Permits",
                text: "Proper yellow-plate commercial registration, valid insurance & state border permits.",
              },
              {
                icon: "bi-headset",
                title: "24x7 Trip Support",
                text: `Direct coordinator support on WhatsApp (${settings.phone}) throughout your trip.`,
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="col-md-6 col-lg-3"
                data-anim="bounce-right"
                data-delay={i * 100}
              >
                <div className="step-card">
                  <div className="step-icon-circle">
                    <i className={`bi ${item.icon}`}></i>
                  </div>
                  <h3 className="h6 fw-bold mb-2">{item.title}</h3>
                  <p className="small text-muted mb-0">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container">
          <div className="text-center mb-5" data-anim="fade">
            <span className="eyebrow">Mountain Routes</span>
            <h2 className="fw-bold mb-0">Across High Passes &amp; Sacred Valleys</h2>
          </div>
          <div className="row g-4">
            <div className="col-md-6" data-anim="slide-right">
              <div className="scenic-card">
                <img
                  src="/images/mountain-sunrise.jpg"
                  alt="Himalayan sunrise snow peaks and pine forest road"
                />
                <div className="scenic-overlay">
                  <span className="small text-ab-yellow fw-semibold">Garhwal &amp; Kumaon</span>
                  <h3 className="h5 fw-bold mb-1">Sunrise Above Pine Valleys</h3>
                  <p className="small text-white-50 mb-0">
                    Char Dham, Rishikesh, Auli &amp; Nainital family drives.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6" data-anim="slide-left">
              <div className="scenic-card">
                <img src="/images/mountain-highway.jpg" alt="Winding Himalayan mountain highway" />
                <div className="scenic-overlay">
                  <span className="small text-ab-yellow fw-semibold">Himachal &amp; Ladakh</span>
                  <h3 className="h5 fw-bold mb-1">Winding Himalayan Highways</h3>
                  <p className="small text-white-50 mb-0">
                    Manali, Atal Tunnel, Spiti Valley &amp; Leh road trips.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ab-warm">
        <div className="container">
          <div className="text-center mb-5" data-anim="fade">
            <span className="eyebrow">{settings.hashtag}</span>
            <h2 className="fw-bold mb-0">Words From Our Road Trippers</h2>
          </div>
          <div className="row g-4">
            {[
              {
                quote:
                  '"Booked a 12-seater Force Tempo Traveller from Delhi to Manali & Sissu. Awarabook matched our group\'s budget and the driver was super helpful."',
                author: "Rohan Verma & Friends",
                route: "Delhi → Manali",
              },
              {
                quote:
                  '"Our parents travelled for Kedarnath Darshan in a Toyota Innova Crysta. Very clean vehicle, calm hill driving, and transparent billing."',
                author: "Priya Nair",
                route: "Haridwar → Kedarnath",
              },
              {
                quote:
                  '"Loved how easily we could customize our Jaipur & Rishikesh rides using a Maruti Ertiga without forced hotel tie-ups."',
                author: "Ankit & Meera Joshi",
                route: "Jaipur Family Tour",
              },
            ].map((rev, idx) => (
              <div key={rev.author} className="col-md-4" data-anim="slide-up" data-delay={idx * 100}>
                <div className="ab-card p-4">
                  <div className="text-ab-yellow mb-3">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>
                  <p className="small text-muted mb-4">{rev.quote}</p>
                  <div className="fw-bold small">{rev.author}</div>
                  <div className="small text-muted">{rev.route}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer settings={settings} />
      <WhatsAppFloat whatsappDigits={settings.whatsappDigits} />
    </>
  );
}
