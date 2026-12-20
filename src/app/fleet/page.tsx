import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import FleetClient from "@/components/FleetClient";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function FleetPage() {
  const { fleet, settings } = readStore();

  return (
    <>
      <Navbar phone={settings.phone} tagline={settings.tagline} />

      <section className="page-hero page-hero-highway">
        <div className="container" data-anim="slide-right">
          <nav aria-label="breadcrumb" className="mb-2">
            <ol className="breadcrumb small mb-0">
              <li className="breadcrumb-item">
                <Link href="/">Home</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Our Fleet
              </li>
            </ol>
          </nav>
          <h1 className="display-5 fw-bold mb-2">
            100% Indian <span className="text-ab-yellow">Tourist Fleet</span>
          </h1>
          <p className="text-white-50 mb-0" style={{ maxWidth: 600 }}>
            Clean, yellow-plate commercial vehicles ready for Indian highways and mountain passes.
          </p>
        </div>
      </section>

      <FleetClient vehicles={fleet} phone={settings.phone} />

      <Footer settings={settings} />
      <WhatsAppFloat whatsappDigits={settings.whatsappDigits} />
    </>
  );
}
