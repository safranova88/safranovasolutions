import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface PageSEOConfig {
  title: string;
  description: string;
}

const BASE_URL = 'https://www.safranovasolutions.com';

const ROUTE_SEO: Record<string, PageSEOConfig> = {
  '/': {
    title: 'Safranova Solutions | safranovasolutions | Engineering, BIM & CAD Solutions',
    description:
      'Safranova Solutions (safranovasolutions.com) — Professional MEP engineering, BIM and CAD solutions, SOLIDWORKS design, specialized technical training, and IT services in Tirunelveli, Tamil Nadu.',
  },
  '/about': {
    title: 'About Us | Safranova Solutions (safranovasolutions)',
    description:
      'Learn about Safranova Solutions — our leadership, vision, mission, and 14+ years of expertise in BIM, MEP engineering, CAD design, technical training, and IT solutions.',
  },
  '/services': {
    title: 'Engineering, BIM, MEP & IT Services | Safranova Solutions',
    description:
      'Explore Safranova Solutions services: LOD 200-500 BIM modeling, MEP engineering (HVAC, Electrical, Plumbing, Fire Fighting), SOLIDWORKS CAD, and custom IT solutions.',
  },
  '/courses': {
    title: 'Technical Courses & Training Academy | Safranova Solutions',
    description:
      'Industry-oriented MEP, Revit BIM, HVAC, Electrical, Plumbing, SOLIDWORKS, and Web/Mobile IT courses at Safranova Solutions Academy in Tirunelveli.',
  },
  '/projects-products': {
    title: 'Projects & Engineering Deliverables | Safranova Solutions',
    description:
      'View Safranova Solutions featured BIM, MEP, and infrastructure engineering projects and standardized technical deliverables.',
  },
  '/contact': {
    title: 'Contact Us | Safranova Solutions (safranovasolutions)',
    description:
      'Contact Safranova Solutions in Melapalayam, Tirunelveli. Email admin@safranovasolutions.com or call +91 63858 14018 for BIM, MEP, CAD, IT services, and course enquiries.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Safranova Solutions',
    description:
      'Privacy Policy for Safranova Solutions detailing how we handle client engineering data, project files, and student enrollment information.',
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | Safranova Solutions',
    description:
      'Terms and Conditions governing engineering consultancy, BIM/CAD deliverables, IT services, and academy courses at Safranova Solutions.',
  },
};

function updateMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector(selector) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Updates document title, meta description, robots directive, Open Graph,
 * Twitter Card metadata, and canonical link per route.
 */
export const RouteSEO: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
    const normalizedPath = trimmed === '/contact-us' ? '/contact' : trimmed;
    const isKnownRoute = Boolean(ROUTE_SEO[normalizedPath]);
    const config = ROUTE_SEO[normalizedPath] || ROUTE_SEO['/'];
    const canonicalUrl = `${BASE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = config.title;

    updateMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      isKnownRoute
        ? 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
        : 'noindex, follow'
    );
    updateMetaTag(
      'meta[name="googlebot"]',
      'name',
      'googlebot',
      isKnownRoute ? 'index, follow' : 'noindex, follow'
    );

    updateMetaTag('meta[name="description"]', 'name', 'description', config.description);
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', config.title);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', config.description);
    updateMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    updateMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', config.title);
    updateMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', config.description);
    updateMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', isKnownRoute ? canonicalUrl : `${BASE_URL}/`);
  }, [pathname]);

  return null;
};
