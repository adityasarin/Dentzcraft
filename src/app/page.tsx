import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import ServicesGrid from "@/components/home/ServicesGrid";
import WhyUs from "@/components/home/WhyUs";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import TeamSection from "@/components/home/TeamSection";
import FAQSection from "@/components/home/FAQSection";
import LocationSection from "@/components/home/LocationSection";
import AppointmentForm from "@/components/home/AppointmentForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best Dental Clinic in Noida Sector-104 | Dentcraft Multispeciality Dental",
  description:
    "Dentcraft Multispeciality Dental Clinic in Noida Sector-104 — dental implants, painless RCT, braces, clear aligners, smile design. 4.9★ rated, 5,000+ patients. Call +91-8448262006.",
  alternates: { canonical: "https://www.dentcraftdentalclinic.com" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ServicesGrid />
      <WhyUs />
      <TestimonialsSection />
      <TeamSection />

      {/* Inline Appointment Section */}
      <section className="py-20 bg-gradient-to-br from-teal-700 to-teal-900 text-white" id="book">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-teal-300 font-semibold text-sm uppercase tracking-widest mb-3">
              Free Consultation
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}>
              Book Your Appointment Today
            </h2>
            <p className="text-teal-200">
              Fill in your details and our team will call you within 2 hours to confirm.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <AppointmentForm />
          </div>
        </div>
      </section>

      <FAQSection />
      <LocationSection />

      {/* Blog preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">Dental Health Blog</p>
          <h2 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Learn, Smile, Repeat
          </h2>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            Expert dental health tips, treatment guides, and patient education from Dentcraft&apos;s specialist team.
          </p>
          <a
            href="/blog"
            className="inline-block border-2 border-teal-600 text-teal-600 font-semibold px-7 py-3 rounded-xl hover:bg-teal-600 hover:text-white transition-colors"
          >
            Visit Our Blog →
          </a>
        </div>
      </section>
    </>
  );
}
