import Link from "next/link";
import Image from "next/image";
import { Phone, Award } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 text-white overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-300 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            {/* Award badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-400/40 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <Award size={14} className="text-yellow-400" />
              <span>BITEIN National Award 2017 · ISO 9001:2015 Certified</span>
            </div>

            {/* Real tagline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}>
              The smile we spread,{" "}
              <span className="text-teal-300">is contagious</span>
            </h1>

            {/* Real vision statement */}
            <p className="text-lg text-teal-100 leading-relaxed mb-4 max-w-lg">
              A vision to perform and deliver the best dental treatments available in the world,
              while creating a luxury dental experience, like non-other.
            </p>
            <p className="text-base text-teal-200 mb-8 italic">
              &ldquo;Not just a painless, but also the most comforting dental experience ever.&rdquo;
            </p>

            {/* Trust pills */}
            <div className="flex flex-wrap gap-3 mb-9">
              {[
                { icon: "⭐", text: "4.9★ Google Rating" },
                { icon: "🏅", text: "RGUHS Gold Medalist" },
                { icon: "🛡️", text: "ISO 9001:2015 Certified" },
                { icon: "🦷", text: "5,000+ Happy Patients" },
              ].map((pill) => (
                <span key={pill.text} className="flex items-center gap-1.5 bg-white/10 border border-white/20 rounded-full px-3 py-1.5 text-sm">
                  {pill.icon} {pill.text}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/book-appointment"
                className="bg-white text-teal-800 font-bold text-base px-7 py-4 rounded-xl hover:bg-teal-50 transition-colors text-center shadow-lg"
              >
                Book Free Consultation
              </Link>
              <a
                href="tel:+918448262006"
                className="flex items-center justify-center gap-2 border-2 border-white/60 hover:border-white text-white font-semibold text-base px-7 py-4 rounded-xl transition-colors"
              >
                <Phone size={18} /> +91-8448262006
              </a>
            </div>

            <p className="text-teal-200 text-sm mt-4">
              📍 NL-01, Sector-104, Noida &nbsp;·&nbsp; Mon–Sat 10 AM–8 PM
            </p>
          </div>

          {/* Right: Clinic image + stats */}
          <div className="hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://www.dentcraftdentalclinic.com/assets/images/DC-about.JPG"
                alt="Dentcraft Dental Clinic — Modern dental facility in Noida Sector-104"
                width={600}
                height={420}
                className="w-full h-80 object-cover"
                priority
              />
              {/* Teal gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-transparent to-transparent" />
              {/* Stats overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { number: "5,000+", label: "Patients" },
                    { number: "4.9★", label: "Google" },
                    { number: "₹0", label: "Consultation" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/15 backdrop-blur-sm rounded-xl p-3 text-center border border-white/20">
                      <div className="text-lg font-bold text-white">{stat.number}</div>
                      <div className="text-teal-200 text-xs">{stat.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 p-3 bg-yellow-500/20 border border-yellow-400/30 rounded-xl">
                  <p className="text-sm text-yellow-200 font-semibold">🏅 Dr. Aditi Sarin — BITEIN National Award 2017</p>
                  <p className="text-xs text-yellow-300/80 mt-0.5">RGUHS Gold Medalist · Honoured by VP of India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
