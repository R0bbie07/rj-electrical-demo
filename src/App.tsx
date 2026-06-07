import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./components/Reveal";
import ContactForm from "./components/ContactForm";
import {
  Arrow,
  Bolt,
  Car,
  Check,
  Clock,
  Doc,
  Google,
  Mail,
  Panel,
  Phone,
  Pin,
  Plug,
  Quote,
  Shield,
  Star,
  Thumb,
  Wire,
} from "./components/Icons";

/* ----------------------- Fake (placeholder) details ---------------------- */
const BIZ = {
  name: "RJ Electrical Services",
  phoneDisplay: "01427 612 880",
  phoneHref: "+441427612880",
  email: "hello@rjelectrical.co.uk",
  address: "Unit 7, Riverside Business Park, Gainsborough, DN21 2QU",
  reg: "NICEIC Approved · Part P Registered · Fully Insured",
};

const services = [
  {
    icon: Plug,
    title: "Installation",
    text: "Sockets, lighting, outdoor power, smart switches and full new-build wiring — done neat and to regulation.",
  },
  {
    icon: Wire,
    title: "Rewiring",
    text: "Full and partial rewires for older homes. Safer wiring, minimal mess, and certified on completion.",
  },
  {
    icon: Panel,
    title: "Fuse Board Upgrades",
    text: "Modern consumer units with RCD protection. Protect your home and pass every safety check.",
  },
  {
    icon: Car,
    title: "EV Charger Installation",
    text: "OZEV-approved home and workplace EV charge points, installed and tested in a single visit.",
  },
  {
    icon: Doc,
    title: "Landlord Certificates",
    text: "EICRs and landlord safety certificates so you stay legal and your tenants stay safe.",
  },
  {
    icon: Bolt,
    title: "Fault Finding",
    text: "Tripping circuits or dead sockets? We diagnose and fix electrical faults fast — no guesswork.",
  },
];

const whyUs = [
  {
    icon: Shield,
    title: "Fully Qualified & Insured",
    text: "NICEIC approved and Part P registered. Every job is certified and guaranteed.",
  },
  {
    icon: Clock,
    title: "On Time, Every Time",
    text: "We turn up when we say we will and keep you updated from quote to completion.",
  },
  {
    icon: Thumb,
    title: "Tidy, Honest Work",
    text: "Clear fixed prices, no surprises, and we leave your home cleaner than we found it.",
  },
  {
    icon: Phone,
    title: "Reply Within the Hour",
    text: "Call or message and you’ll hear back fast — often the same hour, during working hours.",
  },
];

const coverage = [
  "Gainsborough",
  "Lincoln",
  "Retford",
  "Scunthorpe",
  "Worksop",
  "Market Rasen",
  "Saxilby",
  "Brigg",
  "Kirton in Lindsey",
];

const reviews = [
  {
    name: "Sarah M.",
    when: "2 weeks ago",
    text: "Rob installed our EV charger and upgraded the fuse board. Spotless work, fair price and explained everything clearly. Wouldn’t use anyone else.",
  },
  {
    name: "James P.",
    when: "1 month ago",
    text: "Full rewire on a 1930s house. The team were tidy, polite and bang on time every day. Certificates sorted with no fuss. Highly recommend.",
  },
  {
    name: "Hannah W.",
    when: "1 month ago",
    text: "Called about a tripping circuit and they came out same day. Found the fault in minutes and sorted it. Brilliant, honest service.",
  },
  {
    name: "Dev K.",
    when: "2 months ago",
    text: "Needed EICRs for two rental properties. Quick, professional and great value. Already booked them for the next one.",
  },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      {/* --------------------------- NAV --------------------------- */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-line bg-char/85 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <nav className="wrap flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 font-extrabold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-volt text-black">
              <Bolt width={20} height={20} />
            </span>
            <span className="tracking-tight">
              RJ <span className="text-volt">Electrical</span>
            </span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            <a href="#services" className="text-sm text-steel hover:text-snow">
              Services
            </a>
            <a href="#why" className="text-sm text-steel hover:text-snow">
              Why us
            </a>
            <a href="#areas" className="text-sm text-steel hover:text-snow">
              Areas
            </a>
            <a href="#reviews" className="text-sm text-steel hover:text-snow">
              Reviews
            </a>
            <a
              href={`tel:${BIZ.phoneHref}`}
              className="btn-volt !px-4 !py-2 text-sm"
            >
              <Phone width={16} height={16} /> {BIZ.phoneDisplay}
            </a>
          </div>
          <a
            href={`tel:${BIZ.phoneHref}`}
            className="btn-volt !px-3.5 !py-2 text-sm md:hidden"
          >
            <Phone width={16} height={16} /> Call
          </a>
        </nav>
      </header>

      {/* --------------------------- HERO --------------------------- */}
      <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="grid-glow pointer-events-none absolute inset-0" aria-hidden />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-volt/10 blur-3xl" />
        <div className="wrap relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="eyebrow justify-center">
              <span className="h-1.5 w-1.5 rounded-full bg-volt" />
              {BIZ.reg}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Trusted local{" "}
              <span className="text-volt">electricians</span> you can rely on.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-steel sm:text-lg">
              From extra sockets to full rewires and EV chargers — RJ Electrical
              Services delivers safe, certified electrical work across
              Lincolnshire. Free quotes, fair prices, no mess.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={`tel:${BIZ.phoneHref}`} className="btn-volt w-full sm:w-auto">
                <Phone width={18} height={18} /> Call now
              </a>
              <a href="#quote" className="btn-outline w-full sm:w-auto">
                Get a free quote <Arrow width={18} height={18} />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-steel">
              <span className="inline-flex items-center gap-1.5">
                <span className="flex text-volt">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} width={15} height={15} />
                  ))}
                </span>
                4.9 from 120+ reviews
              </span>
              <span className="inline-flex items-center gap-2">
                <Check width={15} height={15} className="text-volt" /> 12-month
                workmanship guarantee
              </span>
            </div>
          </motion.div>

          {/* Stat strip */}
          <Reveal delay={0.15} className="mx-auto mt-14 max-w-3xl">
            <div className="grid grid-cols-3 gap-3">
              {[
                { k: "15+", v: "Years experience" },
                { k: "2,000+", v: "Jobs completed" },
                { k: "100%", v: "Certified work" },
              ].map((s) => (
                <div key={s.v} className="card px-3 py-5 text-center">
                  <p className="text-3xl font-extrabold text-volt sm:text-4xl">
                    {s.k}
                  </p>
                  <p className="mt-1 text-xs text-steel sm:text-sm">{s.v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------- SERVICES --------------------------- */}
      <section id="services" className="scroll-mt-20 py-16 sm:py-24">
        <div className="wrap">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">What we do</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Electrical services, done properly
            </h2>
            <p className="mt-4 text-steel">
              Domestic and commercial work across Lincolnshire — all certified,
              guaranteed and priced up front.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <article className="card group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-volt/50">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-volt/15 text-volt ring-1 ring-volt/20 transition-transform group-hover:scale-105">
                    <s.icon width={24} height={24} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel">
                    {s.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- WHY US --------------------------- */}
      <section id="why" className="scroll-mt-20 border-y border-line bg-char-2/50 py-16 sm:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Why choose us</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Electricians who actually turn up — and tidy up
            </h2>
            <p className="mt-4 text-steel">
              We’re a local, family-run firm built on word of mouth. That only
              happens if every job is done right, every time. Here’s what you can
              count on with RJ Electrical.
            </p>
            <a href="#quote" className="btn-volt mt-7">
              Book your free quote <Arrow width={18} height={18} />
            </a>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {whyUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06}>
                <div className="card h-full p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-volt/15 text-volt">
                    <w.icon width={22} height={22} />
                  </span>
                  <h3 className="mt-4 font-bold">{w.title}</h3>
                  <p className="mt-1.5 text-sm text-steel">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- COVERAGE --------------------------- */}
      <section id="areas" className="scroll-mt-20 py-16 sm:py-24">
        <div className="wrap">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Coverage area</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Proudly serving Lincolnshire &amp; beyond
            </h2>
            <p className="mt-4 text-steel">
              Based in Gainsborough, covering a 25-mile radius. Not sure if we
              reach you? Just ask — we travel for the right job.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
              {/* Stylised CSS "map" — no image assets */}
              <div className="card relative overflow-hidden p-6">
                <div className="grid-glow absolute inset-0 opacity-60" aria-hidden />
                <div className="relative">
                  <div className="flex items-center gap-2 text-sm text-steel">
                    <Pin width={16} height={16} className="text-volt" /> Base:
                    Gainsborough, DN21
                  </div>
                  <div className="relative mt-6 h-56 rounded-xl border border-line bg-char">
                    <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt shadow-[0_0_0_6px_rgba(250,204,21,0.18)]" />
                    <span className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-volt/40" />
                    <span className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-volt/20" />
                    <span className="absolute bottom-3 right-3 text-xs text-steel">
                      ~25 mile radius
                    </span>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <h3 className="font-bold">Towns we cover</h3>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {coverage.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-2 rounded-lg border border-line bg-char px-3 py-2 text-sm"
                    >
                      <Check width={14} height={14} className="text-volt" /> {c}
                    </span>
                  ))}
                </div>
                <a href="#quote" className="btn-outline mt-6 w-full">
                  Check my area
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------- REVIEWS --------------------------- */}
      <section
        id="reviews"
        className="scroll-mt-20 border-y border-line bg-char-2/50 py-16 sm:py-24"
      >
        <div className="wrap">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-char px-4 py-1.5 text-sm">
              <Google width={18} height={18} />
              <span className="font-semibold">4.9</span>
              <span className="flex text-volt">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} width={14} height={14} />
                ))}
              </span>
              <span className="text-steel">· 120+ Google reviews</span>
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              What our customers say
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.05}>
                <figure className="card h-full p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-volt/20 font-bold text-volt">
                        {r.name.charAt(0)}
                      </span>
                      <div>
                        <figcaption className="text-sm font-semibold">
                          {r.name}
                        </figcaption>
                        <span className="text-xs text-steel">{r.when}</span>
                      </div>
                    </div>
                    <Google width={20} height={20} />
                  </div>
                  <div className="mt-3 flex text-volt">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} width={15} height={15} />
                    ))}
                  </div>
                  <Quote width={22} height={22} className="mt-3 text-volt/40" />
                  <blockquote className="mt-1 text-sm leading-relaxed text-snow/90">
                    {r.text}
                  </blockquote>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- CONTACT --------------------------- */}
      <section id="quote" className="scroll-mt-20 py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <span className="eyebrow">Free quote</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Get a fast, free quote today
            </h2>
            <p className="mt-4 text-steel">
              Tell us what you need and we’ll get straight back to you — usually
              within the hour. No call centres, no pressure, just a friendly local
              electrician.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`tel:${BIZ.phoneHref}`}
                className="card flex items-center gap-4 p-4 transition-colors hover:border-volt/50"
              >
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-volt/15 text-volt">
                  <Phone width={20} height={20} />
                </span>
                <span>
                  <span className="block text-xs text-steel">Call us</span>
                  <span className="font-semibold">{BIZ.phoneDisplay}</span>
                </span>
              </a>
              <a
                href={`mailto:${BIZ.email}`}
                className="card flex items-center gap-4 p-4 transition-colors hover:border-volt/50"
              >
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-volt/15 text-volt">
                  <Mail width={20} height={20} />
                </span>
                <span>
                  <span className="block text-xs text-steel">Email us</span>
                  <span className="font-semibold">{BIZ.email}</span>
                </span>
              </a>
              <div className="card flex items-center gap-4 p-4">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-volt/15 text-volt">
                  <Pin width={20} height={20} />
                </span>
                <span>
                  <span className="block text-xs text-steel">Find us</span>
                  <span className="font-semibold">{BIZ.address}</span>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* --------------------------- FOOTER --------------------------- */}
      <footer className="border-t border-line bg-char-2/60">
        <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5 font-extrabold">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-volt text-black">
                <Bolt width={20} height={20} />
              </span>
              RJ <span className="text-volt">Electrical</span>
            </a>
            <p className="mt-4 max-w-sm text-sm text-steel">
              Trusted local electricians serving Gainsborough and the wider
              Lincolnshire area. Safe, certified, guaranteed.
            </p>
            <p className="mt-4 text-xs text-steel">{BIZ.reg}</p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold">Services</h4>
            <ul className="space-y-2.5 text-sm text-steel">
              {services.slice(0, 5).map((s) => (
                <li key={s.title}>
                  <a href="#services" className="hover:text-snow">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold">Get in touch</h4>
            <ul className="space-y-2.5 text-sm text-steel">
              <li className="flex items-center gap-2">
                <Phone width={15} height={15} className="text-volt" />
                <a href={`tel:${BIZ.phoneHref}`} className="hover:text-snow">
                  {BIZ.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail width={15} height={15} className="text-volt" />
                <a href={`mailto:${BIZ.email}`} className="hover:text-snow">
                  {BIZ.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Pin width={15} height={15} className="mt-0.5 shrink-0 text-volt" />
                <span>{BIZ.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="wrap flex flex-col items-center justify-between gap-2 py-6 text-xs text-steel sm:flex-row">
            <span>
              © {new Date().getFullYear()} {BIZ.name}. All rights reserved.
            </span>
            <span>
              Website by{" "}
              <span className="font-semibold text-snow">Ashford Digital</span>
            </span>
          </div>
        </div>
      </footer>

      {/* Sticky mobile call bar */}
      <a
        href={`tel:${BIZ.phoneHref}`}
        className="btn-volt fixed inset-x-4 bottom-4 z-50 shadow-2xl md:hidden"
      >
        <Phone width={18} height={18} /> Call {BIZ.phoneDisplay} — Free Quote
      </a>
    </div>
  );
}
