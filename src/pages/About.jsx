import { Award, Calendar, CheckCircle2, Compass, Eye, Factory, MapPin, ShieldCheck } from 'lucide-react';
import CTA from '../components/CTA.jsx';
import PageHeader from '../components/PageHeader.jsx';
import PageMeta from '../components/PageMeta.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { company } from '../data/company.js';

const values = [
  {
    icon: ShieldCheck,
    title: 'Quality',
    copy: 'Every component is checked for clean finishing, material readiness, and dependable performance.',
  },
  {
    icon: Award,
    title: 'Reliability',
    copy: 'Consistent workshop execution and straightforward follow-up for repeat industrial orders.',
  },
  {
    icon: Compass,
    title: 'Precision',
    copy: 'Machining workflows shaped around tight dimensional accuracy for drawings and samples.',
  },
  {
    icon: CheckCircle2,
    title: 'Customer Satisfaction',
    copy: 'Direct communication from initial inquiry through final inspection and delivery.',
  },
];

export default function About() {
  return (
    <>
      <PageMeta
        title="About"
        description={`Learn about ${company.name}, founded in ${company.foundedYear} in ${company.address}. Meet our Founder & Owner, CEO, mission, vision, and core values.`}
      />
      <PageHeader eyebrow="About Us" title="Precision engineering built on trust and experience.">
        {company.name} serves automotive, industrial, and engineering customers with precision-machined components,
        sample matching, and direct technical inquiry support.
      </PageHeader>

      {/* Dedicated Founded Year Section */}
      <section className="page-band-tight bg-white">
        <div className="container-shell">
          <ScrollReveal className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#07172c] p-6 text-white shadow-xl md:p-10">
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(125, 211, 252, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(125, 211, 252, 0.14) 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[240px_1fr]">
              <div className="flex flex-col items-center justify-center rounded-xl border border-[#f0c46a]/40 bg-white/[0.06] px-6 py-7 text-center backdrop-blur">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#f0c46a]/40 bg-[#f0c46a]/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#f0c46a]">
                  <Calendar size={14} aria-hidden="true" />
                  Founded Year
                </span>
                <p className="mt-3 font-display text-6xl font-bold leading-none text-white sm:text-7xl">
                  {company.foundedYear}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-sky-200">
                  Established
                </p>
              </div>

              <div>
                <p className="font-display text-sm font-bold uppercase tracking-wider text-[#f0c46a]">
                  Company Heritage
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-white md:text-4xl">
                  Serving industrial &amp; engineering clients since {company.foundedYear}.
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
                  Established in <strong className="text-white">{company.foundedYear}</strong> in{' '}
                  <strong className="text-white">{company.address}</strong>, {company.name} has focused on practical
                  CNC machining, accurate sample replication, and reliable component finishing for manufacturing and
                  automotive buyers across Pakistan.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.05] px-4 py-3">
                    <Calendar size={18} className="shrink-0 text-[#f0c46a]" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Founded</p>
                      <p className="text-sm font-extrabold text-white">{company.foundedYear}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.05] px-4 py-3">
                    <MapPin size={18} className="shrink-0 text-sky-300" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Location</p>
                      <p className="text-sm font-extrabold text-white">{company.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.05] px-4 py-3">
                    <Factory size={18} className="shrink-0 text-sky-300" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Specialty</p>
                      <p className="text-sm font-extrabold text-white">Precision CNC Parts</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Executive Leadership Section */}
      <section className="page-band blueprint-section">
        <div className="container-shell">
          <ScrollReveal>
            <SectionTitle eyebrow="Leadership" title="Meet the leadership behind our workshop." align="center">
              Hands-on leadership focused on precision manufacturing, dependable quality checks, and transparent
              customer communication.
            </SectionTitle>
          </ScrollReveal>

          <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
            {company.leadership.map((leader, index) => (
              <ScrollReveal
                as="article"
                key={leader.name}
                delay={index * 120}
                className="layout-card group overflow-hidden rounded-xl"
              >
                <div className="h-1.5 w-full bg-gradient-to-r from-[var(--brand-strong)] via-[var(--brand)] to-[var(--amber)]" />
                <div className="bg-gradient-to-b from-slate-50 to-slate-100/70 p-6 pb-0">
                  <div className="mx-auto aspect-[4/5] max-w-[300px] overflow-hidden rounded-t-xl border border-b-0 border-slate-200 bg-white shadow-sm">
                    <img
                      src={leader.image}
                      alt={`${leader.name} — ${leader.role}`}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
                <div className="border-t border-slate-200 bg-white p-6 text-center">
                  <span className="inline-block rounded-md border border-blue-200 bg-blue-50 px-3 py-1 font-display text-xs font-extrabold uppercase tracking-wider text-[var(--brand-strong)]">
                    {leader.role}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-slate-950">{leader.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{leader.bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="page-band bg-white">
        <div className="container-shell">
          <ScrollReveal className="split-layout lg:items-start">
            <div>
              <SectionTitle eyebrow="Company Direction" title="Built for long-term manufacturing partnerships.">
                We combine practical workshop expertise with direct client coordination so buyers can move from drawing
                or sample review to finished components without friction.
              </SectionTitle>
            </div>

            <div className="animated-rail grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <article className="layout-card rounded-xl p-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                  <Compass size={26} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-slate-950">Our Mission</h3>
                <p className="mt-2 leading-7 text-slate-600">
                  Deliver dependable engineering components with clear communication, practical production support, and
                  consistent attention to finishing and fitment.
                </p>
              </article>

              <article className="layout-card rounded-xl p-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-teal-700">
                  <Eye size={26} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-slate-950">Our Vision</h3>
                <p className="mt-2 leading-7 text-slate-600">
                  Build a trusted manufacturing presence where customers can review capabilities, browse products, and
                  start serious engineering conversations quickly.
                </p>
              </article>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="page-band-tight blueprint-section">
        <div className="container-shell">
          <ScrollReveal>
            <SectionTitle eyebrow="Business Values" title="Practical standards customers can recognize." align="center">
              Our work stays focused on what matters for manufacturing buyers: reliable fit, clear communication, and
              consistent finishing.
            </SectionTitle>
          </ScrollReveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal
                  as="article"
                  key={item.title}
                  delay={index * 70}
                  className="layout-card rounded-xl p-6 text-left"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-teal-700">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.copy}</p>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
