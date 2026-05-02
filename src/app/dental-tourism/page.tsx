import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import AppointmentForm from "@/components/home/AppointmentForm";
import Link from "next/link";
import FAQSchema from "@/components/seo/FAQSchema";

export const metadata: Metadata = {
  title: "Dental Tourism in Noida India | Dentcraft — World-Class Care, Fraction of the Cost",
  description:
    "Dental tourism packages at Dentcraft Noida. Save 60–80% on implants, smile design & full mouth rehab vs. USA/UK prices. Accommodation & transfers included. Call +91-8448262006.",
  alternates: { canonical: "https://www.dentcraftdentalclinic.com/dental-tourism" },
};

const tourismFaqs = [
  {
    question: "How much can I save on dental treatment in India vs the USA or UK?",
    answer: "Dental treatment in India costs 60–80% less than in the USA or UK. A dental implant costs $3,000–$5,000 in the USA versus ₹25,000–₹80,000 (approx. $300–$960) at Dentcraft Noida. Full mouth rehabilitation costing $50,000+ in the US can be done for ₹3,00,000–₹5,00,000 in India.",
  },
  {
    question: "Does Dentcraft provide airport pickup and accommodation for dental tourists?",
    answer: "Yes. Our dental tourism coordinator arranges airport pickup from IGI Airport or Indira Gandhi International Airport, hotel accommodation in Noida/Greater Noida, and daily transfers to and from the clinic. We work with partner hotels at preferential rates.",
  },
  {
    question: "Is dental treatment quality comparable to Western standards?",
    answer: "Absolutely. Dentcraft uses internationally certified implant brands (BioHorizons, Osstem), authentic Invisalign aligners, E.max ceramics, and Zirconia crowns — the same materials used in the USA and Europe. Our dentists have international training and certifications.",
  },
  {
    question: "How many trips to India do I need for dental treatment?",
    answer: "For most treatments like crowns, veneers, and straightforward implants, we recommend 10–14 days per visit. Full mouth rehabilitation may require 2 visits (initial treatment + fitting). We plan all treatment to minimise the number of trips.",
  },
];

export default function DentalTourismPage() {
  return (
    <>
      <FAQSchema faqs={tourismFaqs} />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.dentcraftdentalclinic.com" },
          { name: "Dental Tourism", url: "https://www.dentcraftdentalclinic.com/dental-tourism" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-900 to-teal-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-teal-300 font-semibold text-sm uppercase tracking-widest mb-4">Dental Tourism</p>
              <h1 className="text-4xl sm:text-5xl font-bold mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
                World-Class Dental Care in India — at a Fraction of the Cost
              </h1>
              <p className="text-teal-100 text-lg leading-relaxed mb-8">
                Save 60–80% on dental implants, smile design, and full mouth rehabilitation versus USA and UK prices.
                All-inclusive packages with airport transfer and accommodation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/book-appointment"
                  className="bg-white text-teal-800 font-bold px-7 py-4 rounded-xl hover:bg-teal-50 transition-colors text-center">
                  Get Free Cost Estimate →
                </Link>
                <a href="tel:+918448262006"
                  className="border-2 border-white/60 hover:border-white text-white font-semibold px-7 py-4 rounded-xl transition-colors text-center">
                  WhatsApp / Call Us
                </a>
              </div>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-2xl p-8">
              <h2 className="text-xl font-semibold mb-6">Cost Comparison (USD)</h2>
              <div className="space-y-4">
                {[
                  { treatment: "Single Implant", usa: "$3,000–$5,000", india: "$300–$960" },
                  { treatment: "Full Arch (All-on-4)", usa: "$25,000–$40,000", india: "$3,000–$6,000" },
                  { treatment: "Porcelain Veneer (per tooth)", usa: "$1,000–$2,000", india: "$120–$240" },
                  { treatment: "Full Mouth Rehab", usa: "$30,000–$60,000", india: "$4,000–$7,000" },
                  { treatment: "Teeth Whitening", usa: "$500–$1,000", india: "$50–$145" },
                ].map((row) => (
                  <div key={row.treatment} className="flex items-center justify-between text-sm">
                    <span className="text-teal-100 flex-1">{row.treatment}</span>
                    <span className="text-red-300 line-through mr-3 text-xs">{row.usa}</span>
                    <span className="bg-teal-600 text-white font-bold px-3 py-1 rounded-full text-xs">{row.india}</span>
                  </div>
                ))}
              </div>
              <p className="text-teal-300 text-xs mt-4">* Approximate USD equivalent. Actual INR pricing varies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
              What&apos;s Included in Our Dental Tourism Package
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { emoji: "✈️", title: "Airport Transfer", desc: "Pickup and drop from IGI Airport, Delhi to your hotel and clinic." },
              { emoji: "🏨", title: "Hotel Accommodation", desc: "Partner hotels in Noida/Greater Noida at preferential rates. City tours on rest days." },
              { emoji: "🦷", title: "Full Treatment", desc: "All dental treatment by MDS-qualified specialists with internationally certified materials." },
              { emoji: "🩺", title: "Dedicated Coordinator", desc: "A personal patient coordinator available 24/7 throughout your stay in India." },
              { emoji: "📋", title: "Treatment Records", desc: "Complete digital records emailed to you for follow-up with your local dentist back home." },
              { emoji: "📞", title: "Post-Treatment Support", desc: "6-month remote support and follow-up consultations via video call after you return." },
            ].map((item) => (
              <div key={item.title} className="bg-gray-50 rounded-2xl p-7">
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center" style={{ fontFamily: "var(--font-playfair)" }}>
            Dental Tourism FAQs
          </h2>
          <div className="space-y-4">
            {tourismFaqs.map((faq, idx) => (
              <details key={idx} className="bg-white rounded-xl border border-gray-100">
                <summary className="cursor-pointer px-6 py-4 font-semibold text-gray-800 list-none flex items-center justify-between">
                  {faq.question}
                  <span className="text-teal-600 text-xl">+</span>
                </summary>
                <div className="px-6 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-3">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
              Get Your Free Cost Estimate
            </h2>
            <p className="text-gray-500">Tell us about your dental needs and we&apos;ll send a detailed treatment plan with cost within 24 hours.</p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <AppointmentForm />
          </div>
        </div>
      </section>
    </>
  );
}
