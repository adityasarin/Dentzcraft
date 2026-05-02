import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import AppointmentForm from "@/components/home/AppointmentForm";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Dentcraft | Dental Clinic in Noida Sector-104",
  description:
    "Contact Dentcraft Dental Clinic in Noida Sector-104. Call +91-8448262006, email info@dentcraftdentalclinic.com, or book online. Mon–Sat 10AM–8PM.",
  alternates: { canonical: "https://www.dentcraftdentalclinic.com/contact" },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.dentcraftdentalclinic.com" },
          { name: "Contact", url: "https://www.dentcraftdentalclinic.com/contact" },
        ]}
      />

      <section className="bg-gradient-to-br from-teal-800 to-teal-700 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
            Contact Us
          </h1>
          <p className="text-teal-200">We&apos;re here Monday to Saturday, 10 AM – 8 PM. Reach out anytime.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact details */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-7">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="text-teal-700" size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Address</p>
                    <p className="text-gray-600 text-sm">NL-01, Sector-104, Noida, Uttar Pradesh – 201304<br />
                      <span className="text-gray-400">(Near Yellow Chilli Restaurant)</span></p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="text-teal-700" size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Phone</p>
                    <a href="tel:+918448262006" className="block text-teal-600 hover:underline text-sm">+91-8448262006</a>
                    <a href="tel:+918971504004" className="block text-teal-600 hover:underline text-sm">+91-8971504004</a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="text-teal-700" size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Email</p>
                    <a href="mailto:info@dentcraftdentalclinic.com" className="text-teal-600 hover:underline text-sm break-all">
                      info@dentcraftdentalclinic.com
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="text-teal-700" size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Clinic Hours</p>
                    <p className="text-gray-600 text-sm">Monday – Saturday: 10:00 AM – 8:00 PM</p>
                    <p className="text-gray-600 text-sm">Sunday: By Appointment Only</p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 rounded-2xl overflow-hidden border border-gray-100 h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.6!2d77.3677367!3d28.5402812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDMyJzI1LjAiTiA3N8KwMjInMDMuOSJF!5e0!3m2!1sen!2sin!4v1"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dentcraft location map"
                />
              </div>
            </div>

            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Book an Appointment</h2>
              <p className="text-gray-500 text-sm mb-7">Fill this form and we&apos;ll call you within 2 hours.</p>
              <div className="bg-gray-50 rounded-2xl p-7 border border-gray-100">
                <AppointmentForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
