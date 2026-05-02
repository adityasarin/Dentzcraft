"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, Upload } from "lucide-react";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Link from "next/link";

const treatments = [
  "Digital Smile Designing",
  "Dental Implants",
  "Full Mouth Rehabilitations",
  "Advanced Teeth Whitening",
  "Painless Root Canal Treatments",
  "Advanced Fillings",
  "Advance Braces",
  "Pediatric Dentistry",
  "Advanced Gum Treatments",
  "Single Day Crowns and Bridges",
  "Comprehensive Dental Consultations",
  "ALL-ON-4 Fixed Teeth",
  "Invisalign, Clear Aligners and Transparent Braces",
];

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email"),
  country: z.string().min(1, "Please select your country"),
  phone: z.string().min(6, "Please enter a valid phone number"),
  address: z.string().optional(),
  treatments: z.array(z.string()).min(1, "Please select at least one treatment"),
  comments: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const countries = [
  "India", "United States", "United Kingdom", "Canada", "Australia",
  "UAE", "Singapore", "Germany", "Netherlands", "New Zealand",
  "South Africa", "Kenya", "Nigeria", "Malaysia", "Other",
];

export default function RequestQuotePage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [xrayFile, setXrayFile] = useState<string>("");
  const [photoFile, setPhotoFile] = useState<string>("");

  const { register, handleSubmit, formState: { errors }, watch } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { treatments: [] },
  });

  const selectedTreatments = watch("treatments") || [];

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: "quote", xrayFile, photoFile }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <CheckCircle size={64} className="text-teal-600 mx-auto mb-5" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Quote Request Received!</h2>
          <p className="text-gray-500 mb-6">
            Our team will review your details and send a personalised treatment plan with cost estimate within 24 hours.
          </p>
          <Link href="/" className="inline-block bg-teal-600 text-white font-bold px-7 py-3 rounded-xl hover:bg-teal-700 transition-colors">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.dentcraftdentalclinic.com" },
          { name: "Request a Quote", url: "https://www.dentcraftdentalclinic.com/request-quote" },
        ]}
      />

      <section className="bg-gradient-to-br from-teal-800 to-teal-700 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
            Request a Quote
          </h1>
          <p className="text-teal-200 max-w-xl mx-auto">
            Tell us about your dental needs. Attach X-rays or photos if available.
            We&apos;ll send a detailed treatment plan and cost estimate within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-14 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Personal details */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                  <input {...register("name")} placeholder="Your full name"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                  <input {...register("email")} type="email" placeholder="your@email.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Country *</label>
                  <select {...register("country")}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                    <option value="">Select country</option>
                    {countries.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone / WhatsApp *</label>
                  <input {...register("phone")} placeholder="+1 555 000 0000"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Address (optional)</label>
                <input {...register("address")} placeholder="City, State, Country"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
              </div>

              {/* Treatment checkboxes */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Treatments Interested In *{" "}
                  <span className="font-normal text-gray-400">(select all that apply)</span>
                </label>
                <div className="grid sm:grid-cols-2 gap-2">
                  {treatments.map((t) => (
                    <label key={t} className="flex items-start gap-2.5 cursor-pointer group">
                      <input type="checkbox" value={t} {...register("treatments")}
                        className="mt-0.5 w-4 h-4 accent-teal-600 rounded" />
                      <span className={`text-sm leading-snug ${selectedTreatments.includes(t) ? "text-teal-700 font-medium" : "text-gray-600"}`}>
                        {t}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.treatments && <p className="text-red-500 text-xs mt-2">{errors.treatments.message}</p>}
              </div>

              {/* File uploads */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Attach X-Ray (optional)</label>
                  <label className="flex items-center gap-3 border-2 border-dashed border-gray-200 hover:border-teal-400 rounded-xl px-4 py-3 cursor-pointer transition-colors">
                    <Upload size={18} className="text-gray-400" />
                    <span className="text-sm text-gray-500">{xrayFile || "Choose file..."}</span>
                    <input type="file" accept="image/*,.pdf" className="hidden"
                      onChange={(e) => setXrayFile(e.target.files?.[0]?.name || "")} />
                  </label>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Attach Photo (optional)</label>
                  <label className="flex items-center gap-3 border-2 border-dashed border-gray-200 hover:border-teal-400 rounded-xl px-4 py-3 cursor-pointer transition-colors">
                    <Upload size={18} className="text-gray-400" />
                    <span className="text-sm text-gray-500">{photoFile || "Choose file..."}</span>
                    <input type="file" accept="image/*" className="hidden"
                      onChange={(e) => setPhotoFile(e.target.files?.[0]?.name || "")} />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Comments / Concerns (optional)</label>
                <textarea {...register("comments")} rows={4} placeholder="Describe your dental concerns, symptoms, or any questions..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none" />
              </div>

              <button type="submit" disabled={loading}
                className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-bold py-4 rounded-xl transition-colors text-base">
                {loading ? "Submitting..." : "Submit Quote Request →"}
              </button>
              <p className="text-center text-gray-400 text-xs">
                We respond within 24 hours. Your information is kept strictly confidential.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
