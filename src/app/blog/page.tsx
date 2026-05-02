import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dental Health Blog | Tips & Guides | Dentcraft Noida",
  description:
    "Expert dental health tips, treatment guides, and oral care advice from Dentcraft Noida's MDS-qualified specialists. Learn about implants, braces, whitening & more.",
  alternates: { canonical: "https://www.dentcraftdentalclinic.com/blog" },
};

const blogPosts = [
  {
    slug: "how-long-do-dental-implants-last",
    title: "How Long Do Dental Implants Last? A Complete Guide",
    excerpt: "Dental implants can last 20–30 years or a lifetime with proper care. Learn what affects implant longevity and how to make yours last.",
    category: "Dental Implants",
    date: "April 2026",
    readTime: "5 min read",
  },
  {
    slug: "clear-aligners-vs-braces-which-is-better",
    title: "Clear Aligners vs Braces: Which is Right for You in 2026?",
    excerpt: "Both effectively straighten teeth, but they differ in cost, comfort, and suitability. Our orthodontist explains which option works best for different cases.",
    category: "Orthodontics",
    date: "March 2026",
    readTime: "7 min read",
  },
  {
    slug: "root-canal-myths-busted",
    title: "7 Root Canal Myths Busted by a Noida Dentist",
    excerpt: "Root canal treatment has an undeserved scary reputation. We bust the most common myths about RCT and explain what modern treatment actually feels like.",
    category: "Root Canal",
    date: "March 2026",
    readTime: "6 min read",
  },
  {
    slug: "teeth-whitening-at-home-vs-professional",
    title: "At-Home vs Professional Teeth Whitening: Which Works Better?",
    excerpt: "OTC strips vs. laser whitening — we compare results, safety, and cost so you can make the right choice for your smile.",
    category: "Cosmetic Dentistry",
    date: "February 2026",
    readTime: "5 min read",
  },
  {
    slug: "all-on-4-vs-dentures",
    title: "All-on-4 Implants vs Dentures: A Comprehensive Comparison",
    excerpt: "If you're missing most or all teeth, the choice between All-on-4 implants and dentures is life-changing. Here's everything you need to know.",
    category: "Dental Implants",
    date: "February 2026",
    readTime: "8 min read",
  },
  {
    slug: "gum-disease-signs-and-treatment",
    title: "Bleeding Gums? Signs of Gum Disease & When to See a Dentist",
    excerpt: "Bleeding gums are never normal. Learn the early warning signs of gum disease and why treating it early is crucial for your overall health.",
    category: "Gum Health",
    date: "January 2026",
    readTime: "5 min read",
  },
];

const categories = ["All", "Dental Implants", "Orthodontics", "Cosmetic Dentistry", "Root Canal", "Gum Health"];

export default function BlogPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.dentcraftdentalclinic.com" },
          { name: "Blog", url: "https://www.dentcraftdentalclinic.com/blog" },
        ]}
      />

      <section className="bg-gradient-to-br from-teal-800 to-teal-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Dental Health Blog
          </h1>
          <p className="text-teal-100 max-w-xl mx-auto">
            Expert advice from Dentcraft&apos;s MDS-qualified specialists. Learn everything about dental health, treatments, and oral care.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category filters */}
          <div className="flex flex-wrap gap-3 mb-10 justify-center">
            {categories.map((c, i) => (
              <button key={c}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? "bg-teal-600 text-white" : "bg-white text-gray-600 hover:bg-teal-50 border border-gray-200"}`}>
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {blogPosts.map((post) => (
              <article key={post.slug} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-44 bg-gradient-to-br from-teal-100 to-teal-200 flex items-center justify-center">
                  <span className="text-5xl">🦷</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-teal-50 text-teal-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-gray-400 text-xs">{post.readTime}</span>
                  </div>
                  <h2 className="font-bold text-gray-900 mb-2 leading-snug hover:text-teal-700 transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-xs">{post.date}</span>
                    <Link href={`/blog/${post.slug}`}
                      className="text-teal-600 font-semibold text-sm hover:underline">
                      Read More →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
