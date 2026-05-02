"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Treatments",
    href: "/services",
    children: [
      { label: "Dental Implants", href: "/services/dental-implants" },
      { label: "Root Canal (RCT)", href: "/services/root-canal-treatment" },
      { label: "Teeth Whitening", href: "/services/teeth-whitening" },
      { label: "Braces & Orthodontics", href: "/services/orthodontics-braces-aligners" },
      { label: "Clear Aligners", href: "/services/clear-aligners-invisalign" },
      { label: "Smile Design", href: "/services/cosmetic-dentistry-smile-design" },
      { label: "Veneers", href: "/services/dental-veneers" },
      { label: "Pediatric Dentistry", href: "/services/pediatric-dentistry" },
      { label: "Gum Treatment", href: "/services/gum-treatment-periodontics" },
      { label: "All-on-4", href: "/services/all-on-4-fixed-teeth" },
      { label: "Full Mouth Rehab", href: "/services/full-mouth-rehabilitation" },
      { label: "Fillings & Crowns", href: "/services/dental-fillings-crowns" },
    ],
  },
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Dental Tourism", href: "/dental-tourism" },
  { label: "Request Quote", href: "/request-quote" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="bg-teal-700 text-white text-sm py-2 px-4 hidden md:flex items-center justify-between">
        <span>Mon–Sat: 10 AM – 8 PM &nbsp;|&nbsp; Sunday by appointment</span>
        <div className="flex items-center gap-4">
          <a href="mailto:info@dentcraftdentalclinic.com" className="hover:text-teal-200 transition-colors">
            info@dentcraftdentalclinic.com
          </a>
          <a href="tel:+918448262006" className="flex items-center gap-1 font-semibold hover:text-teal-200 transition-colors">
            <Phone size={14} /> +91-8448262006
          </a>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="https://www.dentcraftdentalclinic.com/assets/images/logo_dent_craft.png"
              alt="Dentcraft Multispeciality Dental Clinic"
              width={140}
              height={48}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="relative group">
                  <button
                    className="flex items-center gap-1 text-gray-700 hover:text-teal-600 font-medium text-sm transition-colors py-2"
                    onMouseEnter={() => setTreatmentsOpen(true)}
                    onMouseLeave={() => setTreatmentsOpen(false)}
                  >
                    {link.label} <ChevronDown size={14} />
                  </button>
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 z-50"
                    onMouseEnter={() => setTreatmentsOpen(true)}
                    onMouseLeave={() => setTreatmentsOpen(false)}
                  >
                    <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-4 grid grid-cols-2 gap-x-6 gap-y-1 w-80">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="text-gray-600 hover:text-teal-600 text-sm py-1 transition-colors whitespace-nowrap"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-700 hover:text-teal-600 font-medium text-sm transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+918448262006"
              className="flex items-center gap-2 text-teal-700 font-semibold text-sm hover:text-teal-800 transition-colors"
            >
              <Phone size={16} /> +91-8448262006
            </a>
            <Link
              href="/book-appointment"
              className="bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-gray-700"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 px-4 pb-6 space-y-1 max-h-[80vh] overflow-y-auto">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.children ? (
                  <>
                    <button
                      className="w-full text-left text-gray-700 font-semibold py-3 flex items-center justify-between"
                      onClick={() => setTreatmentsOpen(!treatmentsOpen)}
                    >
                      {link.label}
                      <ChevronDown size={16} className={`transition-transform ${treatmentsOpen ? "rotate-180" : ""}`} />
                    </button>
                    {treatmentsOpen && (
                      <div className="pl-4 space-y-1 pb-2">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block text-gray-600 py-2 text-sm hover:text-teal-600"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className="block text-gray-700 font-medium py-3 border-b border-gray-50"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4 space-y-3">
              <a
                href="tel:+918448262006"
                className="flex items-center gap-2 text-teal-700 font-semibold"
              >
                <Phone size={18} /> +91-8448262006
              </a>
              <Link
                href="/book-appointment"
                className="block bg-teal-600 text-white text-center font-semibold py-3 rounded-lg"
                onClick={() => setMobileOpen(false)}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
