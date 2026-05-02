interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
  costRange: string;
  provider?: string;
}

export default function ServiceSchema({
  name, description, url, costRange, provider = "Dentcraft Multispeciality Dental Clinic",
}: ServiceSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name,
    description,
    url,
    procedureType: "https://schema.org/TherapeuticProcedure",
    status: "https://schema.org/EventScheduled",
    performer: {
      "@type": "Dentist",
      name: provider,
      address: {
        "@type": "PostalAddress",
        streetAddress: "NL-01, Sector-104",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201304",
        addressCountry: "IN",
      },
      telephone: "+91-8448262006",
    },
    offers: {
      "@type": "Offer",
      price: costRange,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Dentist",
        name: provider,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
