import { assetPath } from '../utils/assetPath.js';

export const company = {
  name: 'Asghar Engineering Works',
  url: 'https://asgharengineeringworks.com',
  foundedYear: 2009,
  proprietor: 'Asghar Ali',
  proprietorImage: assetPath('/images/team/asghar-ali.jpeg'),
  managingDirector: 'Muhammad Arshad Younis',
  managingDirectorImage: assetPath('/images/team/muhammad-arshad-younis.jpeg'),
  email: 'marshadyounas@gmail.com',
  phones: ['0321-4233103', '0322-4880799'],
  whatsapp: '0321-4233103',
  whatsappUrl: 'https://wa.me/923214233103',
  address: 'Lahore Punjab, Pakistan',
};

export const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Quality', path: '/quality' },
  { label: 'Products', path: '/products' },
  { label: 'Clients', path: '/clients' },
  { label: 'Contact', path: '/contact' },
];
