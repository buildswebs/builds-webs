interface FaqItem {
  question: string;
  answer: string;
}

interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  faqs?: FaqItem[];
}

export default function ServiceSchema({
  name,
  description,
  url,
  serviceType,
  faqs,
}: ServiceSchemaProps) {
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      name,
      serviceType,
      description,
      url,
      provider: {
        "@type": "Organization",
        "@id": "https://www.buildswebs.com/#organization",
        name: "BuildsWebs",
        url: "https://www.buildswebs.com/",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    },
  ];

  if (faqs && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }),
      }}
    />
  );
}
