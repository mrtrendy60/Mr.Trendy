export function getOrgJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MR.TRENDY",
    url: "https://mrtrendy.example.com",
    logo: "/og.jpg",
    sameAs: [
      "https://instagram.com",
      "https://youtube.com",
    ],
  };
}

