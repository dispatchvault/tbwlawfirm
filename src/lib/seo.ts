/**
 * One place for the facts and structured data the site tells search and
 * answer engines. Every page's JSON-LD is a single @graph built here: the
 * firm, the website, the page, its breadcrumb, and whatever the page is
 * about (a service, an attorney, an article).
 *
 * Only state what the site itself says. Opening hours and map coordinates
 * are left out until the firm confirms them.
 */
export const SITE = 'https://www.tbwlawfirm.com';
export const FIRM_NAME = 'TBW Law';
export const FIRM_ID = `${SITE}/#firm`;
export const WEBSITE_ID = `${SITE}/#website`;
export const OG_IMAGE = `${SITE}/images/og-tbw-law.png`;
export const AREA = 'Orange County, CA';
export const BLOG_ID = `${SITE}/blog#blog`;

export type Node = Record<string, unknown>;

export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE}${path === '/' ? '' : path}` || SITE);

/** "Truck Accident" -> "Truck Accident Lawyers in Orange County, CA | TBW Law" */
export const practiceTitle = (name: string) => `${name} Lawyers in ${AREA} | ${FIRM_NAME}`;
export function pageTitle(name: string): string {
  const clean = name.replace(/\s+/g, ' ').trim();
  const full = `${clean} | ${FIRM_NAME}`;
  // a long headline stands on its own rather than being cut off in results
  return full.length > 65 ? clean : full;
}

/** Cut a description at a word boundary so it fits a search snippet. */
export function clip(text: string, max = 158): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '')}.`;
}

export const PRACTICE_AREAS: { slug: string; name: string; service: string }[] = [
  { slug: 'personal-injury', name: 'Personal Injury', service: 'Personal injury representation' },
  { slug: 'car-accident', name: 'Car Accident', service: 'Car accident claims' },
  { slug: 'truck-accident', name: 'Truck Accident', service: 'Truck accident claims' },
  { slug: 'motorcycle-accident', name: 'Motorcycle Accident', service: 'Motorcycle accident claims' },
  { slug: 'rideshare-accident', name: 'Rideshare Accident', service: 'Rideshare accident claims' },
  { slug: 'slip-and-fall', name: 'Slip and Fall', service: 'Slip and fall claims' },
  { slug: 'brain-injury', name: 'Brain Injury', service: 'Brain injury claims' },
  { slug: 'spine-injury', name: 'Spine Injury', service: 'Spine injury claims' },
  { slug: 'amputation', name: 'Amputation Injury', service: 'Amputation injury claims' },
  { slug: 'wrongful-death', name: 'Wrongful Death', service: 'Wrongful death claims' },
];

export interface Attorney {
  slug: string;
  name: string;
  role: string;
  image: string;
  description: string;
  alumniOf: string[];
  sameAs?: string[];
}

export const ATTORNEYS: Attorney[] = [
  {
    slug: 'ted-b-wacker',
    name: 'Ted B. Wacker',
    role: 'Founding Partner',
    image: '/images/ted_wacker_headshot.jpg',
    description:
      'Ted B. Wacker is the founding partner of TBW Law, a personal injury trial lawyer in Newport Beach, California. Bar admissions, education and publications.',
    alumniOf: ['University of San Diego School of Law'],
    sameAs: ['https://www.linkedin.com/in/ted-wacker-0748bb5/'],
  },
  {
    slug: 'bobby-waltman',
    name: 'Bobby Waltman',
    role: 'Partner',
    image: '/images/TBW_149_nb_sm-1.png',
    description:
      'Bobby Waltman is a partner at TBW Law, a personal injury firm in Newport Beach, California. Bar admissions, education and professional background.',
    alumniOf: ['Chapman University Fowler School of Law', 'University of California, Santa Barbara'],
  },
  {
    slug: 'vincent-d-howard',
    name: 'Vincent D. Howard',
    role: 'Partner',
    image: '/images/vince_howard_01nb.jpg',
    description:
      'Vincent D. Howard is a partner and trial attorney at TBW Law in Newport Beach, California. Bar admissions, education and professional organizations.',
    alumniOf: ['Western State College of Law', 'University of Nevada, Reno'],
  },
  {
    slug: 'douglas-s-wacker',
    name: 'Douglas S. Wacker',
    role: 'Managing Partner, Washington Office',
    image: '/images/TBW_126_nb_sm-1.png',
    description:
      "Douglas S. Wacker is the managing partner of TBW Law's Washington office. Bar admissions, education and professional organizations.",
    alumniOf: ['University of San Diego School of Law', 'University of California, Los Angeles'],
  },
  {
    slug: 'roxy-s-shekarriz',
    name: 'Roxy S. Shekarriz',
    role: 'Attorney',
    image: '/images/roxy_port1.jpg',
    description:
      'Roxy S. Shekarriz is an attorney at TBW Law, a personal injury firm in Newport Beach, California. Bar admissions, education and professional background.',
    alumniOf: ['Thomas Jefferson School of Law', 'University of Oregon'],
  },
];

export const personId = (slug: string) => `${SITE}/team/${slug}#person`;
export const serviceId = (slug: string) => `${SITE}/${slug}#service`;

/** Enough of a person to stand on its own in a page that is not theirs. */
function personRef(a: Attorney): Node {
  return { '@type': 'Person', '@id': personId(a.slug), name: a.name, jobTitle: a.role, url: `${SITE}/team/${a.slug}` };
}

export const firmNode: Node = {
  '@type': 'LegalService',
  '@id': FIRM_ID,
  name: FIRM_NAME,
  alternateName: 'TBW Law Firm',
  description:
    'Personal injury law firm in Newport Beach, Orange County, California, representing people injured through the negligence of others.',
  url: SITE,
  telephone: '+1-949-706-7100',
  image: OG_IMAGE,
  logo: { '@type': 'ImageObject', url: `${SITE}/images/ico-ted-wacker-bg.png` },
  priceRange: 'Free consultation',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1000 Newport Center Dr.',
    addressLocality: 'Newport Beach',
    addressRegion: 'CA',
    postalCode: '92660',
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Orange County, California' },
    { '@type': 'State', name: 'California' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-949-706-7100',
    contactType: 'customer service',
    areaServed: 'US',
    availableLanguage: 'English',
    url: `${SITE}/contact-us`,
  },
  sameAs: ['https://www.facebook.com/tbwlawfirm', 'https://www.instagram.com/tbwlawfirm'],
  knowsAbout: PRACTICE_AREAS.map((p) => `${p.name} law`),
  founder: personRef(ATTORNEYS[0]),
  employee: ATTORNEYS.map(personRef),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Practice areas',
    itemListElement: PRACTICE_AREAS.map((p) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', '@id': serviceId(p.slug), name: p.service, url: `${SITE}/${p.slug}` },
    })),
  },
};

export const websiteNode: Node = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE,
  name: FIRM_NAME,
  description: 'Personal injury law firm in Orange County, California.',
  inLanguage: 'en-US',
  publisher: { '@id': FIRM_ID },
};

export type Crumb = [name: string, path: string];

export function breadcrumbNode(url: string, trail: Crumb[]): Node {
  const all: Crumb[] = [['Home', '/'], ...trail];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: all.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: abs(path),
    })),
  };
}

export function personNode(a: Attorney): Node {
  return {
    '@type': 'Person',
    '@id': personId(a.slug),
    name: a.name,
    jobTitle: a.role,
    description: a.description,
    url: `${SITE}/team/${a.slug}`,
    image: `${SITE}${a.image}`,
    worksFor: { '@id': FIRM_ID },
    knowsAbout: ['Personal injury law', 'Trial advocacy'],
    alumniOf: a.alumniOf.map((name) => ({ '@type': 'CollegeOrUniversity', name })),
    ...(a.sameAs ? { sameAs: a.sameAs } : {}),
  };
}

export function serviceNode(slug: string, description: string): Node {
  const p = PRACTICE_AREAS.find((x) => x.slug === slug)!;
  return {
    '@type': 'Service',
    '@id': serviceId(slug),
    name: p.service,
    serviceType: `${p.name} law`,
    description,
    url: `${SITE}/${slug}`,
    provider: { '@id': FIRM_ID },
    areaServed: { '@type': 'AdministrativeArea', name: 'Orange County, California' },
    audience: { '@type': 'Audience', audienceType: 'People injured through the negligence of others' },
  };
}

export interface ArticleInput {
  slug: string;
  title: string;
  description: string;
  date: string | null;
  image: string | null;
  categories: string[];
  words: number;
}

export function articleNode(a: ArticleInput): Node {
  const url = `${SITE}/blog/${a.slug}`;
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: a.title.slice(0, 110),
    description: a.description,
    url,
    mainEntityOfPage: { '@id': url },
    ...(a.date ? { datePublished: a.date, dateModified: a.date } : {}),
    image: a.image ? `${SITE}${a.image}` : OG_IMAGE,
    author: { '@id': FIRM_ID },
    publisher: { '@id': FIRM_ID },
    articleSection: a.categories,
    wordCount: a.words,
    inLanguage: 'en-US',
    isPartOf: { '@type': 'Blog', '@id': BLOG_ID, name: 'TBW Law Blog', url: `${SITE}/blog` },
  };
}

/** Plain text of an HTML fragment. */
export function textOf(html: string): string {
  return html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|‍/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}
