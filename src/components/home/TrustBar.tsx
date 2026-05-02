"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 5000, suffix: "+", label: "Patients Treated" },
  { value: 4.9, suffix: "★", label: "Google Rating", decimals: 1 },
  { value: 13, suffix: "+", label: "Specialties" },
  { value: 10, suffix: "+", label: "Years of Excellence" },
];

const badges = [
  { emoji: "🏅", text: "BITEIN National Award 2017" },
  { emoji: "🎓", text: "RGUHS Gold Medalist" },
  { emoji: "🛡️", text: "ISO 9001:2015 Certified" },
];

function Counter({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + increment, value);
            setCount(parseFloat(current.toFixed(decimals)));
            if (current >= value) clearInterval(timer);
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, decimals]);

  return (
    <span ref={ref}>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString()}
      {suffix}
    </span>
  );
}

export default function TrustBar() {
  return (
    <section className="bg-white border-b border-gray-100">
      {/* Animated stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="group">
              <div className="text-4xl lg:text-5xl font-bold text-teal-600 mb-2">
                <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
              </div>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Award / certification badges */}
      <div className="border-t border-gray-100 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-center gap-6">
          {badges.map((b) => (
            <div key={b.text} className="flex items-center gap-2 text-sm font-semibold text-teal-800">
              <span>{b.emoji}</span>
              <span>{b.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
