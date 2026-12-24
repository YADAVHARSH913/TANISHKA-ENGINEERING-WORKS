import { useEffect } from 'react';

export default function SeoHead({ company }) {
  useEffect(() => {
    const title = `${company.name} ${company.subName} | Lathe, Milling, Slotter & Surface Grinding — Bhiwadi`;
    document.title = title;

    const setMeta = (name, content, prop = false) => {
      const attr = prop ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', company.heroDescription);
    setMeta('og:title', title, true);
    setMeta('og:description', company.heroDescription, true);
    setMeta('og:locale', 'en_IN', true);

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: `${company.name} ${company.subName}`,
      description: company.heroDescription,
      telephone: company.phoneLink,
      email: company.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: company.topAddress,
        addressLocality: 'Bhiwadi',
        addressRegion: 'Rajasthan',
        postalCode: '301018',
        addressCountry: 'IN',
      },
      openingHours: 'Mo-Sa 09:00-19:00',
      areaServed: 'Rajasthan',
      priceRange: '₹₹',
    };

    const scriptId = 'local-business-schema';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
  }, [company]);

  return null;
}