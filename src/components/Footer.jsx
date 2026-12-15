import { ArrowRight, ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { company, navItems } from '../data/company.js';
import CompanyLogo from './CompanyLogo.jsx';
import WhatsAppLogo from './WhatsAppLogo.jsx';

const capabilityLinks = [
  { label: 'CNC Turning & Boring', to: '/products?q=bore' },
  { label: 'Threaded Components', to: '/products?q=thread' },
  { label: 'Machined Port Blocks', to: '/products?q=block' },
  { label: 'Sample & Drawing Fitment', to: '/contact' },
  { label: 'Quality & Inspection', to: '/quality' },
];

export default function Footer() {
  const whatsappMessage = 'Hello Asghar Engineering Works, I would like to discuss a custom component inquiry.';
  const whatsappHref = `${company.whatsappUrl}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <footer className="site-footer relative overflow-hidden text-white">
      <div className="site-footer-accent" aria-hidden="true" />

      <div className="container-shell relative z-10 pb-8 pt-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.95fr_1.25fr]">
          {/* Brand Column */}
          <div>
            <Link className="focus-ring inline-flex items-center gap-3 rounded-md" to="/">
              <CompanyLogo className="h-14 w-24 p-1" />
              <div>
                <p className="font-display text-xl font-bold leading-tight text-white">{company.name}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-300/90">
                  Precision CNC Manufacturing
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
              Dedicated engineering component manufacturing focused on dimensional accuracy, clean finishing, sample
              matching, and direct workshop communication for industrial buyers.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="btn-primary focus-ring text-sm" to="/contact">
                Request Quote
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 font-display text-sm font-bold text-emerald-200 transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-500/25 hover:text-white"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppLogo size={18} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h2 className="footer-heading">Quick Links</h2>
            <ul className="mt-5 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    className="group inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
                    to={item.path}
                  >
                    <ChevronRight
                      size={15}
                      aria-hidden="true"
                      className="text-sky-400 transition-transform group-hover:translate-x-0.5"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities Column */}
          <div>
            <h2 className="footer-heading">Capabilities</h2>
            <ul className="mt-5 space-y-2.5">
              {capabilityLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    className="group inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
                    to={item.to}
                  >
                    <ChevronRight
                      size={15}
                      aria-hidden="true"
                      className="text-[#f0c46a] transition-transform group-hover:translate-x-0.5"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address Card */}
          <div>
            <h2 className="footer-heading">Company Contact</h2>
            <div className="footer-contact-card mt-5 space-y-4 rounded-lg p-5">
              <div className="flex items-start gap-3">
                <span className="footer-icon-badge">
                  <MapPin size={16} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Address</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">{company.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="footer-icon-badge">
                  <Phone size={16} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Phone</p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-slate-200">
                    {company.phones.map((phone, index) => (
                      <span key={phone}>
                        <a className="transition hover:text-sky-300" href={`tel:${phone.replaceAll('-', '')}`}>
                          {phone}
                        </a>
                        {index < company.phones.length - 1 ? <span className="text-slate-500"> / </span> : null}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="footer-icon-badge">
                  <Mail size={16} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Email</p>
                  <a
                    className="mt-0.5 block break-all text-sm font-semibold text-slate-200 transition hover:text-sky-300"
                    href={`mailto:${company.email}`}
                  >
                    {company.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2 text-slate-400">
            <MapPin size={14} aria-hidden="true" className="text-[#f0c46a]" />
            <span>{company.address}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
