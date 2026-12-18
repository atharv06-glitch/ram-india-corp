export const headerNav = [
  { label: 'About', href: '/about', scrollTo: 'who-we-are', hasDropdown: true },
  { label: 'Projects', href: '/projects', scrollTo: 'projects', hasDropdown: true },
  { label: 'Philosophy', href: '/#philosophy', scrollTo: 'philosophy' },
  { label: 'Legacy', href: '/#journey', scrollTo: 'journey' },
  { label: 'NRI Corner', href: '/nri-corner', scrollTo: 'contact' },
  { label: 'Careers', href: '/careers', scrollTo: 'contact' },
  { label: 'Contact', href: '/contact', scrollTo: 'contact' },
];

export const footerColumns = [
  {
    heading: 'ABOUT',
    links: [
      { label: 'Overview', href: '/about', scrollTo: 'who-we-are' },
      { label: 'The Legacy', href: '/about#legacy', scrollTo: 'journey' },
      { label: 'Leadership', href: '/about#leadership', scrollTo: 'leadership' },
      { label: 'Philosophy', href: '/#philosophy', scrollTo: 'philosophy' },
      { label: 'CSR', href: '/about#csr', scrollTo: 'philosophy' },
    ],
  },
  {
    heading: 'PROJECTS',
    links: [
      { label: 'Palm Drive', href: '/projects/palm-drive', scrollTo: 'projects' },
      { label: 'Swastika Residential', href: '/projects/swastika', scrollTo: 'projects' },
      { label: 'Swastika Commercial', href: '/projects/swastika-commercial', scrollTo: 'projects' },
      { label: 'Green Hive Plus', href: '/projects/green-hive-plus', scrollTo: 'projects' },
      { label: 'Completed Projects', href: '/projects#completed', scrollTo: 'completed-projects' },
    ],
  },
  {
    heading: 'EXPLORE',
    links: [
      { label: 'NRI Corner', href: '/nri-corner', scrollTo: 'contact' },
      { label: 'Careers', href: '/careers', scrollTo: 'contact' },
      { label: 'Blog', href: '/blog', scrollTo: 'who-we-are' },
      { label: 'Register With Us', href: '/contact', scrollTo: 'contact' },
      { label: 'Contact Us', href: '/contact', scrollTo: 'contact' },
    ],
  },
];

export const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy', scrollTo: 'contact' },
  { label: 'Terms of Use', href: '/terms-of-use', scrollTo: 'contact' },
  { label: 'Disclaimer', href: '/disclaimer', scrollTo: 'footer-disclaimer' },
  { label: 'Sitemap', href: '/sitemap.xml', isExternal: true },
];
