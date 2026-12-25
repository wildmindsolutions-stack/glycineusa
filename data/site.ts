import type { Site } from '@/lib/types';

// Settings for glycineusa.com. This file only chooses headings, layout and which products to show.
// Every fact on the site (specifications, descriptions, features, company details) comes from
// lib/catalog.ts and lib/company.ts, which are copied from adityachemicals.in. Don't add claims here.
const site: Site = {
  key: 'glycineusa',
  domain: 'glycineusa.com',
  wordmark: ['Glycine', 'USA'],
  name: 'Glycine USA',
  tagline: 'Glycine & amino acids · Aditya Chemicals',
  keywords: ['glycine', 'glycine bulk', 'glycine supplier USA', 'glycine manufacturer', 'CAS 56-40-6', 'l-lysine monohydrochloride', 'dl-methionine', 'l-arginine l-aspartate'],
  market: 'us',
  nav: [
    { label: 'Glycine', href: '/products/glycine/' },
    { label: 'Specification', href: '/#specification' },
    { label: 'Amino acids', href: '/products/' },
    { label: 'Quality', href: '/quality/' },
    { label: 'About', href: '/about/' },
  ],
  products: ['glycine', 'l-lysine-hcl', 'dl-methionine', 'l-arginine-l-aspartate', 'magnesium-bisglycinate'],
  owns: ['glycine', 'l-lysine-hcl', 'dl-methionine', 'l-arginine-l-aspartate'],
  productsTitle: 'Glycine and amino acids',
  home: {
    metaTitle: 'Glycine Manufacturer & Bulk Supplier USA | CAS 56-40-6',
    heroTitle: 'Glycine manufacturer and bulk supplier',
    heroHighlight: 'Glycine',
    focus: 'product',
    photos: { intro: '/img/scenes/lab-research.jpg', features: '/img/scenes/food-1.jpg' },
  },
};

export default site;
