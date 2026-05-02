import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Before & After Gallery | Dentcraft Dental Clinic Noida",
  description:
    "View real before and after dental transformation photos from Dentcraft Noida — smile design, implants, veneers, teeth whitening, and orthodontics.",
  alternates: { canonical: "https://www.dentcraftdentalclinic.com/gallery" },
};

const BASE = "https://www.dentcraftdentalclinic.com";

const beforeAfterPairs = [
  { before: `${BASE}/uploads/galleries/lg/1-before1566403352.jpg`, after: `${BASE}/uploads/galleries/lg/1-after1566403372.jpg`, label: "Smile Transformation" },
  { before: `${BASE}/uploads/galleries/lg/2-before1566403392.jpg`, after: `${BASE}/uploads/galleries/lg/2-after1566403411.jpg`, label: "Teeth Whitening" },
  { before: `${BASE}/uploads/galleries/lg/4-before1566403451.jpg`, after: `${BASE}/uploads/galleries/lg/4-after1566403466.jpg`, label: "Smile Design" },
  { before: `${BASE}/uploads/galleries/lg/5-before1566403495.jpg`, after: `${BASE}/uploads/galleries/lg/5-after1566403509.jpg`, label: "Orthodontics" },
  { before: `${BASE}/uploads/galleries/lg/8-before1566403581.jpg`, after: `${BASE}/uploads/galleries/lg/8-after1566403597.jpg`, label: "Full Mouth Rehab" },
  { before: `${BASE}/uploads/galleries/lg/9-before1566403618.jpg`, after: `${BASE}/uploads/galleries/lg/9-after1566403635.jpg`, label: "Veneers" },
  { before: `${BASE}/uploads/galleries/lg/10-before1566403699.jpg`, after: `${BASE}/uploads/galleries/lg/10-after1566403717.jpg`, label: "Implants" },
  { before: `${BASE}/uploads/galleries/lg/11-before1566403739.jpg`, after: `${BASE}/uploads/galleries/lg/11-after1566403755.jpg`, label: "Smile Design" },
  { before: `${BASE}/uploads/galleries/lg/12-before1566403777.jpg`, after: `${BASE}/uploads/galleries/lg/12-after1566403793.jpg`, label: "Teeth Whitening" },
  { before: `${BASE}/uploads/galleries/lg/13-before1566403816.jpg`, after: `${BASE}/uploads/galleries/lg/13-after1566403828.jpg`, label: "Full Mouth Rehab" },
];

const clinicWorks = [
  `${BASE}/assets/images/works/1.jpg`,
  `${BASE}/assets/images/works/2.jpg`,
  `${BASE}/assets/images/works/3.jpg`,
  `${BASE}/assets/images/works/4.jpg`,
  `${BASE}/assets/images/works/5.jpg`,
  `${BASE}/assets/images/works/6.jpg`,
  `${BASE}/assets/images/works/7.jpg`,
  `${BASE}/assets/images/works/8.jpg`,
  `${BASE}/assets/images/works/9.jpg`,
  `${BASE}/assets/images/works/10.jpg`,
  `${BASE}/assets/images/works/11.jpg`,
];

const patientPictures = [
  `${BASE}/uploads/galleries/lg/dentcraft-patient-picture-101566752799.jpg`,
  `${BASE}/uploads/galleries/lg/dentcraft-patient-picture-111566753318.jpg`,
  `${BASE}/uploads/galleries/lg/dentcraft-patient-picture-131566996082.jpg`,
  `${BASE}/uploads/galleries/lg/dentcraft-patient-picture-141566753390.jpg`,
];

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.dentcraftdentalclinic.com" },
          { name: "Gallery", url: "https://www.dentcraftdentalclinic.com/gallery" },
        ]}
      />

      <section className="bg-gradient-to-br from-teal-800 to-teal-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Before &amp; After Gallery
          </h1>
          <p className="text-teal-100 max-w-xl mx-auto">
            Real transformations from real Dentcraft patients. Every smile tells a story.
          </p>
        </div>
      </section>

      {/* Before / After Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-2">Smile Transformations</p>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
              Before &amp; After
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {beforeAfterPairs.map((pair, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <Image
                      src={pair.before}
                      alt={`Before ${pair.label} — Dentcraft Noida`}
                      width={300}
                      height={240}
                      className="w-full h-40 object-cover"
                    />
                    <span className="absolute top-2 left-2 bg-gray-900/70 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                      Before
                    </span>
                  </div>
                  <div className="relative">
                    <Image
                      src={pair.after}
                      alt={`After ${pair.label} — Dentcraft Noida`}
                      width={300}
                      height={240}
                      className="w-full h-40 object-cover"
                    />
                    <span className="absolute top-2 right-2 bg-teal-600/90 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                      After
                    </span>
                  </div>
                </div>
                <div className="px-4 py-3 bg-gray-50">
                  <p className="text-sm font-semibold text-gray-800">{pair.label}</p>
                  <p className="text-xs text-teal-600 mt-0.5">Dentcraft Multispeciality Dental Clinic, Noida</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Works Portfolio */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-2">Our Work</p>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
              Clinical Portfolio
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {clinicWorks.map((src, i) => (
              <div key={i} className="rounded-xl overflow-hidden aspect-square shadow-sm hover:shadow-md transition-shadow">
                <Image
                  src={src}
                  alt={`Dentcraft dental work ${i + 1} — Noida`}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Happy Patients */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-2">Our Patients</p>
            <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
              Happy Smiles
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {patientPictures.map((src, i) => (
              <div key={i} className="rounded-2xl overflow-hidden aspect-square shadow-sm hover:shadow-md transition-shadow">
                <Image
                  src={src}
                  alt={`Happy Dentcraft patient ${i + 1} — Noida`}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-teal-700 text-white text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-3">Want to see more transformations?</h2>
          <p className="text-teal-200 mb-6">Book a free consultation to discuss your smile goals.</p>
          <Link href="/book-appointment"
            className="inline-block bg-white text-teal-700 font-bold px-8 py-3 rounded-xl hover:bg-teal-50 transition-colors">
            Book Appointment →
          </Link>
        </div>
      </section>
    </>
  );
}
