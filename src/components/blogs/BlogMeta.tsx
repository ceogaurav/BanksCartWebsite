import React from "react";
import { Helmet } from "react-helmet-async";

export default function BlogMeta({ 
  title, 
  description, 
  url, 
  image, 
  datePublished = "2026-01-15T09:00:00+05:30", 
  dateModified = "2026-11-06T10:00:00+05:30",
  author = "Raghav Singhal", 
  authorRole = "Lead Financial Analyst",
  tags = [] 
}: any) {
  const canonicalUrl = url.toLowerCase().replace(/\/$/, "");
  const fullTitle = `${title} | BanksCart`;
  const bannerImage = image || "https://www.bankscart.com/assets/images/bankscart-logo.png";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl
    },
    "headline": title,
    "image": [bannerImage],
    "datePublished": datePublished,
    "dateModified": dateModified,
    "author": {
      "@type": "Person",
      "name": author,
      "jobTitle": authorRole,
      "url": "https://www.bankscart.com/author/raghav-singhal"
    },
    "publisher": {
      "@type": "Organization",
      "name": "BanksCart",
      "url": "https://www.bankscart.com/",
      "logo": { 
        "@type": "ImageObject", 
        "url": "https://www.bankscart.com/assets/images/bankscart-logo.png" 
      }
    },
    "description": description,
    "keywords": tags.join(", ")
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta data-rh="true" name="description" content={description} />
      
      {/* OpenGraph */}
      <meta data-rh="true" property="og:title" content={fullTitle} />
      <meta data-rh="true" property="og:description" content={description} />
      <meta data-rh="true" property="og:image" content={bannerImage} />
      <meta data-rh="true" property="og:url" content={canonicalUrl} />
      <meta data-rh="true" property="og:type" content="article" />
      
      {/* Twitter Cards */}
      <meta data-rh="true" name="twitter:card" content="summary_large_image" />
      <meta data-rh="true" name="twitter:site" content="@bankscart" />
      <meta data-rh="true" name="twitter:title" content={fullTitle} />
      <meta data-rh="true" name="twitter:description" content={description} />
      <meta data-rh="true" name="twitter:image" content={bannerImage} />
      
      {/* Canonical */}
      <link data-rh="true" rel="canonical" href={canonicalUrl} />
      
      {/* Article Schema */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </script>
    </Helmet>
  );
}
