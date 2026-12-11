import { Helmet } from 'react-helmet-async';
import {
  absoluteUrl,
  getRouteMetadata,
  getStructuredData,
} from '../../utils/routeMetadata';

interface RouteHeadProps {
  route: string;
}

export function RouteHead({ route }: RouteHeadProps) {
  const metadata = getRouteMetadata(route);
  const canonical = metadata.path ? absoluteUrl(metadata.path) : null;

  return (
    <Helmet>
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta
        name="robots"
        content={metadata.indexable ? 'index, follow' : 'noindex, nofollow'}
      />
      {canonical && <link rel="canonical" href={canonical} />}

      <meta property="og:title" content={metadata.title} />
      <meta property="og:description" content={metadata.description} />
      <meta property="og:type" content={metadata.ogType || 'website'} />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:image" content={metadata.shareImage} />
      <meta property="og:site_name" content="NetGains Technologies" />
      {metadata.publishedAt && <meta property="article:published_time" content={metadata.publishedAt} />}
      {metadata.tags?.map((tag) => (
        <meta property="article:tag" content={tag} key={tag} />
      ))}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metadata.title} />
      <meta name="twitter:description" content={metadata.description} />
      <meta name="twitter:image" content={metadata.shareImage} />
      {getStructuredData(metadata).map((item, index) => (
        <script type="application/ld+json" key={`route-schema-${index}`}>
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
}
