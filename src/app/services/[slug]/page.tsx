import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services, getServiceBySlug, getRelatedServices } from "@/data/services";
import FAQSchema from "@/components/seo/FAQSchema";
import ServiceSchema from "@/components/seo/ServiceSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import AppointmentForm from "@/components/home/AppointmentForm";
import { Clock, IndianRupee, ArrowRight, CheckCircle } from "lucide-react";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `https://www.dentcraftdentalclinic.com/services/${slug}`,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = getRelatedServices(service.relatedSlugs);

  return (
    <>
      <FAQSchema faqs={service.faqs} />
      <ServiceSchema
        name={service.title}
        description={service.metaDescription}
        url={`https://www.dentcraftdentalclinic.com/services/${slug}`}
        costRange={service.costRange}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.dentcraftdentalclinic.com" },
          { name: "Treatments", url: "https://www.dentcraftdentalclinic.com/services" },
          { name: service.shortTitle, url: `https://www.dentcraftdentalclinic.com/services/${slug}` },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-800 to-teal-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Link href="/services" className="text-teal-300 text-sm hover:text-white transition-colors mb-4 inline-block">
              ← All Treatments
            </Link>
            <div className="text-5xl mb-4">{service.icon}</div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
              {service.title}
            </h1>
            <p className="text-teal-100 text-lg leading-relaxed mb-8">{service.heroDescription}</p>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5">
                <IndianRupee size={16} className="text-teal-300" />
                <span className="text-sm font-medium">{service.costRange}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5">
                <Clock size={16} className="text-teal-300" />
                <span className="text-sm font-medium">{service.duration}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content + Form */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Benefits */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-5">Key Benefits</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.benefits.map((b) => (
                    <div key={b} className="flex gap-3 items-start">
                      <CheckCircle size={18} className="text-teal-600 mt-0.5 shrink-0" />
                      <span className="text-gray-700 text-sm">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-5">About this Treatment</h2>
                <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed">
                  {service.content.split("\n\n").map((para, i) => (
                    <p key={i} className="mb-4 text-sm leading-7">{para.replace(/\*\*/g, "")}</p>
                  ))}
                </div>
              </div>

              {/* Recovery info */}
              <div className="bg-teal-50 border border-teal-100 rounded-2xl p-6 mb-10">
                <h3 className="font-bold text-teal-900 mb-2">Recovery Time</h3>
                <p className="text-teal-800 text-sm">{service.recovery}</p>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {service.faqs.map((faq, idx) => (
                    <details key={idx} className="group bg-gray-50 rounded-xl border border-gray-100">
                      <summary className="cursor-pointer px-5 py-4 font-semibold text-gray-800 list-none flex items-center justify-between">
                        {faq.question}
                        <span className="text-teal-600 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                      </summary>
                      <div className="px-5 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-3">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar: Appointment form */}
            <div>
              <div className="sticky top-24">
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Book a Consultation</h3>
                  <p className="text-gray-500 text-sm mb-5">
                    Our team will call you within 2 hours.
                  </p>
                  <AppointmentForm compact />
                </div>

                {/* Direct call */}
                <div className="mt-4 bg-teal-600 rounded-2xl p-5 text-white text-center">
                  <p className="font-semibold mb-1">Prefer to call?</p>
                  <a href="tel:+918448262006" className="text-xl font-bold hover:text-teal-200 transition-colors">
                    +91-8448262006
                  </a>
                  <p className="text-teal-200 text-xs mt-1">Mon–Sat, 10 AM – 8 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related services */}
      {related.length > 0 && (
        <section className="py-14 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Treatments</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/services/${r.slug}`}
                  className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-teal-200 hover:shadow-md transition-all"
                >
                  <div className="text-3xl mb-3">{r.icon}</div>
                  <h3 className="font-bold text-gray-900 group-hover:text-teal-700 transition-colors mb-1">
                    {r.shortTitle}
                  </h3>
                  <p className="text-gray-500 text-sm mb-3">{r.tagline}</p>
                  <span className="inline-flex items-center gap-1 text-teal-600 text-sm font-semibold">
                    Learn More <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
