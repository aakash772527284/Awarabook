import Link from "next/link";
import type { AgencySettings } from "@/lib/store";

export default function Footer({ settings }: { settings: AgencySettings }) {
  return (
    <footer className="ab-footer pt-5 pb-4">
      <div className="container">
        <div className="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
          <div className="col-lg-4">
            <div className="ab-brand-text fs-3 mb-2">
              <span className="text-white">AWARA</span>
              <span className="text-ab-orange">BOOK</span>
            </div>
            <p className="small text-secondary mb-3">
              {settings.tagline} Custom Indian road trips and tourist cab rentals.
            </p>
            <span className="small text-ab-yellow fw-semibold">{settings.hashtag}</span>
          </div>

          <div className="col-6 col-lg-2">
            <h4 className="h6 fw-semibold text-white mb-3">Pages</h4>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/fleet">Our Fleet</Link></li>
              <li><Link href="/packages">Packages</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/admin" className="text-ab-yellow">Admin Panel</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h4 className="h6 fw-semibold text-white mb-3">Indian Vehicles</h4>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li><Link href="/fleet">Maruti Suzuki Ertiga</Link></li>
              <li><Link href="/fleet">Maruti Suzuki Dzire</Link></li>
              <li><Link href="/fleet">Toyota Innova Crysta</Link></li>
              <li><Link href="/fleet">Mahindra Scorpio-N</Link></li>
              <li><Link href="/fleet">Force Tempo Traveller</Link></li>
            </ul>
          </div>

          <div className="col-lg-3">
            <h4 className="h6 fw-semibold text-white mb-3">Connect</h4>
            <ul className="list-unstyled small d-flex flex-column gap-2">
              <li>
                <a href={`tel:${settings.phone.replace(/\s+/g, "")}`}>
                  <i className="bi bi-whatsapp text-success me-2"></i>
                  {settings.phone}
                </a>
              </li>
              <li>
                <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-instagram text-ab-orange me-2"></i>
                  {settings.instagram}
                </a>
              </li>
              <li>
                <i className="bi bi-geo-alt text-ab-yellow me-2"></i>
                {settings.hubs}
              </li>
            </ul>
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center pt-4 gap-2 small">
          <div>&copy; 2026 Awarabook Travel Agency.</div>
          <div className="d-flex flex-wrap align-items-center gap-3">
            <span>{settings.phone}</span>
            <span>|</span>
            <span>{settings.instagram}</span>
            <span>|</span>
            <span className="text-ab-yellow">{settings.hashtag}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
