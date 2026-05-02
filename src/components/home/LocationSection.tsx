import { MapPin, Phone, Clock, Mail } from "lucide-react";
import Link from "next/link";

export default function LocationSection() {
  return (
    <section className="py-20 bg-white" id="location">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">Find Us</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}>
            Visit Dentcraft in Noida
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Easily accessible from all Noida sectors, Greater Noida, Ghaziabad, and Delhi.
            Free parking available.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.6!2d77.3677367!3d28.5402812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDMyJzI1LjAiTiA3N8KwMjInMDMuOSJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dentcraft Dental Clinic Location — Noida Sector-104"
            />
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-7 space-y-5">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="text-teal-700" size={20} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-0.5">Address</p>
                  <p className="text-gray-600 text-sm">
                    NL-01, Sector-104, Noida,<br />
                    Uttar Pradesh – 201304<br />
                    <span className="text-gray-400">(Near Yellow Chilli Restaurant)</span>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="text-teal-700" size={20} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-0.5">Phone</p>
                  <a href="tel:+918448262006" className="text-teal-600 hover:underline text-sm block">+91-8448262006</a>
                  <a href="tel:+918971504004" className="text-teal-600 hover:underline text-sm">+91-8971504004</a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="text-teal-700" size={20} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-0.5">Hours</p>
                  <p className="text-gray-600 text-sm">Monday – Saturday: 10:00 AM – 8:00 PM</p>
                  <p className="text-gray-600 text-sm">Sunday: By Appointment Only</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="text-teal-700" size={20} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 mb-0.5">Email</p>
                  <a href="mailto:info@dentcraftdentalclinic.com"
                    className="text-teal-600 hover:underline text-sm break-all">
                    info@dentcraftdentalclinic.com
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://maps.app.goo.gl/RkrH4YAWFQANeg87A"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-xl transition-colors"
              >
                Get Directions →
              </a>
              <Link
                href="/book-appointment"
                className="flex-1 text-center border-2 border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white font-semibold py-3 rounded-xl transition-colors"
              >
                Book Appointment
              </Link>
            </div>

            {/* Serving areas */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Serving patients from:</p>
              <div className="flex flex-wrap gap-2">
                {["Noida", "Greater Noida", "Ghaziabad", "Indirapuram", "Vaishali", "Delhi NCR", "Faridabad", "Gurugram"].map((area) => (
                  <span key={area} className="bg-teal-50 text-teal-700 text-xs font-medium px-3 py-1 rounded-full">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
