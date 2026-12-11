import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogType?: string;
  ogImage?: string;
  robots?: string;
  jsonLd?: object;
}

export function SEOHead({
  keywords = "enterprise cloud, microsoft 365, google workspace, email security, data protection, cloud migration, business email, SaaS",
  jsonLd,
}: SEOHeadProps) {
  return (
    <Helmet>
      <meta name="keywords" content={keywords} />
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
// import { Helmet } from 'react-helmet-async';
// interface SEOHeadProps {
//   title?: string;
//   description?: string;
//   keywords?: string;
//   canonicalUrl?: string;
//   ogType?: string;
//   ogImage?: string;
//   robots?: string;
//   jsonLd?: object;
// }

// export function SEOHead({
//   title = "NetGains - Enterprise Cloud Solutions",
//   description = "Leading provider of enterprise cloud solutions including Microsoft 365, Google Workspace, email security, and data protection for businesses in India.",
//   keywords = "enterprise cloud, microsoft 365, google workspace, email security, data protection, cloud migration, business email, SaaS",
//   canonicalUrl,
//   ogType = "website",
//   ogImage = "/og-image.png",
//   robots = "index, follow",
//   jsonLd,
// }: SEOHeadProps) {
//   return (
//     <Helmet>
//       <title>{title}</title>

//       <meta name="description" content={description} />
//       <meta name="keywords" content={keywords} />
//       <meta name="robots" content={robots} />

//       <meta property="og:title" content={title} />
//       <meta property="og:description" content={description} />
//       <meta property="og:type" content={ogType} />
//       <meta property="og:image" content={ogImage} />

//       <meta name="twitter:card" content="summary_large_image" />
//       <meta name="twitter:title" content={title} />
//       <meta name="twitter:description" content={description} />
//       <meta name="twitter:image" content={ogImage} />

//       {canonicalUrl && (
//         <link rel="canonical" href={canonicalUrl} />
//       )}

//       {jsonLd && (
//         <script type="application/ld+json">
//           {JSON.stringify(jsonLd)}
//         </script>
//       )}
//     </Helmet>
//   );
// }
