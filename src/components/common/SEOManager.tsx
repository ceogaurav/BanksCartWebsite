import React from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getSEOMetadata, formatSlug } from '../../data/seoRegistry';

export default function SEOManager() {
  const { pathname } = useLocation();

  // Resolve tailored metadata from centralized registry
  const meta = getSEOMetadata(pathname);
  let canonicalPath = pathname === '/' ? '' : pathname.replace(/\/$/, '');
  if (canonicalPath === '/blogs' || canonicalPath === '/blogs-overview-page') {
    canonicalPath = '/blog';
  }
  if (canonicalPath === '/about') {
    canonicalPath = '/about-us';
  }
  if (canonicalPath === '/contact-us') {
    canonicalPath = '/contact';
  }
  if (canonicalPath.startsWith('/blogs/')) {
    canonicalPath = canonicalPath.replace('/blogs/', '/blog/');
  }
  if (canonicalPath === '/loans/home') {
    canonicalPath = '/loans/home-loan';
  }
  if (canonicalPath === '/loans/personal') {
    canonicalPath = '/loans/personal-loan';
  }

  // Exact canonical URL format: root gets trailing slash, all subpages non-trailing slash
  const currentUrl = pathname === '/' ? 'https://www.bankscart.com/' : `https://www.bankscart.com${canonicalPath}`;

  // Generate dynamic JSON-LD Schema Graphs
  const jsonLdGraph = React.useMemo(() => {
    const schemas: any[] = [];

    // 1. Site-Wide Organization & Brand Schema (Official Verified Coordinates)
    const siteWideOrganizationSchema = {
      "@context": "https://schema.org",
      "@type": "FinancialService",
      "@id": "https://www.bankscart.com/#organization",
      "name": "BanksCart",
      "legalName": "BanksCart Financial Technologies Private Limited",
      "url": "https://www.bankscart.com/",
      "logo": "https://www.bankscart.com/assets/images/bankscart-logo.png",
      "description": "BanksCart is an independent digital loan comparison and financial marketplace in India helping consumers compare and apply for personal loans, home loans, business loans, credit cards, and credit score improvement services.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Level 4, Statesman House, Barakhamba Rd, Connaught Place",
        "addressLocality": "New Delhi",
        "addressRegion": "Delhi",
        "postalCode": "110001",
        "addressCountry": "IN"
      },
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+91-11-41008900",
          "contactType": "Customer Support",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        },
        {
          "@type": "ContactPoint",
          "telephone": "1800-200-8900",
          "contactType": "Toll Free Helpline",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        }
      ],
      "sameAs": [
        "https://www.facebook.com/bankscart",
        "https://twitter.com/bankscart",
        "https://www.linkedin.com/company/bankscart"
      ]
    };

    // On Homepage, index.html already has static Organization & WebSite schemas.
    // If not homepage, inject the organization schema reference so child nodes can resolve parent organization.
    if (pathname !== '/') {
      schemas.push(siteWideOrganizationSchema);
    }

    // 2. Subpage BreadcrumbList Schema (if not homepage)
    if (pathname !== '/') {
      const segments = canonicalPath.split('/').filter(Boolean);
      if (segments.length > 0) {
        const itemListElement = [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.bankscart.com/"
          }
        ];

        let runningPath = '';
        segments.forEach((seg, idx) => {
          runningPath += `/${seg}`;
          itemListElement.push({
            "@type": "ListItem",
            "position": idx + 2,
            "name": formatSlug(seg),
            "item": `https://www.bankscart.com${runningPath}`
          });
        });

        schemas.push({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": itemListElement
        });
      }
    }

    // 3. Financial Calculators (WebApplication Schema)
    if (pathname.includes('calculator') || canonicalPath.endsWith('-calculator')) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": meta.title,
        "description": meta.description,
        "url": currentUrl,
        "applicationCategory": "FinanceApplication",
        "operatingSystem": "All",
        "browserRequirements": "Requires JavaScript. Requires HTML5.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "INR"
        },
        "creator": {
          "@type": "Organization",
          "name": "BanksCart",
          "url": "https://www.bankscart.com"
        }
      });
      return schemas;
    }

    // 4. Citizen Documents / Guides (TechArticle Schema)
    if (pathname.startsWith('/aadhar-card') || pathname.startsWith('/pan-card') || pathname.startsWith('/passport')) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": meta.title,
        "description": meta.description,
        "url": currentUrl,
        "inLanguage": "en-IN",
        "publisher": {
          "@type": "Organization",
          "name": "BanksCart",
          "url": "https://www.bankscart.com"
        }
      });
      return schemas;
    }

    // 5. Blog & Editorial Schemas (Validated BlogPosting Schema)
    if (pathname.startsWith('/blogs/') || pathname.startsWith('/blog/')) {
      const isSSY = canonicalPath.toLowerCase().includes('sukanya');
      const headline = isSSY
        ? "Sukanya Samriddhi Yojana (SSY) 2026: Interest Rate, Rules, Eligibility & Tax Benefits"
        : meta.title.replace(/\s*\|\s*BanksCart.*$/i, '');
      const description = isSSY
        ? "Complete guide on Sukanya Samriddhi Yojana (SSY) account opening, latest 8.2% interest rates, tenure calculation, and Section 80C tax exemption rules."
        : meta.description;
      const image = isSSY
        ? "https://www.bankscart.com/assets/images/ssy-guide-banner.jpg"
        : "https://www.bankscart.com/assets/images/bankscart-logo.png";
      const authorName = isSSY ? "Priya Sharma" : "Raghav Singhal";
      const authorRole = isSSY ? "Senior Financial Analyst" : "Lead Financial Analyst";
      const authorUrl = isSSY ? "https://www.bankscart.com/author/priya-sharma" : "https://www.bankscart.com/author/raghav-singhal";

      schemas.push({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": isSSY ? "https://www.bankscart.com/blog/sukanya-samriddhi-yojana-guide" : currentUrl
        },
        "headline": headline,
        "description": description,
        "image": image,
        "author": {
          "@type": "Person",
          "name": authorName,
          "jobTitle": authorRole,
          "url": authorUrl
        },
        "publisher": {
          "@type": "Organization",
          "name": "BanksCart",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.bankscart.com/assets/images/bankscart-logo.png"
          }
        },
        "datePublished": "2026-01-15T09:00:00+05:30",
        "dateModified": "2026-11-06T10:00:00+05:30"
      });

      return schemas;
    }

    // 6. Financial Products & Loan Hubs (Non-Lender Broker / Aggregator Role)
    if (
      pathname.startsWith('/loans') ||
      pathname.startsWith('/cards') ||
      pathname.startsWith('/investment') ||
      pathname.startsWith('/insurance') ||
      pathname.startsWith('/credit-score')
    ) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FinancialProduct",
        "name": meta.title,
        "description": meta.description,
        "url": currentUrl,
        "brand": {
          "@type": "Brand",
          "name": "BanksCart"
        },
        "broker": {
          "@type": "FinancialService",
          "name": "BanksCart Financial Technologies Private Limited",
          "url": "https://www.bankscart.com/"
        }
      });
      return schemas;
    }

    // 7. About Page
    if (canonicalPath === '/about' || canonicalPath === '/about-us') {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": meta.title,
        "description": meta.description,
        "url": currentUrl
      });
      return schemas;
    }

    // 8. Contact Page
    if (canonicalPath === '/contact') {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": meta.title,
        "description": meta.description,
        "url": currentUrl
      });
      return schemas;
    }

    // 9. Editorial Policy Page
    if (canonicalPath === '/editorial-policy') {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": meta.title,
        "description": meta.description,
        "url": currentUrl,
        "publisher": {
          "@type": "Organization",
          "name": "BanksCart",
          "url": "https://www.bankscart.com",
          "logo": "https://www.bankscart.com/favicon-32x32.png"
        }
      });
      return schemas;
    }

    // 10. Author Bio ProfilePage
    if (canonicalPath.startsWith('/author/')) {
      const slug = canonicalPath.replace('/author/', '');
      const name = formatSlug(slug);
      schemas.push({
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "mainEntity": {
          "@type": "Person",
          "name": name,
          "worksFor": {
            "@type": "Organization",
            "name": "BanksCart",
            "url": "https://www.bankscart.com"
          },
          "description": meta.description
        }
      });
      return schemas;
    }

    return schemas.length > 0 ? schemas : null;
  }, [pathname, meta, currentUrl, canonicalPath]);

  return (
    <Helmet>
      {/* Standard SEO */}
      <title>{meta.title}</title>
      <meta data-rh="true" name="description" content={meta.description} />
      {meta.keywords && <meta data-rh="true" name="keywords" content={meta.keywords} />}

      {/* OpenGraph (Facebook/LinkedIn) */}
      <meta data-rh="true" property="og:title" content={meta.title} />
      <meta data-rh="true" property="og:description" content={meta.description} />
      <meta data-rh="true" property="og:url" content={currentUrl} />
      <meta data-rh="true" property="og:type" content="website" />
      <meta data-rh="true" property="og:image" content="https://www.bankscart.com/favicon-32x32.png" />

      {/* Twitter Cards */}
      <meta data-rh="true" name="twitter:card" content="summary" />
      <meta data-rh="true" name="twitter:title" content={meta.title} />
      <meta data-rh="true" name="twitter:description" content={meta.description} />
      <meta data-rh="true" name="twitter:image" content="https://www.bankscart.com/favicon-32x32.png" />

      {/* Canonical Link */}
      <link data-rh="true" rel="canonical" href={currentUrl} />

      {/* Dynamic JSON-LD Structured Data Schemas */}
      {jsonLdGraph && jsonLdGraph.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
