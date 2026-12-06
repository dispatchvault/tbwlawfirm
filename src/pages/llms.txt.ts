// /llms.txt: a plain-text map of the site for AI assistants and answer
// engines (https://llmstxt.org). Built at deploy time. The firm details,
// practice areas and team below are maintained by hand, so update them when
// a page or attorney is added; the article list is read from the blog data
// and stays current on its own. Articles are listed by title only: several
// stored meta descriptions belong to other posts.
import type { APIRoute } from 'astro';
import { getPosts } from '../lib/blog';

const SITE = 'https://www.tbwlawfirm.com';

const PRACTICE_AREAS: [slug: string, name: string, about: string][] = [
  ['personal-injury', 'Personal injury', 'Representation for people injured through the negligence of others.'],
  ['car-accident', 'Car accidents', 'Claims after a car crash: injuries, insurance and compensation.'],
  ['truck-accident', 'Truck accidents', 'Claims involving commercial trucks, where several parties can be liable.'],
  ['motorcycle-accident', 'Motorcycle accidents', 'Claims for riders injured in motorcycle crashes.'],
  ['rideshare-accident', 'Rideshare accidents', 'Claims involving Uber and Lyft vehicles, for passengers, drivers and others.'],
  ['slip-and-fall', 'Slip and fall', 'Premises liability claims for falls on unsafe property.'],
  ['brain-injury', 'Brain injuries', 'Claims for traumatic brain injuries caused by negligence.'],
  ['spine-injury', 'Spine injuries', 'Claims for spinal cord and back injuries, built with medical experts.'],
  ['amputation', 'Amputation injuries', 'Claims for people who have lost a limb in an accident.'],
  ['wrongful-death', 'Wrongful death', 'Claims for families who have lost someone to negligence or wrongdoing.'],
];

const TEAM: [slug: string, name: string, role: string][] = [
  ['ted-b-wacker', 'Ted B. Wacker', 'Founding Partner'],
  ['bobby-waltman', 'Bobby Waltman', 'Partner'],
  ['vincent-d-howard', 'Vincent D. Howard', 'Partner'],
  ['douglas-s-wacker', 'Douglas S. Wacker', 'Managing Partner, Washington office'],
  ['roxy-s-shekarriz', 'Roxy S. Shekarriz', 'Attorney'],
];

const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim();

export const GET: APIRoute = async () => {
  const posts = (await getPosts())
    .filter((p) => p.date)
    .sort((a, b) => (a.date! < b.date! ? 1 : -1))
    .slice(0, 20);

  const lines = [
    '# TBW Law Firm',
    '',
    '> TBW Law is a personal injury law firm in Newport Beach, Orange County, California. It represents people who have been injured, and families who have lost someone, through the negligence of others.',
    '',
    '- Office: 1000 Newport Center Dr., Newport Beach, CA 92660',
    '- Phone: +1 949 706 7100',
    `- Contact and free consultation: ${SITE}/contact-us`,
    '',
    'The pages on this site are general information, not legal advice. Past results do not guarantee a similar outcome.',
    '',
    '## Practice areas',
    '',
    ...PRACTICE_AREAS.map(([slug, name, about]) => `- [${name}](${SITE}/${slug}): ${about}`),
    '',
    '## Attorneys',
    '',
    ...TEAM.map(([slug, name, role]) => `- [${name}](${SITE}/team/${slug}): ${role}`),
    `- [The whole team](${SITE}/tbw-team)`,
    '',
    '## About the firm',
    '',
    `- [About TBW Law](${SITE}/about-tbw-lawfirm): The firm, its history and how it works with clients.`,
    `- [Verdicts and settlements](${SITE}/verdicts-and-settlements): Results the firm has obtained for clients.`,
    `- [Success stories](${SITE}/success-stories): Client stories.`,
    `- [FAQs](${SITE}/faqs): Common questions about personal injury claims and working with the firm.`,
    `- [Case referrals](${SITE}/case-referrals): The referral program for other attorneys.`,
    `- [Contact](${SITE}/contact-us): Request a consultation.`,
    '',
    '## Articles',
    '',
    ...posts.map((p) => `- [${oneLine(p.title)}](${SITE}/blog/${p.slug})`),
    `- [All articles](${SITE}/blog)`,
    '',
    '## Optional',
    '',
    `- [Sitemap](${SITE}/sitemap-index.xml)`,
    `- [Privacy policy](${SITE}/privacy-policy)`,
    `- [Terms and conditions](${SITE}/terms-and-conditions)`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
