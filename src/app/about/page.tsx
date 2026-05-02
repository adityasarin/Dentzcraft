import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Dentcraft | Best Dental Clinic in Noida — Dr. Aditi Sarin",
  description:
    "Meet Dr. Aditi Sarin — RGUHS Gold Medalist, BITEIN National Award 2017 winner, and founder of Dentcraft Multispeciality Dental Clinic Noida. ISO 9001:2015 certified.",
  alternates: { canonical: "https://www.dentcraftdentalclinic.com/about" },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.dentcraftdentalclinic.com" },
          { name: "About Us", url: "https://www.dentcraftdentalclinic.com/about" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-800 to-teal-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            About Dentcraft
          </h1>
          <p className="text-teal-100 max-w-2xl mx-auto text-lg italic">
            &ldquo;The smile we spread, is contagious.&rdquo;
          </p>
        </div>
      </section>

      {/* Vision & Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">Our Vision</p>
              <h2 className="text-3xl font-bold text-gray-900 mb-5" style={{ fontFamily: "var(--font-playfair)" }}>
                A luxury dental experience, like non-other
              </h2>
              <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                <p>
                  Dentcraft was established with a vision to perform and deliver the best dental treatments
                  available in the world, while creating a luxury dental experience, like non-other.
                </p>
                <p>
                  Founded and led by Dr. Aditi Sarin — a RGUHS University Gold Medalist and winner of the
                  prestigious BITEIN National Award 2017 — Dentcraft brings world-class expertise to Noida
                  Sector-104. Dr. Sarin was personally honoured by the Vice President of India, Mr. Venkaiah
                  Naidu, in recognition of her outstanding contributions to dentistry.
                </p>
                <p>
                  Today, with a panel of some of the best dental specialists from across the country and
                  an ISO 9001:2015 certified facility, Dentcraft serves patients from across Noida, Greater
                  Noida, Ghaziabad, Delhi, and internationally through our dental tourism programme.
                </p>
              </div>
            </div>
            <div>
              <div className="relative rounded-2xl overflow-hidden shadow-lg mb-5">
                <Image
                  src="https://www.dentcraftdentalclinic.com/assets/images/DC-about.JPG"
                  alt="Dentcraft Dental Clinic — State-of-the-art facility in Noida Sector-104"
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block bg-teal-600/90 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                    ISO 9001:2015 Certified Facility · Sector-104, Noida
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { number: "2014", label: "Founded" },
                  { number: "5,000+", label: "Patients" },
                  { number: "4.9★", label: "Rating" },
                  { number: "13+", label: "Specialties" },
                  { number: "ISO", label: "9001:2015" },
                  { number: "₹0", label: "Consultation" },
                ].map((s) => (
                  <div key={s.label} className="bg-teal-50 rounded-xl py-3">
                    <div className="text-xl font-bold text-teal-700 mb-0.5">{s.number}</div>
                    <div className="text-gray-600 text-xs">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dr. Aditi Sarin */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">Meet the Founder</p>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
              Dr. Aditi Sarin
            </h2>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-8 lg:p-10 max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              <div className="text-center">
                <div className="w-36 h-36 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal-100 to-teal-200 flex items-center justify-center shadow-md overflow-hidden border-4 border-teal-200">
                  <Image
                    src="https://www.dentcraftdentalclinic.com/uploads/awards/awards_in11.jpg"
                    alt="Dr. Aditi Sarin — Dentcraft Dental Clinic"
                    width={144}
                    height={144}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-xl">Dr. Aditi Sarin</h3>
                <p className="text-teal-600 font-semibold text-sm mt-1">Director & Head Clinician</p>
                <p className="text-gray-400 text-xs mt-1">BDS, MDS</p>
              </div>
              <div className="lg:col-span-2 space-y-4 text-gray-600 text-sm leading-relaxed">
                <p>
                  Dr. Aditi Sarin is the Director and Head Clinician at Dentcraft Multispeciality Dental Clinic.
                  A University Gold Medallist from RGUHS with a Master&apos;s degree in dental sciences, she
                  founded Dentcraft with a mission to make world-class dental care accessible in Noida.
                </p>
                <p>
                  Her exceptional academic and professional achievements were recognised with the BITEIN
                  National Award 2017 — one of the most prestigious awards in Indian dentistry — and she was
                  personally honoured by the Vice President of India, Mr. Venkaiah Naidu.
                </p>
                <p>
                  Patients consistently describe Dr. Aditi as empathetic, gentle, and meticulous. She takes
                  time to explain every step of treatment in detail, ensuring patients feel informed and
                  comfortable throughout their dental journey.
                </p>

                {/* Awards */}
                <div className="mt-4 grid sm:grid-cols-2 gap-3 pt-4 border-t border-gray-100">
                  {[
                    { emoji: "🏅", title: "BITEIN National Award 2017", subtitle: "National recognition in dentistry" },
                    { emoji: "🎓", title: "RGUHS Gold Medal", subtitle: "University gold medallist" },
                    { emoji: "🇮🇳", title: "Honoured by VP of India", subtitle: "Mr. Venkaiah Naidu" },
                    { emoji: "🛡️", title: "ISO 9001:2015 Certified", subtitle: "Quality management certified" },
                  ].map((a) => (
                    <div key={a.title} className="flex gap-3 bg-teal-50 rounded-xl p-3">
                      <span className="text-2xl">{a.emoji}</span>
                      <div>
                        <p className="font-semibold text-gray-800 text-xs">{a.title}</p>
                        <p className="text-gray-500 text-xs">{a.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialist Panel */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">The Team</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Panel of Dental Specialists</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-8">
            Dentcraft hosts a panel of some of the best dental specialists from all over the country —
            covering orthodontics, endodontics, periodontics, oral surgery, and paediatric dentistry.
            Each visiting expert is MDS-qualified and brings deep clinical expertise to every treatment.
          </p>
          <div className="grid sm:grid-cols-4 gap-4">
            {["Orthodontics", "Endodontics", "Periodontics", "Paediatric Dentistry"].map((s) => (
              <div key={s} className="bg-teal-50 rounded-xl p-4 text-sm font-semibold text-teal-800">
                {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Dentcraft Promise */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-10" style={{ fontFamily: "var(--font-playfair)" }}>
            The Dentcraft Promise
          </h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { emoji: "⚡", title: "Cutting Edge Technology", desc: "Digital diagnostics, smile designing software, lasers, and advanced whitening systems." },
              { emoji: "😌", title: "Pain-Free Care", desc: "Not just a painless, but also the most comforting dental experience ever." },
              { emoji: "🛡️", title: "Strict Sterilization", desc: "International sterilization guidelines with absolutely no compromises on hygiene." },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-7 border border-gray-100">
                <div className="text-4xl mb-4">{v.emoji}</div>
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/book-appointment"
              className="inline-block bg-teal-600 hover:bg-teal-700 text-white font-bold px-8 py-4 rounded-xl transition-colors">
              Book Your Free Consultation →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
