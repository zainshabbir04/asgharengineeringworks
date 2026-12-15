import { Award, Building2, Calendar, CheckCircle2, Compass, Eye, Factory, MapPin, ShieldCheck, Users } from 'lucide-react';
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
    copy: 'Careful inspection of material, edges, and surface finish on every part.',
  },
  {
    icon: Award,
    title: 'Reliability',
    copy: 'Consistent execution and dependable turnaround for repeat industrial orders.',
  },
  {
    icon: Compass,
    title: 'Precision',
    copy: 'Accurate CNC machining guided by customer drawings and physical samples.',
  },
  {
    icon: CheckCircle2,
    title: 'Customer Satisfaction',
    copy: 'Clear, direct communication from inquiry through final delivery.',
  },
];

const leaders = [
  {
    name: company.proprietor,
    role: 'Proprietor',
    image: company.proprietorImage,
    icon: Users,
    summary:
      'Founded Asghar Engineering Works in 2009, leading workshop craftsmanship, precision standards, and long-term industrial partnerships.',
    tag: 'Founder & Precision Manufacturing',
  },
  {
    name: company.managingDirector,
    role: 'Managing Director',
    image: company.managingDirectorImage,
    icon: Building2,
    summary:
      'Oversees production planning, quality inspection, and direct client coordination for reliable, on-time component delivery.',
    tag: 'Operations & Client Coordination',
  },
];

export default function About() {
  return (
    <>
      <PageMeta
        title="About Us"
        description={`Learn about ${company.name}, founded in ${company.foundedYear} in ${company.address}. Led by Proprietor ${company.proprietor} and Managing Director ${company.managingDirector}.`}
        keywords={`About Asghar Engineering Works, Asghar Ali Proprietor, Muhammad Arshad Younis Managing Director, CNC workshop Lahore founded 2009`}
      />
      <PageHeader eyebrow="About Us" title="Professional engineering profile built on trust.">
        {company.name} serves industrial and engineering customers with precision-machined components, dependable
        finishing, and direct inquiry support.
      </PageHeader>

      {/* Company Overview & Founded Year */}
      <section className="page-band-tight bg-white">
        <div className="container-shell">
          <ScrollReveal className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <SectionTitle eyebrow="Company Profile" title={company.name}>
                Established in {company.foundedYear}, {company.name} focuses on practical CNC machining, sample
                matching, and dependable component finishing for industrial and automotive buyers across Pakistan.
              </SectionTitle>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#07172c] p-6 text-white shadow-lg sm:col-span-2">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-widest text-[#f0c46a]">
                      Founded Year
                    </p>
                    <p className="mt-1 font-display text-5xl font-bold leading-none text-white">
                      {company.foundedYear}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">
                      Delivering precision-machined engineering components since {company.foundedYear}.
                    </p>
                  </div>
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-lg border border-[#f0c46a]/35 bg-[#f0c46a]/15 text-[#f0c46a]">
                    <Calendar size={28} aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="layout-card flex items-center gap-3 rounded-xl p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-teal-700">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Location</p>
                  <p className="text-sm font-black leading-snug text-slate-950">{company.address}</p>
                </div>
              </div>

              <div className="layout-card flex items-center gap-3 rounded-xl p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-teal-700">
                  <Factory size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Specialty</p>
                  <p className="truncate text-sm font-black text-slate-950">Precision CNC Parts</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="page-band-tight blueprint-section">
        <div className="container-shell">
          <div className="grid gap-6 md:grid-cols-2">
            <ScrollReveal as="article" className="layout-card rounded-xl p-6 md:p-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <Compass size={26} aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-950">Mission</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Manufacture dependable precision-machined components that meet exact drawing and sample specifications,
                backed by disciplined finishing checks, clear technical communication, and reliable delivery.
              </p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-amber-600" aria-hidden="true" />
                  Accurate fitment from drawings and samples
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-amber-600" aria-hidden="true" />
                  Direct, transparent workshop communication
                </li>
              </ul>
            </ScrollReveal>

            <ScrollReveal as="article" delay={100} className="layout-card rounded-xl p-6 md:p-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-teal-700">
                <Eye size={26} aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-950">Vision</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Grow as a trusted precision engineering partner in Pakistan—recognized by industrial and automotive
                buyers for consistent workmanship, repeatable quality, and lasting business relationships.
              </p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-teal-700" aria-hidden="true" />
                  Continuous improvement in CNC machining &amp; inspection
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-teal-700" aria-hidden="true" />
                  Long-term partnerships built on trust and performance
                </li>
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="page-band bg-white">
        <div className="container-shell">
          <ScrollReveal>
            <SectionTitle eyebrow="Management" title="Leadership behind Asghar Engineering Works." align="center">
              Hands-on leadership dedicated to dimensional accuracy, clean finishing, and direct client communication.
            </SectionTitle>
          </ScrollReveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {leaders.map((leader, index) => {
              const Icon = leader.icon;
              return (
                <ScrollReveal
                  as="article"
                  key={leader.name}
                  delay={index * 100}
                  className="layout-card group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[var(--brand-strong)] via-[var(--brand)] to-sky-400" />
                  <div className="flex flex-col items-center gap-6 pl-2 sm:flex-row sm:items-stretch">
                    <div className="w-40 shrink-0 sm:w-44">
                      <div className="aspect-[4/5] overflow-hidden rounded-xl border-2 border-slate-200 bg-white shadow-md ring-4 ring-blue-50">
                        <img
                          src={leader.image}
                          alt={`${leader.name} — ${leader.role}`}
                          className="h-full w-full object-cover object-top brightness-105 contrast-105 transition duration-500 group-hover:scale-[1.04]"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between text-center sm:text-left">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-[var(--brand)] to-[var(--brand-strong)] px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                          <Icon size={14} aria-hidden="true" />
                          {leader.role}
                        </span>
                        <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">
                          {leader.name}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-slate-600">{leader.summary}</p>
                      </div>

                      <div className="mt-5 border-t border-slate-100 pt-3">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand)]">
                          {leader.tag}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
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
                  className="layout-card rounded-xl p-5"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-teal-700">
                    <Icon size={22} aria-hidden="true" />
                  </span>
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
