import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PackagesClient from "@/components/PackagesClient";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function PackagesPage() {
  const { packages, settings } = readStore();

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
                Packages
              </li>
            </ol>
          </nav>
          <h1 className="display-5 fw-bold mb-2">
            Your Budget, <span className="text-ab-yellow">Your Package</span>
          </h1>
          <p className="text-white-50 mb-0" style={{ maxWidth: 600 }}>
            Choose an Indian circuit below or customize your mountain itinerary directly on call.
          </p>
        </div>
      </section>

      <PackagesClient
        packages={packages}
        phone={settings.phone}
        whatsappDigits={settings.whatsappDigits}
      />

      <Footer settings={settings} />
      <WhatsAppFloat whatsappDigits={settings.whatsappDigits} />
    </>
  );
}
