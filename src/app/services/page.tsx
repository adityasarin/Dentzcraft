import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "All Dental Treatments in Noida | 12 Specialties",
  description:
    "Explore all dental treatments at Dentcraft Noida — implants, RCT, braces, clear aligners, smile design, veneers, pediatric dentistry & more. Call +91-8448262006.",
  alternates: { canonical: "https://www.dentcraftdentalclinic.com/services" },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.dentcraftdentalclinic.com" },
          { name: "Treatments", url: "https://www.dentcraftdentalclinic.com/services" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-800 to-teal-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-teal-300 text-sm font-semibold uppercase tracking-widest mb-3">Our Treatments</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            12 Dental Specialties in Noida
          </h1>
          <p className="text-teal-100 max-w-2xl mx-auto">
            From routine check-ups to full smile transformations — everything at one clinic,
            Noida Sector-104. Serving patients from across NCR.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group bg-white rounded-2xl p-7 border border-gray-100 hover:border-teal-200 hover:shadow-lg transition-all"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors">
                  {service.shortTitle}
                </h2>
                <p className="text-gray-500 text-sm mb-3">{service.tagline}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-teal-600 font-medium">{service.costRange}</span>
                  <span className="inline-flex items-center gap-1 text-teal-600 font-semibold group-hover:gap-2 transition-all">
                    Details <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-teal-700 text-white text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-3">Not sure which treatment you need?</h2>
          <p className="text-teal-200 mb-6">Book a free consultation — our specialists will assess and advise.</p>
          <Link
            href="/book-appointment"
            className="inline-block bg-white text-teal-700 font-bold px-8 py-3 rounded-xl hover:bg-teal-50 transition-colors"
          >
            Book Free Consultation →
          </Link>
        </div>
      </section>
    </>
  );
}
