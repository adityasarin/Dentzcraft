"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { homeFaqs } from "@/data/faq";
import FAQSchema from "@/components/seo/FAQSchema";

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 bg-gray-50" id="faq">
      <FAQSchema faqs={homeFaqs} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900"
            style={{ fontFamily: "var(--font-playfair)" }}>
            Common Questions Answered
          </h2>
        </div>

        <div className="space-y-3">
          {homeFaqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <button
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-semibold text-gray-800 hover:text-teal-700 transition-colors"
                onClick={() => setOpen(open === idx ? null : idx)}
                aria-expanded={open === idx}
              >
                <span className="text-base">{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-teal-600 shrink-0 transition-transform duration-200 ${open === idx ? "rotate-180" : ""}`}
                />
              </button>
              {open === idx && (
                <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
