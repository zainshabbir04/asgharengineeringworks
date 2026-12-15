import { assetPath } from '../utils/assetPath.js';

export const company = {
  name: 'Asghar Engineering Works',
  foundedYear: 2009,
  proprietor: 'Asghar Ali',
  managingDirector: 'Muhammad Arshad Younis',
  email: 'marshadyounas@gmail.com',
  phones: ['0321-4233103', '0322-4880799'],
  whatsapp: '0321-4233103',
  whatsappUrl: 'https://wa.me/923214233103',
  address: 'Lahore Punjab, Pakistan',
  leadership: [
    {
      name: 'Asghar Ali',
      role: 'Founder & Owner',
      image: assetPath('/images/team/asghar-ali.jpeg'),
      bio: 'Founded Asghar Engineering Works in 2009 with a commitment to precision machining, dependable workmanship, and long-term industrial relationships.',
    },
    {
      name: 'Muhammad Arshad Younis',
      role: 'CEO',
      image: assetPath('/images/team/muhammad-arshad-younis.jpeg'),
      bio: 'Leads operations, client coordination, and production standards to ensure accurate fitment, consistent quality, and responsive delivery across every order.',
    },
  ],
};

export const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Quality', path: '/quality' },
  { label: 'Products', path: '/products' },
  { label: 'Clients', path: '/clients' },
  { label: 'Contact', path: '/contact' },
];
