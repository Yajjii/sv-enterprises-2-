import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  url?: string;
  image?: string;
  type?: string;
  schema?: Record<string, unknown>;
}

export const SEO: React.FC<SEOProps> = ({
  title = 'Sri Vidya Enterprises - Quality Educational Equipment',
  description = 'Your trusted partner for quality educational equipment in Telangana. Serving 100+ schools and 40+ colleges with complete lab kits, teaching aids, and sports equipment.',
  keywords = 'educational equipment, laboratory equipment, teaching aids, sports equipment, Telangana, schools, colleges, Sri Vidya Enterprises',
  url = 'https://srividyaenterprises.com',
  image = 'https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=1200',
  type = 'website',
  schema,
}) => {
  const defaultSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Sri Vidya Enterprises',
    image: image,
    description: description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kamareddy',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    telephone: '+918019428511',
    url: url,
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* JSON-LD Schema */}
      <script type="application/ld+json">
        {JSON.stringify(schema || defaultSchema)}
      </script>
    </Helmet>
  );
};
