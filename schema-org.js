/**
 * Schema.org Structured Data - Gioielli Artigianali
 * SEO enhancement for Google Rich Results
 */

// Organization Schema
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  "name": "Gioielli Artigianali",
  "description": "Gioielli artigianali Made in Italy in argento, oro e pietre naturali",
  "url": "https://www.gioielliartigianali.it",
  "logo": "https://www.gioielliartigianali.it/images/logo.png",
  "image": "https://www.gioielliartigianali.it/images/shop-cover.jpg",
  "telephone": "+39-123-456-7890",
  "email": "info@gioielliartigianali.it",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Via dell'Artigiano, 123",
    "addressLocality": "Milano",
    "postalCode": "20121",
    "addressRegion": "MI",
    "addressCountry": "IT"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "45.4642",
    "longitude": "9.1900"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:00",
      "closes": "13:00"
    }
  ],
  "sameAs": [
    "https://www.facebook.com/gioielliartigianali",
    "https://www.instagram.com/gioielliartigianali",
    "https://www.pinterest.com/gioielliartigianali"
  ],
  "priceRange": "€€",
  "paymentAccepted": "Carta di Credito, PayPal, Bonifico Bancario",
  "currenciesAccepted": "EUR"
};

// Product Schema (esempio - da adattare per ogni prodotto)
function createProductSchema(product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "image": product.image,
    "sku": product.sku,
    "brand": {
      "@type": "Brand",
      "name": "Gioielli Artigianali"
    },
    "offers": {
      "@type": "Offer",
      "url": product.url,
      "priceCurrency": "EUR",
      "price": product.price,
      "priceValidUntil": "2025-12-31",
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "seller": {
        "@type": "Organization",
        "name": "Gioielli Artigianali"
      }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": product.rating || "4.8",
      "reviewCount": product.reviews || "127"
    }
  };
}

// Breadcrumb Schema
function createBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

// FAQ Schema
function createFAQSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

// Inserisce schema nel DOM
function insertSchema(schema) {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.text = JSON.stringify(schema);
  document.head.appendChild(script);
}

// Inizializzazione automatica
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    insertSchema(organizationSchema);
  });
} else {
  insertSchema(organizationSchema);
}

// Esporta funzioni per uso manuale
window.SchemaOrg = {
  createProduct: createProductSchema,
  createBreadcrumb: createBreadcrumbSchema,
  createFAQ: createFAQSchema,
  insert: insertSchema
};
