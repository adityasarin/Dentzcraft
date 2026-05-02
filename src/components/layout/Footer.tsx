import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const services = [
  { label: "Dental Implants", href: "/services/dental-implants" },
  { label: "Painless Root Canal Treatments", href: "/services/root-canal-treatment" },
  { label: "Advanced Teeth Whitening", href: "/services/teeth-whitening" },
  { label: "Advance Braces", href: "/services/orthodontics-braces-aligners" },
  { label: "Clear Aligners", href: "/services/clear-aligners-invisalign" },
  { label: "Digital Smile Designing", href: "/services/cosmetic-dentistry-smile-design" },
  { label: "Dental Veneers", href: "/services/dental-veneers" },
  { label: "Pediatric Dentistry", href: "/services/pediatric-dentistry" },
  { label: "Gum Treatment", href: "/services/gum-treatment-periodontics" },
  { label: "All-on-4", href: "/services/all-on-4-fixed-teeth" },
  { label: "Full Mouth Rehab", href: "/services/full-mouth-rehabilitation" },
  { label: "Fillings & Crowns", href: "/services/dental-fillings-crowns" },
];

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Dental Tourism", href: "/dental-tourism" },
  { label: "Blog", href: "/blog" },
  { label: "Book Appointment", href: "/book-appointment" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Image
                src="https://www.dentcraftdentalclinic.com/assets/images/logo_dent_craft.png"
                alt="Dentcraft Multispeciality Dental Clinic"
                width={160}
                height={56}
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Award-winning multispeciality dental clinic in Noida Sector-104. Serving Noida, Greater Noida, Ghaziabad, and Delhi NCR with 13+ dental specialties since 2014.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/dentcraftdentalclinic" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://www.instagram.com/dentcraftdentalclinic" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://www.youtube.com/@dentcraftdentalclinic" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://twitter.com/dentcraftdental" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 bg-gray-800 hover:bg-teal-600 rounded-full flex items-center justify-center transition-colors" aria-label="Twitter / X">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4">Our Treatments</h3>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-gray-400 hover:text-teal-400 text-sm transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-400 hover:text-teal-400 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / NAP */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4">Contact Us</h3>
            <address className="not-italic space-y-3 text-sm">
              <div className="flex gap-3">
                <MapPin size={16} className="text-teal-500 mt-0.5 shrink-0" />
                <span className="text-gray-400">
                  NL-01, Sector-104, Noida,<br />Uttar Pradesh – 201304
                </span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={16} className="text-teal-500 shrink-0" />
                <div>
                  <a href="tel:+918448262006" className="block text-gray-400 hover:text-teal-400 transition-colors">
                    +91-8448262006
                  </a>
                  <a href="tel:+918971504004" className="block text-gray-400 hover:text-teal-400 transition-colors">
                    +91-8971504004
                  </a>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <Mail size={16} className="text-teal-500 shrink-0" />
                <a href="mailto:info@dentcraftdentalclinic.com"
                  className="text-gray-400 hover:text-teal-400 transition-colors break-all">
                  info@dentcraftdentalclinic.com
                </a>
              </div>
              <div className="flex gap-3">
                <Clock size={16} className="text-teal-500 mt-0.5 shrink-0" />
                <div className="text-gray-400">
                  <p>Mon–Sat: 10:00 AM – 8:00 PM</p>
                  <p>Sunday: By Appointment</p>
                </div>
              </div>
            </address>
            <Link
              href="/book-appointment"
              className="mt-5 block bg-teal-600 hover:bg-teal-700 text-white text-center font-semibold text-sm py-2.5 rounded-lg transition-colors"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Dentcraft Multispeciality Dental Clinic. All rights reserved.</p>
          <span className="inline-flex items-center gap-1.5 bg-gray-800 border border-gray-700 rounded-full px-3 py-1 text-xs text-gray-400">
            🛡️ ISO 9001:2015 Certified
          </span>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-teal-400 transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-teal-400 transition-colors">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-teal-400 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
