import Link from "next/link";
import { ArrowRight } from "lucide-react";

const featuredServices = [
  {
    emoji: "🦷",
    title: "Dental Implants",
    description: "Permanent teeth from ₹25,000. 98% success rate. Lifetime solution.",
    href: "/services/dental-implants",
    tag: "Most Popular",
  },
  {
    emoji: "✨",
    title: "Smile Design",
    description: "Full smile makeovers with digital preview. Veneers, whitening & more.",
    href: "/services/cosmetic-dentistry-smile-design",
    tag: null,
  },
  {
    emoji: "😁",
    title: "Clear Aligners",
    description: "Invisible orthodontics from ₹60,000. EMI available. No food restrictions.",
    href: "/services/clear-aligners-invisalign",
    tag: "Trending",
  },
  {
    emoji: "🔬",
    title: "Root Canal (RCT)",
    description: "Painless single-sitting RCT from ₹3,500. Rotary endodontics.",
    href: "/services/root-canal-treatment",
    tag: null,
  },
  {
    emoji: "💪",
    title: "All-on-4 Teeth",
    description: "Full arch fixed teeth in one day. No more dentures. Walk out smiling.",
    href: "/services/all-on-4-fixed-teeth",
    tag: "Life-Changing",
  },
  {
    emoji: "👶",
    title: "Pediatric Dentistry",
    description: "Fun, fear-free dental care for children. Gentle experts for ages 1–17.",
    href: "/services/pediatric-dentistry",
    tag: null,
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-20 bg-gray-50" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">Our Treatments</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}>
            13+ Specialties Under One Roof
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            From routine cleanings to complex full-mouth rehabilitation — everything you need for
            a healthy, beautiful smile, all at our Noida Sector-104 clinic.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group bg-white rounded-2xl p-7 border border-gray-100 hover:border-teal-200 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
            >
              {service.tag && (
                <span className="absolute top-4 right-4 bg-teal-50 text-teal-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                  {service.tag}
                </span>
              )}
              <div className="text-4xl mb-4">{service.emoji}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{service.description}</p>
              <span className="inline-flex items-center gap-1 text-teal-600 font-semibold text-sm group-hover:gap-2 transition-all">
                Learn More <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>

        {/* View all link */}
        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border-2 border-teal-600 text-teal-600 font-semibold px-7 py-3 rounded-xl hover:bg-teal-600 hover:text-white transition-colors"
          >
            View All 12 Treatments <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
