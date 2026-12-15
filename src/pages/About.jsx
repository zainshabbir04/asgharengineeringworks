import { Building2, Calendar, CheckCircle2, Target, Users } from 'lucide-react';
import CTA from '../components/CTA.jsx';
import PageHeader from '../components/PageHeader.jsx';
import PageMeta from '../components/PageMeta.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { company } from '../data/company.js';

const values = ['Quality', 'Reliability', 'Precision', 'Customer satisfaction'];

export default function About() {
  return (
    <>
      <PageMeta
        title="About"
        description="Company profile, management details, mission, vision, and values for Asghar Engineering Works."
      />
      <PageHeader eyebrow="About Us" title="Professional engineering profile for customer trust.">
        Asghar Engineering Works serves industrial and engineering customers through precision-focused component work and
        direct inquiry support.
      </PageHeader>

      <section className="page-band blueprint-section">
        <div className="container-shell">
          <ScrollReveal className="split-layout lg:items-start">
            <div>
              <SectionTitle eyebrow="Company" title={company.name}>
                The business focuses on practical machining support, clear customer communication, and dependable
                component finishing for industrial requirements.
              </SectionTitle>
              <div className="layout-card mt-6 flex items-center gap-4 rounded-lg px-5 py-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-blue-50 text-teal-700">
                  <Calendar size={24} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Founded Year</p>
                  <p className="font-display text-2xl font-bold leading-tight text-slate-950">{company.foundedYear}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <article className="layout-card overflow-hidden rounded-lg">
                  <div className="aspect-[4/5] w-full overflow-hidden border-b border-slate-200 bg-white">
                    <img
                      src={company.proprietorImage}
                      alt={`${company.proprietor} — Proprietor`}
                      className="h-full w-full object-cover object-top brightness-105 contrast-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-teal-700">
                      <Users size={20} aria-hidden="true" />
                      <p className="text-sm font-bold text-slate-500">Proprietor</p>
                    </div>
                    <h3 className="mt-1 text-xl font-black text-slate-950">{company.proprietor}</h3>
                  </div>
                </article>
                <article className="layout-card overflow-hidden rounded-lg">
                  <div className="aspect-[4/5] w-full overflow-hidden border-b border-slate-200 bg-white">
                    <img
                      src={company.managingDirectorImage}
                      alt={`${company.managingDirector} — Managing Director`}
                      className="h-full w-full object-cover object-top brightness-105 contrast-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-teal-700">
                      <Building2 size={20} aria-hidden="true" />
                      <p className="text-sm font-bold text-slate-500">Managing Director</p>
                    </div>
                    <h3 className="mt-1 text-xl font-black text-slate-950">{company.managingDirector}</h3>
                  </div>
                </article>
              </div>
            </div>

            <div className="animated-rail grid gap-5">
              <article className="layout-card rounded-lg p-6">
                <Target size={28} className="text-amber-600" aria-hidden="true" />
                <h3 className="mt-4 text-2xl font-black text-slate-950">Mission</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  Our mission is to manufacture and deliver precision-engineered metal components that meet exact
                  dimensional, material, and operational requirements for industrial and automotive customers across
                  Pakistan. Since our founding in {company.foundedYear}, we have remained committed to practical CNC
                  machining, accurate sample matching, and disciplined workshop execution on every batch—whether a single
                  custom replacement part or a recurring production run.
                </p>
                <p className="mt-3 leading-7 text-slate-600">
                  We believe great manufacturing depends on clear technical communication just as much as accurate
                  tooling. From reviewing customer drawings and confirming tolerances to final surface finishing and
                  timely dispatch, our team works closely with buyers to keep every order reliable, transparent, and
                  ready for assembly.
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="shrink-0 text-amber-600" aria-hidden="true" />
                    Consistent dimensional accuracy from drawings and physical samples
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="shrink-0 text-amber-600" aria-hidden="true" />
                    Strict material, edge, and surface finish inspection before delivery
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="shrink-0 text-amber-600" aria-hidden="true" />
                    Direct workshop support for fast, straightforward quote discussions
                  </li>
                </ul>
              </article>
              <article className="layout-card rounded-lg p-6">
                <Target size={28} className="text-teal-700" aria-hidden="true" />
                <h3 className="mt-4 text-2xl font-black text-slate-950">Vision</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  Our vision is to strengthen Asghar Engineering Works as one of Pakistan&apos;s most trusted precision
                  component manufacturers—recognized by OEMs, industrial plants, and engineering procurement teams for
                  uncompromising workmanship, repeatable quality, and long-term dependability.
                </p>
                <p className="mt-3 leading-7 text-slate-600">
                  Operating from {company.address}, we aim to continuously refine our machining capabilities, expand our
                  product portfolio, and provide an accessible corporate presence where industrial buyers can review our
                  standards, inspect technical specifications, and build lasting manufacturing partnerships with
                  confidence.
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="shrink-0 text-teal-700" aria-hidden="true" />
                    Becoming the preferred local partner for precision CNC &amp; turned parts
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="shrink-0 text-teal-700" aria-hidden="true" />
                    Driving continuous improvement in tooling, inspection, and turnaround
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="shrink-0 text-teal-700" aria-hidden="true" />
                    Building enduring client relationships anchored in trust and performance
                  </li>
                </ul>
              </article>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="page-band-tight bg-white">
        <div className="container-shell">
          <SectionTitle eyebrow="Business Values" title="Practical standards customers can recognize." align="center">
            Our work stays focused on what matters for manufacturing buyers: reliable fit, clear communication, and
            consistent finishing.
          </SectionTitle>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div className="layout-card rounded-lg p-5 text-center" key={value}>
                <CheckCircle2 className="mx-auto text-teal-700" size={28} aria-hidden="true" />
                <p className="mt-4 text-lg font-black text-slate-950">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
