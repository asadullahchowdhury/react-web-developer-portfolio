/**
 * Work section projects (spec §15, §3.5). The number of entries drives the
 * Work pin length and the counter (§11.2). Never invent project facts:
 * unknowns stay [PLACEHOLDER].
 */

export interface Project {
  id: string;
  title: string;
  /** Category line after the number, e.g. "SaaS · Facilities management". */
  category: string;
  description: string;
  /** Mono path label in the image top bar, e.g. "cafm / dashboard". */
  pathLabel: string;
  image: string | null;
  imageAlt: string;
  tags: readonly string[];
  /** Public link, or null when there is none. */
  link: { href: string; label: string } | null;
}

export const PLACEHOLDER = '[PLACEHOLDER]';

export const PROJECTS: readonly Project[] = [
  {
    id: 'cafm',
    title: 'CAFM Platform',
    category: 'SaaS · Facilities management',
    description:
      'Computer-aided facilities management: assets, work orders and maintenance in one system.',
    pathLabel: 'cafm / dashboard',
    image: '/assets/images/cafm-platform.webp',
    imageAlt: 'CAFM Platform dashboard',
    tags: ['Laravel', 'Vue.js', 'Angular', 'Full-stack'],
    // [PLACEHOLDER] case study or none — no public client URL (spec §15)
    link: null,
  },
  {
    id: 'barberly',
    title: 'Barberly',
    category: 'SaaS · Booking & management',
    description: 'Cloud software that helps barbershops and salons run bookings, staff and payments.',
    pathLabel: 'barberly / bookings',
    image: '/assets/images/barberly.webp',
    imageAlt: 'Barberly booking dashboard',
    tags: ['Vue.js', 'Node.js', 'Laravel', 'Stripe'],
    // Live site (barberly.thethemeai.com) returned 404 on 2026-11-11; link removed until it is back
    link: null,
  },
  {
    id: 'hotel-blue-castle',
    title: 'Hotel Blue Castle',
    category: 'Hotel PMS · Website & operations',
    description:
      'Property management system for a single hotel: reservations, front desk, billing, housekeeping and the public booking site, in one app.',
    pathLabel: 'blue-castle / home',
    image: '/assets/images/hotel-blue-castle.webp',
    imageAlt: 'Hotel Blue Castle website home page',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Full-stack'],
    // Public website running on sample data (no admin panel, nothing is sent); the repo is private
    link: { href: 'https://hotel-blue-castle.vercel.app/', label: 'Open Hotel Blue Castle demo' },
  },
  {
    id: 'innup',
    title: 'INnUP',
    category: 'E-commerce · Freelance',
    // Owner's wording (2026-11-11)
    description:
      'Server-rendered storefront for a German print shop: 200+ components, 169+ pages, live price calculation and multi-language support. Freelance.',
    pathLabel: 'innup.de / home',
    image: '/assets/images/innup.webp',
    imageAlt: 'INnUP online print shop home page',
    tags: ['Nuxt 3', 'Vue 3', 'SSR', 'SEO'],
    link: { href: 'https://www.innup.de/', label: 'Open INnUP' },
  },
  {
    id: 'poyshik',
    title: 'Poyshik',
    category: 'Mobile app · Android',
    // From the public repo (asadullahchowdhury/poyshik) and its landing page
    description:
      'Offline-first expense tracker: log a payment in seconds, keep cash, bank and mobile-wallet balances apart, and see where the money goes. No sign-up.',
    pathLabel: 'poyshik / landing',
    image: '/assets/images/poyshik.webp',
    imageAlt: 'Poyshik landing page with the app on two phones',
    tags: ['Flutter', 'Dart', 'Riverpod', 'SQLite'],
    link: { href: 'https://poyshik.vercel.app/', label: 'Open Poyshik' },
  },
  {
    id: 'piko',
    title: 'Piko',
    category: 'Web app · Browser tools',
    // From the live site (14 tools at /tools) and the private repo
    description:
      'Privacy-first toolbox of 14 everyday tools (image, text, colour and developer converters and generators) plus written guides. Everything runs in the browser; nothing is uploaded.',
    pathLabel: 'piko / home',
    image: '/assets/images/piko.webp',
    imageAlt: 'Piko home page with the tool search and an image resizer preview',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
    // Live site; the repository is private, so it isn't linked
    link: { href: 'https://piko-self.vercel.app/', label: 'Open Piko' },
  },
  {
    id: 'auren',
    title: 'AUREN',
    category: 'E-commerce · Multi-vendor SaaS',
    // From the private repo. Not deployed: payments, couriers and text messages are test versions
    description:
      'Store builder and marketplace for sellers in Bangladesh: three shop designs, cash-on-delivery orders, stock, refunds and seller plans, in English and Bangla. Working demo, not live yet.',
    pathLabel: 'auren / marketplace',
    image: '/assets/images/auren.webp',
    imageAlt: 'AUREN marketplace front page with four shop doors',
    tags: ['Laravel', 'Next.js', 'TypeScript', 'MySQL'],
    // Private repository and no public deployment yet
    link: null,
  },
];

/**
 * Projects with real data (title, description and image), in order. Only these
 * are rendered; the counter and the Work pin length follow this list, so
 * filling in project 03 above is all it takes to publish it.
 */
export const PUBLISHED_PROJECTS: readonly Project[] = PROJECTS.filter(
  (p) =>
    p.image !== null &&
    [p.title, p.description, p.category, p.pathLabel].every((v) => v.trim() !== '' && !v.includes(PLACEHOLDER)),
);
