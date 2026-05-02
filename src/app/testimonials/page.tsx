import type { Metadata } from "next";
import { testimonials } from "@/data/testimonials";
import { Star } from "lucide-react";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Patient Testimonials | Dentcraft Dental Clinic Noida",
  description:
    "Read real patient reviews for Dentcraft Dental Clinic Noida. 4.9★ rated on Google. 500+ verified reviews for implants, RCT, smile design & more.",
  alternates: { canonical: "https://www.dentcraftdentalclinic.com/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.dentcraftdentalclinic.com" },
          { name: "Testimonials", url: "https://www.dentcraftdentalclinic.com/testimonials" },
        ]}
      />

      <section className="bg-gradient-to-br from-teal-800 to-teal-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Patient Stories
          </h1>
          <p className="text-teal-100 max-w-xl mx-auto">
            Real smiles. Real transformations. Over 5,000 patients trust Dentcraft.
          </p>
          <div className="inline-flex items-center gap-2 mt-5 bg-white/10 border border-white/20 rounded-full px-5 py-2">
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />)}
            </div>
            <span className="font-bold">4.9 / 5</span>
            <span className="text-teal-200 text-sm">· 500+ Google Reviews</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-bold text-gray-900">{t.name}</p>
                    <p className="text-gray-400 text-xs mt-0.5">📍 {t.location}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-4">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center justify-between text-xs text-gray-400 border-t border-gray-50 pt-3">
                  <span className="bg-teal-50 text-teal-700 font-medium px-2 py-0.5 rounded-full">{t.treatment}</span>
                  <span>{t.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-teal-700 text-white text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-3">Ready to create your own success story?</h2>
          <p className="text-teal-200 mb-6">Book a free consultation today.</p>
          <Link href="/book-appointment"
            className="inline-block bg-white text-teal-700 font-bold px-8 py-3 rounded-xl hover:bg-teal-50 transition-colors">
            Book Free Consultation →
          </Link>
        </div>
      </section>
    </>
  );
}
