export default function DentistSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dentist",
        "@id": "https://www.dentcraftdentalclinic.com/#dentist",
        name: "Dentcraft Multispeciality Dental Clinic",
        alternateName: "Dentcraft Dental Clinic Noida",
        url: "https://www.dentcraftdentalclinic.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.dentcraftdentalclinic.com/images/logo.png",
        },
        image: "https://www.dentcraftdentalclinic.com/images/clinic-exterior.jpg",
        description:
          "Dentcraft Multispeciality Dental Clinic in Noida Sector-104 offers 13+ dental specialties including implants, root canal, orthodontics, cosmetic dentistry, and dental tourism. Serving Noida, Greater Noida, Ghaziabad, and Delhi NCR.",
        telephone: ["+91-8448262006", "+91-8971504004"],
        email: "info@dentcraftdentalclinic.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "NL-01, Sector-104",
          addressLocality: "Noida",
          addressRegion: "Uttar Pradesh",
          postalCode: "201304",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 28.5402812,
          longitude: 77.3677367,
        },
        hasMap: "https://maps.app.goo.gl/RkrH4YAWFQANeg87A",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "10:00",
            closes: "20:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            description: "By appointment only",
          },
        ],
        areaServed: [
          "Noida", "Greater Noida", "Ghaziabad", "Indirapuram",
          "Vaishali", "Delhi", "Faridabad", "Gurugram",
          "Crossings Republik", "Raj Nagar Extension",
        ],
        medicalSpecialty: [
          "Implantology", "Cosmetic Dentistry", "Orthodontics",
          "Endodontics", "Periodontics", "Pedodontics",
          "Prosthodontics", "Oral Surgery",
        ],
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, Credit Card, Debit Card, UPI, EMI",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "500",
          bestRating: "5",
          worstRating: "1",
        },
        sameAs: [
          "https://www.facebook.com/dentcraftdentalclinic",
          "https://www.instagram.com/dentcraftdentalclinic",
          "https://www.youtube.com/@dentcraftdentalclinic",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.dentcraftdentalclinic.com/#website",
        url: "https://www.dentcraftdentalclinic.com",
        name: "Dentcraft Multispeciality Dental Clinic",
        publisher: { "@id": "https://www.dentcraftdentalclinic.com/#dentist" },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: "https://www.dentcraftdentalclinic.com/search?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
