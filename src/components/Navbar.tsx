"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  phone?: string;
  tagline?: string;
}

export default function Navbar({
  phone = "+91 7840871273",
  tagline = "Your Trip. Your Budget. Your Choice.",
}: NavbarProps) {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/fleet", label: "Our Fleet" },
    { href: "/packages", label: "Packages" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="navbar navbar-expand-lg ab-navbar sticky-top py-3">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" href="/">
          <svg
            width="42"
            height="34"
            viewBox="0 0 64 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M4 44L22 14L33 30L42 18L60 44H4Z" fill="#16181D" />
            <path d="M22 14L27 22L22 25L18 21L22 14Z" fill="#FFFFFF" opacity="0.9" />
            <path d="M42 18L47 26L42 28L38 24L42 18Z" fill="#FFFFFF" opacity="0.9" />
            <path d="M21 44C26 36 33 33 41 29C35 35 32 40 31 44H21Z" fill="#F57C00" />
            <path
              d="M42 6C38.686 6 36 8.686 36 12C36 16.5 42 23 42 23C42 23 48 16.5 48 12C48 8.686 45.314 6 42 6Z"
              fill="#F57C00"
            />
            <circle cx="42" cy="12" r="2.4" fill="#FFFFFF" />
          </svg>
          <div className="d-flex flex-column">
            <span className="ab-brand-text">
              <span className="text-ab-charcoal">AWARA</span>
              <span className="text-ab-orange">BOOK</span>
            </span>
            <span className="ab-brand-tagline">{tagline}</span>
          </div>
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1">
            {navItems.map((item) => (
              <li className="nav-item" key={item.href}>
                <Link
                  className={`nav-link ${pathname === item.href ? "active" : ""}`}
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="d-flex align-items-center gap-3">
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="small fw-semibold text-ab-charcoal d-none d-xl-inline-flex align-items-center gap-1"
            >
              <i className="bi bi-telephone text-ab-orange"></i> {phone}
            </a>
            <Link href="/contact#bookingFormSection" className="btn btn-ab-orange btn-sm px-4 py-2">
              Book Your Ride
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
