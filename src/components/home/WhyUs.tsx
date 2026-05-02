import Link from "next/link";

const promises = [
  {
    emoji: "⚡",
    title: "Cutting Edge Technology",
    description:
      "State-of-the-art facility with digital diagnostic aids, smile designing software, lasers, and advanced whitening systems — all meeting international benchmarks.",
  },
  {
    emoji: "💎",
    title: "Advanced Materials",
    description:
      "The highest quality, internationally recommended materials are used for every case. No compromises — only what is deemed best for your specific treatment.",
  },
  {
    emoji: "🏆",
    title: "Top-notch Expertise",
    description:
      "World-class trained dental surgeons led by Dr. Aditi Sarin — RGUHS Gold Medalist and BITEIN National Award winner. Gentle approach, continuous learning.",
  },
  {
    emoji: "📋",
    title: "Comprehensive Holistic Planning",
    description:
      "Meticulous, personalised treatment planning that addresses all your dental needs systematically — nothing is overlooked, nothing is rushed.",
  },
  {
    emoji: "🛡️",
    title: "Strict Sterilization",
    description:
      "Stringent adherence to international sterilization guidelines with absolutely no compromises on hygiene standards. Your safety is non-negotiable.",
  },
  {
    emoji: "✅",
    title: "Long Term Warranties",
    description:
      "Extended treatment warranties backed by advanced equipment, superior materials, and skilled execution. We stand behind every procedure we perform.",
  },
  {
    emoji: "💳",
    title: "Treatment Finance Options",
    description:
      "Easy EMI options that recognise the financial commitment of premium dental care. World-class dentistry should be accessible — not a burden.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">Our Commitment</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}>
            The Dentcraft Promise
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Seven pillars that define how we treat every patient, every time — because you deserve
            the best dental experience in the world, right here in Noida.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {promises.slice(0, 6).map((p) => (
            <div key={p.title} className="flex gap-5">
              <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center shrink-0 text-2xl">
                {p.emoji}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1.5">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 7th pillar + CTA — full width banner */}
        <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex gap-5 items-start">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center shrink-0 text-2xl">
              💳
            </div>
            <div>
              <h3 className="font-bold text-xl mb-1">{promises[6].title}</h3>
              <p className="text-teal-100 text-sm leading-relaxed max-w-xl">{promises[6].description}</p>
            </div>
          </div>
          <Link
            href="/book-appointment"
            className="shrink-0 bg-white text-teal-700 font-bold px-7 py-3 rounded-xl hover:bg-teal-50 transition-colors whitespace-nowrap"
          >
            Ask About EMI →
          </Link>
        </div>
      </div>
    </section>
  );
}
