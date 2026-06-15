// Site-wide constants. Edit these to make the blog your own.
export const SITE_TITLE = 'Heath’s Blog';
export const SITE_DESCRIPTION =
  'Thoughts, notes and writing — built with Astro.';
export const AUTHOR = 'Heath Lai';

// Navigation links shown in the header.
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
] as const;
