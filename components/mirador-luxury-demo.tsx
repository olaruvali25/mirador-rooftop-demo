"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { FormEvent, PropsWithChildren, useEffect, useState } from "react";

type Locale = "ro" | "en";
type LocalizedText = Record<Locale, string>;

type NavItem = {
  id: string;
  label: LocalizedText;
};

type ExperienceItem = {
  title: LocalizedText;
  description: LocalizedText;
  alt: LocalizedText;
  mediaType: "image" | "video";
  mediaSrc: string;
  mediaPositionClass?: string;
};

type EventItem = {
  date: string;
  month: string;
  title: LocalizedText;
  description: LocalizedText;
};

type GalleryItem = {
  className: string;
  ratioClass: string;
  imagePositionClass: string;
  sizes: string;
  mediaType: "image" | "video";
  mediaSrc: string;
  title: LocalizedText;
  alt: LocalizedText;
};

const NAV_ITEMS: NavItem[] = [
  { id: "about", label: { ro: "Despre", en: "About" } },
  { id: "experiences", label: { ro: "Experiente", en: "Experiences" } },
  { id: "menu", label: { ro: "Meniu", en: "Menu" } },
  { id: "events", label: { ro: "Evenimente", en: "Events" } },
  { id: "gallery", label: { ro: "Galerie", en: "Gallery" } },
  { id: "reservation", label: { ro: "Rezervare", en: "Reservation" } },
  { id: "contact", label: { ro: "Contact", en: "Contact" } },
];

const COPY = {
  heroSubheadline: {
    ro: "Experienta premium pe acoperisul orasului. Muzica live, cocktailuri fine si seri memorabil.",
    en: "A premium rooftop experience above the city. Live music, fine cocktails, and unforgettable nights.",
  },
  heroCtaPrimary: { ro: "Rezerva masa", en: "Book a table" },
  heroCtaSecondary: { ro: "Vezi evenimentele", en: "View events" },
  heroBadge: {
    ro: "Rooftop bar Bucuresti - Destinatie premium",
    en: "Bucharest rooftop bar - Premium destination",
  },
  aboutEyebrow: { ro: "", en: "" },
  aboutTitle: {
    ro: "Unde orasul devine decor pentru seri elegante.",
    en: "Where the city becomes a backdrop for elegant nights.",
  },
  aboutCopy: {
    ro: "Mirador uneste atmosfera rooftop cu intimitatea unui lounge rafinat. De la panorama orasului la igloo-urile cozy de iarna si zona indoor sofisticata, fiecare detaliu este gandit pentru experiente romantice, intalniri speciale si nopti cu muzica live.",
    en: "Mirador blends rooftop energy with the intimacy of a refined lounge. From city skyline views to cozy winter igloos and a sophisticated indoor area, every detail is crafted for romantic evenings, special moments, and live music nights.",
  },
  experiencesEyebrow: { ro: "Signature Experiences", en: "Signature Experiences" },
  experiencesTitle: {
    ro: "Experiente create pentru invitati care cauta mai mult decat o iesire.",
    en: "Experiences designed for guests who expect more than a night out.",
  },
  menuEyebrow: { ro: "Preview Meniu", en: "Menu Preview" },
  menuTitle: {
    ro: "Arome rafinate, plating contemporan, selectii premium.",
    en: "Refined flavors, contemporary plating, premium selections.",
  },
  menuCta: { ro: "Vezi meniul complet", en: "View full menu" },
  eventsEyebrow: { ro: "Upcoming Events", en: "Upcoming Events" },
  eventsTitle: {
    ro: "Calendar exclusiv de seri live, experiente tematice si petreceri rooftop.",
    en: "An exclusive calendar of live nights, themed experiences, and rooftop parties.",
  },
  eventsCta: { ro: "Rezerva acum", en: "Reserve now" },
  galleryEyebrow: { ro: "Galerie", en: "Gallery" },
  galleryTitle: {
    ro: "Cadre editoriale care definesc atmosfera Mirador.",
    en: "Editorial frames that define Mirador's atmosphere.",
  },
  reservationEyebrow: { ro: "Rezervari", en: "Reservations" },
  reservationTitle: {
    ro: "Rezerva o seara premium la Mirador Rooftop Bar.",
    en: "Reserve a premium evening at Mirador Rooftop Bar.",
  },
  reservationSubtitle: {
    ro: "Formular demo UI. Confirmarea finala se va face telefonic.",
    en: "UI demo form. Final confirmation will be made by phone.",
  },
  contactEyebrow: { ro: "Locatie & Contact", en: "Location & Contact" },
  contactTitle: {
    ro: "In centrul Bucurestiului, la inaltimea serilor memorabile.",
    en: "In the heart of Bucharest, elevated for memorable nights.",
  },
  footerTagline: {
    ro: "Rooftop views. Cozy igloos. Elegant nights.",
    en: "Rooftop views. Cozy igloos. Elegant nights.",
  },
} as const;

const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    title: { ro: "Rooftop Terrace", en: "Rooftop Terrace" },
    description: {
      ro: "Panorama urbana, apusuri aurii si atmosfera exclusivista.",
      en: "Urban skyline, golden sunsets, and an exclusive atmosphere.",
    },
    alt: {
      ro: "Terasa rooftop premium in Bucuresti la apus",
      en: "Premium rooftop terrace in Bucharest at sunset",
    },
    mediaType: "video",
    mediaSrc: "/media/exp-rooftop-terrace.mp4",
    mediaPositionClass: "object-center",
  },
  {
    title: { ro: "Cozy Winter Igloos", en: "Cozy Winter Igloos" },
    description: {
      ro: "Spatii intime, lumini calde si experienta romantica de iarna.",
      en: "Intimate spaces, warm lighting, and romantic winter comfort.",
    },
    alt: {
      ro: "Igloo cozy pentru cina romantica rooftop Bucuresti",
      en: "Cozy igloo for romantic rooftop dining in Bucharest",
    },
    mediaType: "video",
    mediaSrc: "/media/gallery-cozy-igloo-nights.mp4",
    mediaPositionClass: "object-center",
  },
  {
    title: { ro: "Live Music Evenings", en: "Live Music Evenings" },
    description: {
      ro: "Seturi live elegante, ritmuri fine si energie sofisticata.",
      en: "Elegant live sets, refined rhythms, and sophisticated energy.",
    },
    alt: {
      ro: "Seara cu muzica live la rooftop bar premium",
      en: "Live music evening at a premium rooftop bar",
    },
    mediaType: "image",
    mediaSrc: "/media/exp-live-music-events.jpg",
    mediaPositionClass: "object-[center_30%]",
  },
  {
    title: { ro: "Valentines Dinners", en: "Valentines Dinners" },
    description: {
      ro: "Decor senzual, meniuri special create si momente memorabile.",
      en: "Sensual decor, specially curated menus, and memorable moments.",
    },
    alt: {
      ro: "Cina Valentines rooftop restaurant Bucuresti",
      en: "Valentines dinner at a Bucharest rooftop restaurant",
    },
    mediaType: "video",
    mediaSrc: "/media/exp-valentines-dinner.mp4",
    mediaPositionClass: "object-center",
  },
  {
    title: { ro: "Sunday Parties", en: "Sunday Parties" },
    description: {
      ro: "Petreceri rooftop cu cocktailuri signature si vibe premium.",
      en: "Rooftop parties with signature cocktails and premium vibes.",
    },
    alt: {
      ro: "Petrecere rooftop de duminica in Bucuresti",
      en: "Sunday rooftop party in Bucharest",
    },
    mediaType: "video",
    mediaSrc: "/media/exp-sunday-parties.mp4",
    mediaPositionClass: "object-center",
  },
  {
    title: { ro: "Private Events", en: "Private Events" },
    description: {
      ro: "Evenimente private tailor-made pentru branduri si ocazii speciale.",
      en: "Tailor-made private events for brands and special occasions.",
    },
    alt: {
      ro: "Eveniment privat la cocktail bar premium Bucuresti",
      en: "Private event at a premium cocktail bar in Bucharest",
    },
    mediaType: "image",
    mediaSrc: "/media/exp-private-events.jpg",
    mediaPositionClass: "object-[center_40%]",
  },
];

const MENU_CATEGORIES: string[] = [
  "Cocktails",
  "Fine Dining",
  "Premium Steaks",
  "Pasta & Signature Dishes",
  "Desserts",
  "Champagne & Wine",
];

const EVENT_ITEMS: EventItem[] = [
  {
    date: "14",
    month: "FEB",
    title: { ro: "Valentines Rooftop Dinner", en: "Valentines Rooftop Dinner" },
    description: {
      ro: "Cina romantica in lumina orasului, meniu degustare si violin set live.",
      en: "Romantic dinner above the city with tasting menu and live violin set.",
    },
  },
  {
    date: "22",
    month: "MAR",
    title: { ro: "Live Jazz & Fine Cocktails", en: "Live Jazz & Fine Cocktails" },
    description: {
      ro: "Seara lounge cu jazz live, pairing de cocktailuri si atmosfera exclusiva.",
      en: "Lounge night with live jazz, cocktail pairing, and an exclusive ambiance.",
    },
  },
  {
    date: "07",
    month: "APR",
    title: { ro: "Sunset Sunday Rooftop Party", en: "Sunset Sunday Rooftop Party" },
    description: {
      ro: "DJ set elegant, social dining si priveliste panoramica spre Bucuresti.",
      en: "Elegant DJ set, social dining, and panoramic Bucharest skyline views.",
    },
  },
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    className: "",
    ratioClass: "aspect-[9/16]",
    imagePositionClass: "object-center",
    sizes: "(min-width: 1536px) 30vw, (min-width: 1280px) 40vw, (min-width: 640px) 48vw, 100vw",
    mediaType: "image",
    mediaSrc: "/media/gallery-urban-skyline-at-sunset.jpg",
    title: { ro: "Panorama urbana la apus", en: "Urban skyline at sunset" },
    alt: {
      ro: "Vedere panoramica rooftop bar Bucuresti la apus",
      en: "Panoramic Bucharest rooftop bar skyline at sunset",
    },
  },
  {
    className: "",
    ratioClass: "aspect-[9/16]",
    imagePositionClass: "object-[center_35%]",
    sizes: "(min-width: 1536px) 30vw, (min-width: 1280px) 40vw, (min-width: 640px) 48vw, 100vw",
    mediaType: "video",
    mediaSrc: "/media/gallery-cozy-igloo-nights.mp4",
    title: { ro: "Cozy igloo nights", en: "Cozy igloo nights" },
    alt: {
      ro: "Igloo cozy pentru seri romantice rooftop",
      en: "Cozy igloo for romantic rooftop evenings",
    },
  },
  {
    className: "",
    ratioClass: "aspect-[9/16]",
    imagePositionClass: "object-center",
    sizes: "(min-width: 1536px) 30vw, (min-width: 1280px) 40vw, (min-width: 640px) 48vw, 100vw",
    mediaType: "video",
    mediaSrc: "/media/gallery-cocktail-artistry.mp4",
    title: { ro: "Cocktail artistry", en: "Cocktail artistry" },
    alt: {
      ro: "Cocktail bar premium Bucuresti cu plating elegant",
      en: "Premium cocktail bar artistry in Bucharest",
    },
  },
  {
    className: "",
    ratioClass: "aspect-[9/16]",
    imagePositionClass: "object-[center_28%]",
    sizes: "(min-width: 1536px) 30vw, (min-width: 1280px) 40vw, (min-width: 640px) 48vw, 100vw",
    mediaType: "video",
    mediaSrc: "/media/gallery-indoor-elegance.mp4",
    title: { ro: "Indoor elegance", en: "Indoor elegance" },
    alt: {
      ro: "Zona indoor eleganta pentru dining premium",
      en: "Elegant indoor area for premium dining",
    },
  },
  {
    className: "",
    ratioClass: "aspect-[9/16]",
    imagePositionClass: "object-center",
    sizes: "(min-width: 1536px) 30vw, (min-width: 1280px) 40vw, (min-width: 640px) 48vw, 100vw",
    mediaType: "video",
    mediaSrc: "/media/gallery-champagne-moments.mp4",
    title: { ro: "Champagne moments", en: "Champagne moments" },
    alt: {
      ro: "Momente premium cu champagne la rooftop bar Bucuresti",
      en: "Premium champagne moments at rooftop bar Bucharest",
    },
  },
];

const INPUTS = {
  ro: {
    name: "Nume",
    phone: "Telefon",
    email: "Email",
    date: "Data",
    guests: "Numar persoane",
    message: "Mesaj",
    send: "Trimite rezervarea",
  },
  en: {
    name: "Name",
    phone: "Phone",
    email: "Email",
    date: "Date",
    guests: "Number of guests",
    message: "Message",
    send: "Send reservation",
  },
} as const;

const CONTACT = {
  address: "Strada Constantin Mille 18, 030167 Bucuresti",
  phone: "0749380380",
  instagram: "@mirador.rooftop",
  schedule: {
    ro: "Luni: Inchis\nMarti: Inchis\nMiercuri: 18:00 - 02:00\nJoi: 18:00 - 02:00\nVineri: 18:00 - 02:00\nSambata: 18:00 - 02:00\nDuminica: 18:00 - 02:00",
    en: "Monday: Closed\nTuesday: Closed\nWednesday: 18:00 - 02:00\nThursday: 18:00 - 02:00\nFriday: 18:00 - 02:00\nSaturday: 18:00 - 02:00\nSunday: 18:00 - 02:00",
  },
};

function Reveal({
  children,
  className,
  delay = 0,
}: PropsWithChildren<{ className?: string; delay?: number }>) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-4 text-xs uppercase tracking-[0.38em] text-gold">{eyebrow}</p>
      <h2 className="font-serif text-4xl leading-[1.05] text-ivory sm:text-5xl">{title}</h2>
      {subtitle ? (
        <p className="mx-auto mt-4 max-w-2xl text-sm text-ivory/72 sm:text-base">{subtitle}</p>
      ) : null}
    </Reveal>
  );
}

function Divider() {
  return (
    <div className="mx-auto my-6 flex w-full max-w-6xl items-center gap-4 px-4 sm:my-10 sm:px-6 lg:px-8">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="h-1.5 w-1.5 rounded-full bg-gold/80 shadow-glow" />
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
    </div>
  );
}

export function MiradorLuxuryDemo() {
  const [locale, setLocale] = useState<Locale>("ro");
  const [activeSection, setActiveSection] = useState("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, 140]);
  const heroScale = useTransform(scrollY, [0, 700], [1, 1.08]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.2 },
    );

    NAV_ITEMS.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-obsidian text-ivory">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/10 bg-obsidian/72 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#hero" className="group flex shrink-0 items-center gap-3">
            <Image
              src="/media/logo.jpg"
              alt="Mirador Rooftop Bar logo"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full border border-gold/30 object-cover"
            />
            <div>
              <p className="font-serif text-xl tracking-[0.2em] text-gold transition-colors duration-500 group-hover:text-gold-soft sm:text-2xl">
                MIRADOR
              </p>
              <p className="hidden text-[10px] uppercase tracking-[0.25em] text-ivory/55 sm:block">
                Rooftop Bar Bucharest
              </p>
            </div>
          </a>

          <nav className="no-scrollbar hidden flex-1 items-center justify-start gap-4 overflow-x-auto px-2 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="relative whitespace-nowrap py-1 text-[10px] uppercase tracking-[0.22em] text-ivory/72 transition-colors duration-400 hover:text-gold sm:text-xs"
                >
                  {item.label[locale]}
                  {isActive ? (
                    <motion.span
                      layoutId="active-nav-link"
                      className="absolute -bottom-[2px] left-0 h-px w-full bg-gold"
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center rounded-full border border-gold/35 bg-charcoal/55 p-1">
            {(Object.keys({ ro: true, en: true }) as Locale[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLocale(lang)}
                className="relative rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory sm:text-xs"
              >
                {locale === lang ? (
                  <motion.span
                    layoutId="active-language"
                    className="absolute inset-0 rounded-full bg-gold/20"
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  />
                ) : null}
                <span className="relative">{lang.toUpperCase()}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="ml-2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 bg-charcoal/65 md:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <div className="relative h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-5 bg-gold transition-transform duration-300 ${mobileMenuOpen ? "translate-y-[7px] rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-[7px] h-px w-5 bg-gold transition-opacity duration-300 ${mobileMenuOpen ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`absolute left-0 top-[14px] h-px w-5 bg-gold transition-transform duration-300 ${mobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close mobile menu"
              className="fixed inset-0 z-40 bg-obsidian/72 backdrop-blur-[2px] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              className="fixed inset-x-3 top-[4.25rem] z-50 rounded-3xl border border-gold/20 bg-charcoal/95 p-3 shadow-glow md:hidden"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <nav className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`rounded-2xl px-4 py-3 text-xs uppercase tracking-[0.24em] transition-colors duration-300 ${isActive
                        ? "bg-gold/10 text-gold-soft"
                        : "text-ivory/78 hover:bg-gold/5 hover:text-gold"
                        }`}
                    >
                      {item.label[locale]}
                    </a>
                  );
                })}
              </nav>

            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.main
          key={locale}
          initial={{ opacity: 0.55 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.55 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 pt-16"
        >
          <section
            id="hero"
            className="relative flex min-h-[88svh] items-center overflow-hidden px-4 pb-12 pt-12 sm:min-h-screen sm:px-6 sm:pb-14 sm:pt-16 lg:px-8"
          >
            <motion.div
              style={{ y: heroY, scale: heroScale }}
              className="absolute inset-0"
              aria-hidden
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(198,166,107,0.24),transparent_58%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(8,8,8,0.78)_10%,rgba(8,8,8,0.45)_47%,rgba(8,8,8,0.72)_100%)]" />
              <div className="absolute inset-0 overflow-hidden">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 h-full w-full bg-black object-cover opacity-84"
                >
                  <source src="/media/hero-video.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_86%_10%,rgba(198,166,107,0.16),transparent_46%)]" />
              </div>
              <motion.span
                className="absolute right-[18%] top-[22%] hidden h-36 w-36 rounded-full bg-gold/10 blur-3xl sm:block"
                animate={{ opacity: [0.3, 0.55, 0.3], scale: [1, 1.12, 1] }}
                transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              />
              <motion.span
                className="absolute left-[12%] top-[62%] hidden h-20 w-20 rounded-full bg-ember/10 blur-2xl sm:block"
                animate={{ opacity: [0.2, 0.45, 0.2], y: [0, -12, 0] }}
                transition={{ duration: 6.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              />
            </motion.div>

            <div className="mx-auto w-full max-w-7xl">
              <Reveal className="pointer-events-none absolute inset-x-0 bottom-16 z-10 flex justify-center px-4 sm:bottom-20">
                <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                  <a href="#reservation" className="gold-button">
                    {COPY.heroCtaPrimary[locale]}
                  </a>
                  <a href="#events" className="gold-button-alt">
                    {COPY.heroCtaSecondary[locale]}
                  </a>
                </div>
              </Reveal>
            </div>

            <motion.a
              href="#about"
              className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-ivory/70 sm:flex"
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 1.9, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            >
              <span>{locale === "ro" ? "Descopera" : "Discover"}</span>
              <span className="h-10 w-px bg-gradient-to-b from-gold/0 via-gold to-gold/0" />
            </motion.a>
          </section>

          <Divider />

          <section id="about" className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
              <Reveal>
                <p className="mb-3 text-xs uppercase tracking-[0.35em] text-gold">
                  {COPY.aboutEyebrow[locale]}
                </p>
                <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-5xl">
                  {COPY.aboutTitle[locale]}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ivory/78 sm:text-lg">
                  {COPY.aboutCopy[locale]}
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="luxury-panel h-full p-4 sm:p-6">
                  <article className="luxury-outline rounded-2xl p-4 sm:p-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-gold-soft">
                      Live Music Pulse
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-4">
                      <p className="text-sm text-ivory/75">
                        {locale === "ro"
                          ? "Ritmuri live, cocktail pairing si o energie senzuala."
                          : "Live rhythms, cocktail pairing, and sensual energy."}
                      </p>
                      <div className="flex items-end gap-1.5" aria-hidden>
                        <span className="wave-bar" />
                        <span className="wave-bar" />
                        <span className="wave-bar" />
                        <span className="wave-bar" />
                        <span className="wave-bar" />
                      </div>
                    </div>
                  </article>
                </div>
              </Reveal>
            </div>
          </section>

          <Divider />

          <section
            id="experiences"
            className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8"
          >
            <SectionHeader
              eyebrow={COPY.experiencesEyebrow[locale]}
              title={COPY.experiencesTitle[locale]}
            />

            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pl-4 pr-2 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-3">
              {EXPERIENCE_ITEMS.map((item, index) => (
                <Reveal
                  key={item.title.en}
                  delay={index * 0.05}
                  className="min-w-[78%] snap-start sm:min-w-[64%] md:min-w-0"
                >
                  <motion.article
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="group overflow-hidden rounded-3xl border border-gold/18 bg-charcoal/78"
                  >
                    <div className="relative overflow-hidden">
                      <div className="relative h-56 sm:h-64">
                        {item.mediaType === "video" ? (
                          <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            className={`h-full w-full ${item.mediaPositionClass ?? "object-center"} object-cover opacity-85 transition-transform duration-700 ease-luxury group-hover:scale-105`}
                          >
                            <source src={item.mediaSrc} type="video/mp4" />
                          </video>
                        ) : (
                          <Image
                            src={item.mediaSrc}
                            alt={item.alt[locale]}
                            fill
                            sizes="(min-width: 1280px) 380px, (min-width: 768px) 50vw, 100vw"
                            className={`${item.mediaPositionClass ?? "object-center"} object-cover opacity-88 transition-transform duration-700 ease-luxury group-hover:scale-105`}
                          />
                        )}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
                    </div>
                    <div className="p-5 sm:p-6">
                      <span className="gold-line mb-4 block" />
                      <h3 className="font-serif text-3xl leading-none text-ivory">{item.title[locale]}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ivory/76">
                        {item.description[locale]}
                      </p>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </section>

          <Divider />

          <section id="menu" className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeader
              eyebrow={COPY.menuEyebrow[locale]}
              title={COPY.menuTitle[locale]}
              subtitle={
                locale === "ro"
                  ? "Meniu inspirat de fine dining modern, cu accent pe ingrediente premium si pairing elegant."
                  : "A modern fine-dining inspired menu focused on premium ingredients and elegant pairing."
              }
            />

            <Reveal>
              <div className="luxury-panel mx-auto max-w-5xl p-6 sm:p-8">
                <div className="grid gap-8 md:grid-cols-2">
                  <div className="space-y-4">
                    {MENU_CATEGORIES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className="group flex w-full items-center justify-between border-b border-gold/15 pb-3 text-left text-lg text-ivory/88 transition-colors duration-500 hover:text-gold-soft sm:text-xl"
                      >
                        <span>{item}</span>
                        <span className="h-px w-0 bg-gold transition-all duration-500 group-hover:w-12" />
                      </button>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-gold/20 bg-gradient-to-br from-charcoal/88 to-obsidian/90 p-5 sm:p-6">
                    <p className="text-xs uppercase tracking-[0.35em] text-gold-soft">
                      {locale === "ro" ? "Chef Selection" : "Chef Selection"}
                    </p>
                    <h3 className="mt-3 font-serif text-3xl text-ivory">
                      {locale === "ro" ? "Fine Pairing Experience" : "Fine Pairing Experience"}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-ivory/74">
                      {locale === "ro"
                        ? "Selectie de preparate signature, steak cuts premium si deserturi artizanale, completate de champagne si vinuri atent curate."
                        : "A curated selection of signature dishes, premium steak cuts, and artisanal desserts, complemented by champagne and wine."}
                    </p>
                    <a href="#reservation" className="gold-button mt-7">
                      {COPY.menuCta[locale]}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <Divider />

          <section id="events" className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeader
              eyebrow={COPY.eventsEyebrow[locale]}
              title={COPY.eventsTitle[locale]}
            />

            <div className="grid gap-6 lg:grid-cols-3">
              {EVENT_ITEMS.map((event, index) => (
                <Reveal key={event.title.en} delay={index * 0.08}>
                  <motion.article
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="group relative overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-b from-charcoal/86 to-obsidian/95 p-6"
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,166,107,0.12),transparent_46%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="relative">
                      <div className="mb-6 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 rounded-full border border-ember/35 bg-ember/10 px-3 py-1.5">
                          <span className="text-2xl font-semibold leading-none text-gold">
                            {event.date}
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.2em] text-ivory/70">
                            {event.month}
                          </span>
                        </div>
                        <span className="h-px w-16 bg-gradient-to-r from-gold/0 via-gold to-gold/0" />
                      </div>

                      <h3 className="font-serif text-3xl leading-tight text-gold-soft">{event.title[locale]}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ivory/76">
                        {event.description[locale]}
                      </p>
                      <a href="#reservation" className="gold-button mt-6">
                        {COPY.eventsCta[locale]}
                      </a>
                    </div>
                  </motion.article>
                </Reveal>
              ))}
            </div>
          </section>

          <Divider />

          <section
            id="gallery"
            className="mx-auto w-full max-w-[92rem] px-4 py-10 sm:px-6 sm:py-16 lg:px-10"
          >
            <SectionHeader
              eyebrow={COPY.galleryEyebrow[locale]}
              title={COPY.galleryTitle[locale]}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-2 2xl:grid-cols-3">
              {GALLERY_ITEMS.map((item, index) => (
                <Reveal key={item.title.en} delay={index * 0.05} className={item.className}>
                  <motion.figure
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="group relative overflow-hidden rounded-3xl border border-gold/20 bg-charcoal/85"
                  >
                    <div className={`relative ${item.ratioClass} overflow-hidden`}>
                      {item.mediaType === "video" ? (
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          className={`${item.imagePositionClass} h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105`}
                        >
                          <source src={item.mediaSrc} type="video/mp4" />
                        </video>
                      ) : (
                        <Image
                          src={item.mediaSrc}
                          alt={item.alt[locale]}
                          fill
                          sizes={item.sizes}
                          className={`${item.imagePositionClass} object-cover transition-transform duration-700 ease-luxury group-hover:scale-105`}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/92 via-transparent to-gold/10 opacity-85 transition-opacity duration-500 group-hover:opacity-95" />
                    </div>
                    <figcaption className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                      <p className="font-serif text-2xl text-gold-soft sm:text-3xl">{item.title[locale]}</p>
                    </figcaption>
                  </motion.figure>
                </Reveal>
              ))}
            </div>
          </section>

          <Divider />

          <section
            id="reservation"
            className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
          >
            <SectionHeader
              eyebrow={COPY.reservationEyebrow[locale]}
              title={COPY.reservationTitle[locale]}
              subtitle={COPY.reservationSubtitle[locale]}
            />

            <Reveal>
              <form onSubmit={onSubmit} className="luxury-panel mx-auto max-w-5xl p-6 sm:p-8">
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-2">
                    <span className="text-xs uppercase tracking-[0.24em] text-gold-soft">
                      {INPUTS[locale].name}
                    </span>
                    <input
                      required
                      type="text"
                      className="w-full rounded-2xl border border-gold/18 bg-obsidian/60 px-4 py-3 text-sm text-ivory outline-none transition-colors duration-400 focus:border-gold"
                    />
                  </label>

                  <label className="space-y-2">
                    <span className="text-xs uppercase tracking-[0.24em] text-gold-soft">
                      {INPUTS[locale].phone}
                    </span>
                    <input
                      required
                      type="tel"
                      className="w-full rounded-2xl border border-gold/18 bg-obsidian/60 px-4 py-3 text-sm text-ivory outline-none transition-colors duration-400 focus:border-gold"
                    />
                  </label>

                  <label className="space-y-2">
                    <span className="text-xs uppercase tracking-[0.24em] text-gold-soft">
                      {INPUTS[locale].email}
                    </span>
                    <input
                      required
                      type="email"
                      className="w-full rounded-2xl border border-gold/18 bg-obsidian/60 px-4 py-3 text-sm text-ivory outline-none transition-colors duration-400 focus:border-gold"
                    />
                  </label>

                  <label className="space-y-2">
                    <span className="text-xs uppercase tracking-[0.24em] text-gold-soft">
                      {INPUTS[locale].date}
                    </span>
                    <input
                      required
                      type="date"
                      className="w-full rounded-2xl border border-gold/18 bg-obsidian/60 px-4 py-3 text-sm text-ivory outline-none transition-colors duration-400 focus:border-gold"
                    />
                  </label>

                  <label className="space-y-2 md:col-span-2">
                    <span className="text-xs uppercase tracking-[0.24em] text-gold-soft">
                      {INPUTS[locale].guests}
                    </span>
                    <input
                      required
                      type="number"
                      min={1}
                      max={20}
                      className="w-full rounded-2xl border border-gold/18 bg-obsidian/60 px-4 py-3 text-sm text-ivory outline-none transition-colors duration-400 focus:border-gold"
                    />
                  </label>

                  <label className="space-y-2 md:col-span-2">
                    <span className="text-xs uppercase tracking-[0.24em] text-gold-soft">
                      {INPUTS[locale].message}
                    </span>
                    <textarea
                      rows={5}
                      className="w-full resize-none rounded-2xl border border-gold/18 bg-obsidian/60 px-4 py-3 text-sm text-ivory outline-none transition-colors duration-400 focus:border-gold"
                    />
                  </label>
                </div>
                <button type="submit" className="gold-button mt-6">
                  {INPUTS[locale].send}
                </button>
              </form>
            </Reveal>
          </section>

          <Divider />

          <section id="contact" className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeader
              eyebrow={COPY.contactEyebrow[locale]}
              title={COPY.contactTitle[locale]}
            />

            <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
              <Reveal>
                <div className="luxury-panel relative h-[360px] overflow-hidden p-4 sm:h-[430px]">
                  <div className="absolute inset-4 rounded-2xl border border-gold/22 bg-gradient-to-br from-charcoal/90 to-obsidian/95" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(198,166,107,0.17),transparent_45%)]" />
                  <div className="absolute inset-0 grid place-content-center text-center">
                    <p className="text-xs uppercase tracking-[0.35em] text-gold-soft">
                      Google Maps Placeholder
                    </p>
                    <p className="mt-3 text-sm text-ivory/70">
                      {locale === "ro"
                        ? "Harta interactiva va fi conectata in versiunea finala."
                        : "Interactive map will be connected in the final version."}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="luxury-panel h-full p-6 sm:p-8">
                  <address className="not-italic">
                    <p className="text-xs uppercase tracking-[0.32em] text-gold-soft">
                      {locale === "ro" ? "Adresa" : "Address"}
                    </p>
                    <p className="mt-2 text-lg text-ivory/90">{CONTACT.address}</p>

                    <p className="mt-6 text-xs uppercase tracking-[0.32em] text-gold-soft">
                      {locale === "ro" ? "Telefon" : "Phone"}
                    </p>
                    <a href={`tel:${CONTACT.phone}`} className="mt-2 block text-lg text-ivory/90">
                      {CONTACT.phone}
                    </a>

                    <p className="mt-6 text-xs uppercase tracking-[0.32em] text-gold-soft">
                      Instagram
                    </p>
                    <a
                      href="https://www.instagram.com/mirador.rooftop"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 block text-lg text-ivory/90 transition-colors duration-300 hover:text-gold-soft"
                    >
                      {CONTACT.instagram}
                    </a>

                    <p className="mt-6 text-xs uppercase tracking-[0.32em] text-gold-soft">
                      {locale === "ro" ? "Program" : "Opening hours"}
                    </p>
                    <p className="mt-2 whitespace-pre-line text-base text-ivory/82">
                      {CONTACT.schedule[locale]}
                    </p>
                  </address>
                </div>
              </Reveal>
            </div>
          </section>

          <footer className="border-t border-gold/12 px-4 py-9 sm:px-6 lg:px-8">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
              <div>
                <p className="font-serif text-3xl tracking-[0.2em] text-gold">MIRADOR</p>
                <p className="text-xs uppercase tracking-[0.25em] text-ivory/58">
                  {COPY.footerTagline[locale]}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.instagram.com/mirador.rooftop"
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-content-center rounded-full border border-gold/20 text-gold-soft transition-all duration-500 hover:border-gold hover:text-gold"
                  aria-label="Mirador Instagram"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                    <path d="M7.25 2h9.5A5.25 5.25 0 0 1 22 7.25v9.5A5.25 5.25 0 0 1 16.75 22h-9.5A5.25 5.25 0 0 1 2 16.75v-9.5A5.25 5.25 0 0 1 7.25 2Zm0 1.5A3.75 3.75 0 0 0 3.5 7.25v9.5a3.75 3.75 0 0 0 3.75 3.75h9.5a3.75 3.75 0 0 0 3.75-3.75v-9.5a3.75 3.75 0 0 0-3.75-3.75h-9.5Zm10.25 2.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="grid h-10 w-10 place-content-center rounded-full border border-gold/20 text-gold-soft transition-all duration-500 hover:border-gold hover:text-gold"
                  aria-label="Mirador Facebook"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                    <path d="M13.5 22v-8h2.8l.42-3.2h-3.22V8.77c0-.93.26-1.57 1.6-1.57h1.71V4.34c-.3-.04-1.33-.12-2.52-.12-2.5 0-4.2 1.52-4.2 4.3v2.28H8v3.2h2.6v8h2.9Z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="grid h-10 w-10 place-content-center rounded-full border border-gold/20 text-gold-soft transition-all duration-500 hover:border-gold hover:text-gold"
                  aria-label="Mirador TikTok"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                    <path d="M14.6 3h2.63c.2 1.57 1.12 2.93 2.54 3.68v2.72a6.8 6.8 0 0 1-2.48-.48v5.63a5.56 5.56 0 1 1-5.56-5.56c.26 0 .52.02.77.06v2.8a2.85 2.85 0 0 0-.77-.11 2.81 2.81 0 1 0 2.87 2.8V3Z" />
                  </svg>
                </a>
              </div>
            </div>
          </footer>
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
