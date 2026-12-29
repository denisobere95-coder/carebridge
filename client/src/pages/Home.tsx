import AppointmentForm from "@/components/AppointmentForm";
import { BridgeArc, Logo, Reveal, SectionHeading } from "@/components/site";
import { Button } from "@/components/ui/button";
import { DEPARTMENTS, DOCTORS, HOSPITAL, IMAGES, STATS, TESTIMONIALS, type Department } from "@/data/content";
import {
  Activity,
  Baby,
  CalendarCheck2,
  Check,
  Clock3,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  Navigation,
  Phone,
  PhoneCall,
  Quote,
  ScanLine,
  Scissors,
  Siren,
  Star,
  Stethoscope,
  X,
} from "lucide-react";
import { useState, type ComponentType } from "react";

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  stethoscope: Stethoscope,
  siren: Siren,
  baby: Baby,
  scissors: Scissors,
  heartHandshake: HeartHandshake,
  scanLine: ScanLine,
};

const NAV = [
  { label: "Departments", href: "#departments" },
  { label: "Our Doctors", href: "#doctors" },
  { label: "Stories", href: "#stories" },
  { label: "Emergency", href: "#emergency" },
  { label: "Visit Us", href: "#visit" },
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" aria-label="Nairobi CareBridge Hospital — home">
          <Logo />
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-teal-50 hover:text-teal-800">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={HOSPITAL.emergencyHref} className="hidden items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-700 ring-1 ring-red-200 transition hover:bg-red-100 md:inline-flex">
            <Siren className="size-4" /> Emergency
          </a>
          <Button asChild className="hidden rounded-full bg-gradient-to-r from-[#0b5ed7] to-[#0d9488] font-semibold shadow-md shadow-teal-700/20 sm:inline-flex">
            <a href="#book">
              <CalendarCheck2 className="size-4" /> Book a visit
            </a>
          </Button>
          <button
            className="grid size-10 place-items-center rounded-full text-slate-800 hover:bg-slate-100 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-slate-100 bg-white px-4 py-3 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-base font-semibold text-slate-800 hover:bg-teal-50">
              {n.label}
            </a>
          ))}
          <a href="#book" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0b5ed7] to-[#0d9488] px-4 py-3 font-semibold text-white">
            <CalendarCheck2 className="size-4" /> Book a visit
          </a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-[#eaf4ff] via-[#f2f8ff] to-white">
      <div className="pointer-events-none absolute -top-32 -right-32 size-[420px] rounded-full bg-teal-300/25 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute top-64 -left-40 size-[380px] rounded-full bg-blue-300/20 blur-3xl" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pt-20 lg:pb-28">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold tracking-wide text-teal-800 shadow-sm ring-1 ring-teal-100">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-teal-600" />
              </span>
              OPEN NOW · EMERGENCY &amp; MATERNITY 24/7
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Care that meets you <span className="bg-gradient-to-r from-[#0b5ed7] to-[#14b8a6] bg-clip-text text-transparent">where you are.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              Nairobi CareBridge Hospital brings specialist doctors, same-day diagnostics and 24-hour emergency care
              together under one roof on Ngong Road — calm, honest medicine for you and your family.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-13 rounded-full bg-gradient-to-r from-[#0b5ed7] to-[#0d9488] px-7 text-base font-semibold shadow-lg shadow-teal-700/25 hover:opacity-95">
                <a href="#book">
                  <CalendarCheck2 className="size-5" /> Book an appointment
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-13 rounded-full border-slate-300 bg-white/80 px-7 text-base font-semibold text-slate-800 hover:bg-white">
                <a href={HOSPITAL.emergencyHref}>
                  <PhoneCall className="size-5 text-red-600" /> Call emergency
                </a>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <ul className="mt-8 grid max-w-lg gap-2.5 text-sm font-medium text-slate-700 sm:grid-cols-2">
              {["Same-day doctor visits", "Results on your phone", "NHIF & major insurers accepted", "Free parking on site"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-teal-100 text-teal-700">
                    <Check className="size-3" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative mx-auto max-w-[540px]">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-[2rem] shadow-2xl shadow-blue-900/20 ring-1 ring-white/60">
              <img src={IMAGES.hero} alt="CareBridge Hospital reception with welcoming medical staff" className="aspect-[4/5] w-full object-cover sm:aspect-[5/5]" loading="eager" />
            </div>
            <div className="absolute -left-3 bottom-24 rounded-2xl bg-white/95 p-4 shadow-xl ring-1 ring-slate-100 backdrop-blur sm:-left-8">
              <div className="flex items-center gap-1 text-amber-500" aria-label="Rated 4.9 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-sm font-bold text-slate-900">4.9 from 2,300+ patients</p>
              <p className="text-xs text-slate-500">Verified visit reviews</p>
            </div>
            <div className="absolute -right-3 top-16 rounded-2xl bg-white/95 p-4 shadow-xl ring-1 ring-slate-100 backdrop-blur sm:-right-6">
              <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Clock3 className="size-4 text-teal-600" /> Next opening
              </p>
              <p className="mt-1 text-xs text-slate-500">Outpatient today · from 7:00 AM</p>
            </div>
          </div>
        </Reveal>
      </div>
      <BridgeArc className="relative block h-10 w-full text-white sm:h-14" />
    </section>
  );
}

function StatsBar() {
  return (
    <section aria-label="Hospital at a glance" className="bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 70} className="text-center">
            <p className="font-display text-3xl font-semibold text-[#0b5ed7] sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm font-medium text-slate-600">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function DepartmentCard({ dept, index }: { dept: Department; index: number }) {
  const Icon = ICONS[dept.icon] ?? Stethoscope;
  return (
    <Reveal delay={(index % 3) * 80}>
      <article className="group flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl hover:shadow-teal-900/10">
        <div className="flex items-center justify-between">
          <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-[#0b5ed7]/10 to-[#14b8a6]/15 text-[#0b5ed7] transition group-hover:from-[#0b5ed7] group-hover:to-[#14b8a6] group-hover:text-white">
            <Icon className="size-6" />
          </span>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold tracking-wide text-teal-800 uppercase">{dept.hours}</span>
        </div>
        <h3 className="font-display mt-5 text-xl font-semibold text-slate-900">{dept.name}</h3>
        <p className="mt-1 text-sm font-semibold text-teal-700">{dept.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{dept.description}</p>
        <ul className="mt-4 grid gap-1.5">
          {dept.services.map((s) => (
            <li key={s} className="flex items-center gap-2 text-sm text-slate-700">
              <Check className="size-4 shrink-0 text-teal-600" /> {s}
            </li>
          ))}
        </ul>
        <a href="#book" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0b5ed7] hover:text-teal-700">
          Book this department <span aria-hidden>→</span>
        </a>
      </article>
    </Reveal>
  );
}

function Doctors() {
  return (
    <section id="doctors" className="bg-gradient-to-b from-white to-[#f2f8ff] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Meet your care team"
          title="Doctors Nairobi families trust"
          intro="Specialists who explain, listen and follow up — in English, Kiswahili and the languages of home."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DOCTORS.map((doc, i) => (
            <Reveal key={doc.name} delay={(i % 3) * 80}>
              <article className="flex h-full gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-lg hover:shadow-teal-900/10">
                <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#0b5ed7] to-[#14b8a6] text-lg font-bold text-white" aria-hidden>
                  {doc.initials}
                </span>
                <div>
                  <h3 className="font-display text-lg leading-snug font-semibold text-slate-900">{doc.name}</h3>
                  <p className="text-sm font-bold text-teal-700">{doc.specialty}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{doc.summary}</p>
                  <p className="mt-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">{doc.languages}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 overflow-hidden rounded-[2rem] shadow-xl shadow-blue-900/10">
          <div className="grid lg:grid-cols-5">
            <img src={IMAGES.doctorPortrait} alt="CareBridge doctor smiling in clinic" className="h-64 w-full object-cover lg:col-span-2 lg:h-full" loading="lazy" />
            <div className="flex flex-col justify-center bg-gradient-to-br from-[#0b5ed7] to-[#0d9488] p-8 text-white sm:p-10 lg:col-span-3">
              <p className="text-xs font-bold tracking-[0.22em] text-teal-100 uppercase">Why CareBridge</p>
              <h3 className="font-display mt-3 text-2xl font-semibold sm:text-3xl">One bridge from symptom to solution</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-blue-50">
                Consultation, laboratory, imaging and pharmacy sit steps apart — so your doctor sees results while you
                wait, and treatment starts the same day. No endless referrals across town.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="rounded-full bg-white font-semibold text-teal-800 hover:bg-teal-50">
                  <a href="#book">Meet a doctor — book now</a>
                </Button>
                <Button asChild variant="outline" className="rounded-full border-white/50 bg-transparent font-semibold text-white hover:bg-white/10 hover:text-white">
                  <a href="#departments">Explore departments</a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Emergency() {
  return (
    <section id="emergency" className="relative overflow-hidden bg-[#7f1d1d] py-16 text-white sm:py-20">
      <Activity className="pointer-events-none absolute inset-x-0 top-8 h-16 w-full text-red-400/30" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full bg-red-500/20 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-red-100 ring-1 ring-red-400/40 uppercase">
            <Siren className="size-4" /> 24-hour emergency unit
          </p>
          <h2 className="font-display mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">In an emergency, every minute matters.</h2>
          <p className="mt-4 max-w-lg leading-relaxed text-red-100">
            Call our emergency line or come straight to the unit on Ngong Road. Ambulances are dispatched across
            Nairobi, and our resuscitation team meets you at the door.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-full bg-white px-6 font-bold text-red-800 shadow-lg hover:bg-red-50">
              <a href={HOSPITAL.emergencyHref}>
                <PhoneCall className="size-5" /> {HOSPITAL.emergency}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-red-300/60 bg-transparent px-6 font-semibold text-white hover:bg-white/10 hover:text-white">
              <a href={HOSPITAL.mapsUrl} target="_blank" rel="noreferrer">
                <Navigation className="size-5" /> Get directions
              </a>
            </Button>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/20">
            <img src={IMAGES.surgery} alt="CareBridge surgical and emergency team at work" className="aspect-[16/10] w-full object-cover" loading="lazy" />
          </div>
          <ul className="mt-5 grid gap-2 text-sm font-medium text-red-50 sm:grid-cols-3">
            {["Ambulance dispatch", "Trauma team on site", "CT & lab all night"].map((t) => (
              <li key={t} className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 ring-1 ring-white/15">
                <Check className="size-4 shrink-0 text-teal-300" /> {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section id="stories" className="bg-[#f2f8ff] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Patient stories" title="Trusted across Nairobi" intro="Real visits, real outcomes — shared with permission." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
                <Quote className="size-8 text-teal-500" aria-hidden />
                <blockquote className="mt-4 flex-1 leading-relaxed text-slate-700">“{t.quote}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-[#0b5ed7] to-[#14b8a6] text-sm font-bold text-white" aria-hidden>
                    {t.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-slate-900">{t.name}</span>
                    <span className="block text-xs text-slate-500">{t.detail}</span>
                  </span>
                  <span className="ml-auto flex text-amber-500" aria-label="5 star rating">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="size-3.5 fill-current" />
                    ))}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookSection() {
  return (
    <section id="book" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <SectionHeading
            align="left"
            eyebrow="Book a visit"
            title="Book in under a minute"
            intro="Tell us who, what and when — we call back to confirm your slot and any preparation you need. Your request is saved instantly with a reference number."
          />
          <Reveal delay={120} className="mt-8 space-y-4">
            {[
              { icon: CalendarCheck2, title: "Instant reference", text: "Every request gets a CB- reference you can quote at reception." },
              { icon: PhoneCall, title: "We confirm by phone", text: "Reception calls within working hours to lock in your time." },
              { icon: Clock3, title: "Short waits, on purpose", text: "Slots are spaced so consultations are never rushed." },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                  <item.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
        <Reveal delay={100} className="lg:col-span-3">
          <AppointmentForm />
        </Reveal>
      </div>
    </section>
  );
}

function Visit() {
  const cards = [
    { icon: MapPin, title: "Find us", lines: [HOSPITAL.address, "Free secure parking · Step-free access"], action: { label: "Get directions", href: HOSPITAL.mapsUrl } },
    { icon: Phone, title: "Call us", lines: [HOSPITAL.phone, `Emergency: ${HOSPITAL.emergency}`], action: { label: "Call reception", href: HOSPITAL.phoneHref } },
    { icon: Mail, title: "Write to us", lines: [HOSPITAL.email, "We reply within one working day"], action: { label: "Send email", href: `mailto:${HOSPITAL.email}` } },
    { icon: Clock3, title: "Opening hours", lines: ["Outpatient: Mon–Sat, 7:00 AM – 9:00 PM", "Emergency, maternity, lab & imaging: 24/7"], action: { label: "Book a visit", href: "#book" } },
  ];
  return (
    <section id="visit" className="bg-[#f2f8ff] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Visit us" title="We're on Ngong Road, Nairobi" intro="Minutes from the CBD and Karen — look for the blue-and-teal bridge sign. Bring your ID and insurance card if you have one." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 70}>
              <div className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-[#0b5ed7] to-[#14b8a6] text-white">
                  <c.icon className="size-6" />
                </span>
                <h3 className="font-display mt-4 text-lg font-semibold text-slate-900">{c.title}</h3>
                {c.lines.map((l) => (
                  <p key={l} className="mt-1 text-sm leading-relaxed text-slate-600">
                    {l}
                  </p>
                ))}
                <a href={c.action.href} target={c.action.href.startsWith("http") ? "_blank" : undefined} rel={c.action.href.startsWith("http") ? "noreferrer" : undefined} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0b5ed7] hover:text-teal-700">
                  {c.action.label} <span aria-hidden>→</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a2a4a] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Specialist care, same-day diagnostics and 24-hour emergency services — bridging Nairobi families to better
            health since 2012.
          </p>
        </div>
        <nav aria-label="Footer">
          <h3 className="text-sm font-bold tracking-wider text-white uppercase">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition hover:text-teal-300">
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#book" className="transition hover:text-teal-300">
                Book an appointment
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <h3 className="text-sm font-bold tracking-wider text-white uppercase">Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-teal-400" /> {HOSPITAL.address}
            </li>
            <li>
              <a href={HOSPITAL.phoneHref} className="flex gap-2 transition hover:text-teal-300">
                <Phone className="mt-0.5 size-4 shrink-0 text-teal-400" /> {HOSPITAL.phone}
              </a>
            </li>
            <li>
              <a href={HOSPITAL.emergencyHref} className="flex gap-2 font-semibold text-red-300 transition hover:text-red-200">
                <Siren className="mt-0.5 size-4 shrink-0" /> Emergency: {HOSPITAL.emergency}
              </a>
            </li>
            <li>
              <a href={`mailto:${HOSPITAL.email}`} className="flex gap-2 transition hover:text-teal-300">
                <Mail className="mt-0.5 size-4 shrink-0 text-teal-400" /> {HOSPITAL.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Nairobi CareBridge Hospital. Demo website — sample content for illustration.</p>
          <p>Emergency &amp; maternity open 24 hours.</p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 antialiased">
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <section id="departments" className="scroll-mt-20 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Departments & services"
              title="Everything under one roof"
              intro="From first check-up to surgery and rehabilitation, your care stays connected — records, results and referrals move with you."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {DEPARTMENTS.map((d, i) => (
                <DepartmentCard key={d.id} dept={d} index={i} />
              ))}
            </div>
          </div>
        </section>
        <Doctors />
        <Emergency />
        <Stories />
        <BookSection />
        <Visit />
      </main>
      <Footer />
      {/* Mobile sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-slate-200 bg-white/95 backdrop-blur lg:hidden">
        <a href={HOSPITAL.emergencyHref} className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-red-700">
          <Siren className="size-4" /> Emergency
        </a>
        <a href="#book" className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#0b5ed7] to-[#0d9488] py-3.5 text-sm font-bold text-white">
          <CalendarCheck2 className="size-4" /> Book a visit
        </a>
      </div>
      <div className="h-[52px] lg:hidden" aria-hidden />
    </div>
  );
}
