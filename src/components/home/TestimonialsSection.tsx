import { Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import Image from "next/image";
import Link from "next/link";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const displayed = testimonials.slice(0, 6);

  return (
    <section className="py-20 bg-gray-50" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">Patient Stories</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}>
            Real Smiles. Real Stories.
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Don&apos;t take our word for it — hear from the 5,000+ patients who&apos;ve trusted
            Dentcraft with their smiles.
          </p>
          {/* Google rating badge */}
          <div className="inline-flex items-center gap-2 mt-5 bg-white border border-gray-200 rounded-full px-5 py-2 shadow-sm">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/120px-Google_2015_logo.svg.png"
              alt="Google" className="h-4" />
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />)}
            </div>
            <span className="text-gray-700 font-semibold text-sm">4.9</span>
            <span className="text-gray-400 text-sm">· 500+ reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((t, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="flex items-start gap-3 mb-4">
                <div className="shrink-0">
                  {t.photo ? (
                    <Image
                      src={t.photo}
                      alt={t.name}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-teal-100"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-lg">
                      {t.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{t.profession} · {t.location}</p>
                    </div>
                    <StarRating rating={t.rating} />
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-4">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center justify-between text-xs text-gray-400 border-t border-gray-50 pt-3">
                <span className="bg-teal-50 text-teal-700 font-medium px-2 py-0.5 rounded-full">
                  {t.treatment}
                </span>
                <span>{t.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-2 border-2 border-teal-600 text-teal-600 font-semibold px-7 py-3 rounded-xl hover:bg-teal-600 hover:text-white transition-colors"
          >
            Read All Patient Stories →
          </Link>
        </div>
      </div>
    </section>
  );
}
