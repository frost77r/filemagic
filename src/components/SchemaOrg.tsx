import Script from "next/script";

type FAQ = {
  q: string;
  a: string;
};

interface SchemaOrgProps {
  toolName?: string;
  toolDescription?: string;
  url?: string;
  faqs?: FAQ[];
  isApp?: boolean;
  breadcrumbs?: { name: string; url: string }[];
}

export default function SchemaOrg({
  toolName,
  toolDescription,
  url,
  faqs,
  isApp = false,
  breadcrumbs,
}: SchemaOrgProps) {
  const schemas = [];

  if (breadcrumbs && breadcrumbs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    });
  }

  if (isApp && toolName) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: toolName,
      description: toolDescription,
      url: url,
      applicationCategory: "BrowserApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires a modern web browser with JavaScript enabled.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    });
  }

  if (faqs && faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    });
  }

  if (schemas.length === 0) return null;

  return (
    <>
      {schemas.map((schema, index) => (
        <Script
          key={`schema-${index}`}
          id={`schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          strategy="afterInteractive"
        />
      ))}
    </>
  );
}
