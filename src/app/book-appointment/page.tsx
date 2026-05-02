import type { Metadata } from "next";
import AppointmentForm from "@/components/home/AppointmentForm";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { Phone, Clock, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Book Dental Appointment in Noida | Dentcraft",
  description:
    "Book a free dental consultation at Dentcraft Noida Sector-104. Call +91-8448262006 or fill the online form. Same-day & emergency appointments available.",
  alternates: { canonical: "https://www.dentcraftdentalclinic.com/book-appointment" },
};

export default function BookAppointmentPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.dentcraftdentalclinic.com" },
          { name: "Book Appointment", url: "https://www.dentcraftdentalclinic.com/book-appointment" },
        ]}
      />

      <section className="min-h-screen bg-gradient-to-br from-teal-900 to-teal-700 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left info */}
            <div className="text-white">
              <p className="text-teal-300 font-semibold text-sm uppercase tracking-widest mb-4">Free Consultation</p>
              <h1 className="text-4xl sm:text-5xl font-bold mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
                Book Your Appointment
              </h1>
              <p className="text-teal-100 text-lg leading-relaxed mb-8">
                Fill in the form and our team will call you within 2 hours to confirm your slot.
                No consultation fee. No commitment.
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex gap-3 items-center">
                  <Phone size={18} className="text-teal-300 shrink-0" />
                  <div>
                    <p className="text-sm text-teal-200">Or call us directly</p>
                    <a href="tel:+918448262006" className="font-bold text-lg hover:text-teal-300 transition-colors">
                      +91-8448262006
                    </a>
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <Clock size={18} className="text-teal-300 shrink-0" />
                  <div>
                    <p className="text-sm text-teal-200">Clinic Hours</p>
                    <p className="font-medium">Mon–Sat: 10 AM – 8 PM</p>
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <Star size={18} className="text-yellow-400 shrink-0" />
                  <p className="font-medium">4.9★ rated — 500+ Google reviews</p>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-3">
                {["Free Consultation", "Pain-Free Treatment", "EMI Available", "Same-Day Appointments"].map((b) => (
                  <div key={b} className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-3 py-2.5 text-sm">
                    ✓ {b}
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Request an Appointment</h2>
              <p className="text-gray-500 text-sm mb-6">We confirm within 2 hours during clinic hours.</p>
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
