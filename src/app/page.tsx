import Image from "next/image";
import { Header } from "@/components/Header";
import { BookingWidget } from "@/components/BookingWidget";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FleetCard } from "@/components/FleetCard";
import { Reveal } from "@/components/Reveal";
import {
  fleet,
  trust,
  steps,
  addOns,
  coverage,
  routes,
  testimonials,
  pricingTiers,
  faqs,
} from "@/data/content";
import {
  ShieldIcon,
  SparkleIcon,
  HeadsetIcon,
  CalendarXIcon,
  PlaneIcon,
  SteeringIcon,
  ChildSeatIcon,
  HelmetIcon,
  InfinityIcon,
  StarIcon,
  CheckIcon,
  ArrowRightIcon,
  WhatsAppIcon,
  InstagramIcon,
  PinIcon,
  RoadIcon,
  ClockIcon,
} from "@/components/icons";

const trustIcons = {
  shield: ShieldIcon,
  sparkle: SparkleIcon,
  headset: HeadsetIcon,
  calendar: CalendarXIcon,
} as const;

const addOnIcons = {
  plane: PlaneIcon,
  steering: SteeringIcon,
  childseat: ChildSeatIcon,
  helmet: HelmetIcon,
  infinity: InfinityIcon,
  shield: ShieldIcon,
} as const;

const HERO_IMG =
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&h=1200&q=85";
const COVERAGE_IMG =
  "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&h=1400&q=75";
const DASH_IMG =
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&h=900&q=75";

const partners = [
  "Harau Eco Lodge",
  "Novotel Bukittinggi",
  "Padang Explorer",
  "Minang Trails",
  "Kelok 44 Homestay",
  "Sumbar Tourism",
];

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />

      <main id="main">
        <span id="top" className="sr-only" />

        {/* ============ HERO ============
            Viewport-bounded so the booking widget is always in the fold.
            Header is sticky at 4rem → subtract it from the svh budget, and the
            column is centered with a small top bias. Content is compact enough
            to fit at 375px height-constrained phones and short laptop windows. */}
        <section className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-[var(--color-slate-900)]">
          {/* Background image */}
          <div className="absolute inset-0">
            <Image
              src={HERO_IMG}
              alt="A car on a winding road through green highland mountains in West Sumatra at golden hour"
              fill
              priority
              quality={85}
              sizes="100vw"
              className="object-cover object-center opacity-45"
            />
            {/* Light base tint — lets more of the photo show through */}
            <div className="absolute inset-0 bg-(--color-slate-900)/25" />
            {/* Left-weighted gradient sits behind the headline column so text
                stays legible while the right side of the image reads clearly. */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(15,23,42,0.68) 0%, rgba(15,23,42,0.4) 45%, rgba(15,23,42,0.08) 100%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15,23,42,0.2) 0%, rgba(15,23,42,0) 35%, rgba(15,23,42,0.55) 100%)",
              }}
            />
          </div>

          <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-6 sm:px-8 sm:py-10">
            <div className="max-w-3xl animate-rise">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-accent-bright)] backdrop-blur sm:text-xs">
                <PinIcon className="h-3.5 w-3.5" />
                Bukittinggi · West Sumatra
              </span>
              <h1
                className="mt-3 text-[1.75rem] font-bold leading-[1.08] tracking-tight sm:mt-5 sm:text-[3rem] lg:text-[3.65rem]"
                style={{ textShadow: "0 2px 20px rgba(15,23,42,0.45)" }}
              >
                <span className="text-[var(--color-accent-bright)]">
                  Explore the Minangkabau highlands
                </span>
                <span className="text-white"> on your own terms.</span>
              </h1>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-100 sm:mt-4 sm:text-lg">
                <span className="hidden sm:inline">
                  Rantau means the journey out. Clean, well-maintained cars and
                  scooters ready in Bukittinggi — self-drive, chauffeured, or two
                  wheels for the mountain roads to Harau, Maninjau, and the Sianok
                  Canyon.
                </span>
                <span className="sm:hidden">
                  Clean, well-maintained cars &amp; scooters in Bukittinggi — for
                  the roads to Harau, Maninjau &amp; Sianok Canyon.
                </span>
              </p>

              {/* Trust chips — inline, wrap-friendly; kept compact so the widget
                  stays in the fold on all sizes. */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-slate-100 sm:mt-5 sm:gap-x-6 sm:text-sm">
                {[
                  "Free city delivery",
                  "Insured · 24/7 support",
                  "Free cancellation",
                ].map((t) => (
                  <span key={t} className="inline-flex items-center gap-1.5 sm:gap-2">
                    <CheckIcon className="h-4 w-4 text-[var(--color-accent-bright)]" />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Booking widget */}
            <div
              className="mt-5 w-full max-w-4xl animate-rise sm:mt-8"
              style={{ animationDelay: "120ms" }}
            >
              <BookingWidget />
            </div>
          </div>

          {/* Scroll cue — hidden when the viewport is too short to spare the room */}
          <div className="relative hidden shrink-0 justify-center pb-4 sm:flex">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-slate-300">
              <span className="h-4 w-px bg-slate-400/60" />
              Scroll to explore the fleet
            </span>
          </div>
        </section>

        {/* ============ TRUST STRIP ============ */}
        <section aria-label="Why RantauDrive" className="border-b border-[var(--color-border)] bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px overflow-hidden px-5 py-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[var(--color-border)]">
            {trust.map((item, i) => {
              const Icon = trustIcons[item.icon];
              return (
                <Reveal
                  key={item.title}
                  delay={i * 70}
                  className="flex items-start gap-3.5 px-2 py-4 lg:px-6"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[var(--color-ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] leading-snug text-[var(--color-muted-fg)]">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ============ FLEET ============ */}
        <section id="fleet" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal className="max-w-2xl">
              <SectionKicker>The fleet</SectionKicker>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-[2.6rem]">
                Vehicles chosen for these roads
              </h2>
              <p className="mt-4 text-[var(--color-muted-fg)]">
                From an economical city automatic to a 4×4 built for the climb up
                to Harau — plus scooters that make the winding Kelok 44 a joy.
                Every vehicle is serviced, insured, and cleaned before it reaches
                you.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <a
                href="https://wa.me/6281234567890"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--color-accent-hover)]"
              >
                Ask for a quote
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fleet.map((v, i) => (
              <Reveal key={v.id} delay={(i % 3) * 80}>
                <FleetCard v={v} priority={i < 3} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============ HOW IT WORKS (dark band) ============ */}
        <section
          id="how"
          className="scroll-mt-20 bg-[var(--color-slate-900)] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-2xl">
              <SectionKicker dark>How it works</SectionKicker>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-[2.6rem]">
                Booked in minutes, on the road the same day
              </h2>
              <p className="mt-4 text-slate-300">
                No queues, no paperwork mountain. Four simple steps between you
                and the highlands.
              </p>
            </Reveal>

            <ol className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, i) => (
                <Reveal as="li" key={step.n} delay={i * 90} className="relative">
                  <div className="flex items-center gap-3">
                    <span className="font-[family-name:var(--font-heading)] text-4xl font-bold text-[var(--color-accent-bright)]">
                      {step.n}
                    </span>
                    <span className="h-px flex-1 bg-white/15" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {step.body}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ SERVICES / ADD-ONS ============ */}
        <section
          id="services"
          className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <Reveal className="lg:sticky lg:top-24">
              <SectionKicker>Services & add-ons</SectionKicker>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-[2.6rem]">
                Everything for a smooth trip
              </h2>
              <p className="mt-4 text-[var(--color-muted-fg)]">
                Rent the vehicle, then make it yours. Add a driver who knows the
                shortcuts, a child seat that&apos;s properly fitted, or full
                zero-excess cover for total peace of mind on unfamiliar roads.
              </p>
              <div className="mt-8 overflow-hidden rounded-2xl">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={DASH_IMG}
                    alt="Clean, modern car dashboard and interior view from the driver's seat"
                    fill
                    quality={75}
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {addOns.map((addon, i) => {
                const Icon = addOnIcons[addon.icon];
                return (
                  <Reveal
                    key={addon.title}
                    delay={(i % 2) * 80}
                    className="flex flex-col rounded-2xl border border-[var(--color-border)] bg-white p-5 transition-shadow duration-300 hover:shadow-[var(--shadow-md)]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-[var(--color-ink)]">
                      {addon.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--color-muted-fg)]">
                      {addon.body}
                    </p>
                    {addon.price && (
                      <p className="mt-3 text-sm font-semibold text-[var(--color-accent)]">
                        {addon.price}
                      </p>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============ COVERAGE ============ */}
        <section
          id="coverage"
          className="scroll-mt-20 border-y border-[var(--color-border)] bg-white py-20 sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
            <Reveal className="order-2 lg:order-1">
              <SectionKicker>Where we serve</SectionKicker>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-[2.6rem]">
                From Bukittinggi to every corner of Sumbar
              </h2>
              <p className="mt-4 text-[var(--color-muted-fg)]">
                We&apos;re based in Bukittinggi and deliver across West Sumatra —
                including airport meet-and-greets at Minangkabau International
                (PDG). Tell us where you are; we&apos;ll bring the vehicle to you.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {coverage.map((region) => (
                  <li
                    key={region.name}
                    className="flex items-start gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5"
                  >
                    <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                    <div>
                      <p className="text-[15px] font-semibold text-[var(--color-ink)]">
                        {region.name}
                      </p>
                      <p className="text-[13px] text-[var(--color-muted-fg)]">
                        {region.note}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-3">
                <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-muted-fg)]">
                  Popular routes
                </p>
                {routes.map((route) => (
                  <div
                    key={route.name}
                    className="flex items-center gap-3 border-b border-[var(--color-border)] pb-3 last:border-0"
                  >
                    <RoadIcon className="h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                    <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-3">
                      <span className="text-[15px] font-medium text-[var(--color-ink)]">
                        {route.name}
                      </span>
                      <span className="text-[13px] text-[var(--color-muted-fg)]">
                        {route.detail}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120} className="order-1 lg:order-2">
              <div className="relative overflow-hidden rounded-2xl shadow-[var(--shadow-lg)]">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={COVERAGE_IMG}
                    alt="Aerial view of a road winding through the lush green mountains of the West Sumatra highlands"
                    fill
                    quality={75}
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/92 p-4 backdrop-blur">
                  <div className="flex items-center gap-2 text-[var(--color-ink)]">
                    <ClockIcon className="h-5 w-5 text-[var(--color-accent)]" />
                    <p className="text-sm font-semibold">
                      Same-day delivery across Bukittinggi
                    </p>
                  </div>
                  <p className="mt-1 pl-7 text-[13px] text-[var(--color-muted-fg)]">
                    Order before noon and we&apos;ll have your ride ready that
                    afternoon.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ PRICING ============ */}
        <section
          id="pricing"
          className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24"
        >
          <Reveal className="mx-auto max-w-2xl text-center">
            <SectionKicker center>Transparent pricing</SectionKicker>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-[2.6rem]">
              One clear daily rate. No surprises.
            </h2>
            <p className="mt-4 text-[var(--color-muted-fg)]">
              What you see is what you pay. Multi-day and weekly bookings get
              better rates — just ask.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier, i) => (
              <Reveal
                key={tier.name}
                delay={i * 90}
                className={`flex flex-col rounded-2xl border p-7 ${
                  tier.highlighted
                    ? "border-[var(--color-accent)] bg-[var(--color-slate-900)] shadow-[var(--shadow-xl)]"
                    : "border-[var(--color-border)] bg-white shadow-[var(--shadow-sm)]"
                }`}
              >
                {tier.highlighted && (
                  <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--color-accent)] px-3 py-1 text-xs font-semibold text-white">
                    <StarIcon className="h-3.5 w-3.5" />
                    Most popular
                  </span>
                )}
                <h3
                  className={`text-xl font-bold ${
                    tier.highlighted ? "text-white" : "text-[var(--color-ink)]"
                  }`}
                >
                  {tier.name}
                </h3>
                <p
                  className={`mt-1 text-sm ${
                    tier.highlighted ? "text-slate-300" : "text-[var(--color-muted-fg)]"
                  }`}
                >
                  {tier.subtitle}
                </p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span
                    className={`text-sm ${
                      tier.highlighted ? "text-slate-400" : "text-[var(--color-muted-fg)]"
                    }`}
                  >
                    from
                  </span>
                  <span
                    className={`font-[family-name:var(--font-heading)] text-4xl font-bold ${
                      tier.highlighted ? "text-white" : "text-[var(--color-ink)]"
                    }`}
                  >
                    {tier.from}
                  </span>
                  <span
                    className={`text-sm ${
                      tier.highlighted ? "text-slate-400" : "text-[var(--color-muted-fg)]"
                    }`}
                  >
                    {tier.unit}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckIcon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          tier.highlighted
                            ? "text-[var(--color-accent-bright)]"
                            : "text-[var(--color-accent)]"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          tier.highlighted ? "text-slate-200" : "text-[var(--color-muted-fg)]"
                        }`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="https://wa.me/6281234567890"
                  className={`mt-7 inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-200 ${
                    tier.highlighted
                      ? "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)]"
                      : "border border-[var(--color-slate)] text-[var(--color-slate)] hover:bg-[var(--color-slate)] hover:text-white"
                  }`}
                >
                  {tier.cta}
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============ TESTIMONIALS + LOGOS ============ */}
        <section
          aria-label="What travellers say"
          className="border-y border-[var(--color-border)] bg-white py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <SectionKicker center>Loved by travellers</SectionKicker>
              <div className="mt-3 flex items-center justify-center gap-2">
                <div className="flex" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <StarIcon key={n} className="h-5 w-5 text-[var(--color-accent)]" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-[var(--color-ink)]">
                  4.9 / 5
                </span>
                <span className="text-sm text-[var(--color-muted-fg)]">
                  from 320+ trips
                </span>
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-[2.6rem]">
                Rented like it&apos;s from a local friend
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {testimonials.map((t, i) => (
                <Reveal
                  key={t.name}
                  delay={i * 90}
                  className="flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-6"
                >
                  <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, n) => (
                      <StarIcon key={n} className="h-4 w-4 text-[var(--color-accent)]" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-[var(--color-ink)]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <footer className="mt-5 border-t border-[var(--color-border)] pt-4">
                    <p className="text-sm font-semibold text-[var(--color-ink)]">
                      {t.name}
                    </p>
                    <p className="text-[13px] text-[var(--color-muted-fg)]">
                      {t.role}
                    </p>
                  </footer>
                </Reveal>
              ))}
            </div>

            {/* Partner logo marquee */}
            <div className="mt-14">
              <p className="text-center text-xs font-semibold uppercase tracking-wider text-[var(--color-muted-fg)]">
                Trusted by hotels & tour partners across Sumbar
              </p>
              <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
                <div className="marquee-track flex w-max gap-12">
                  {[...partners, ...partners].map((p, i) => (
                    <span
                      key={`${p}-${i}`}
                      className="whitespace-nowrap font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--color-border-strong)]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section
          id="faq"
          className="mx-auto max-w-4xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24"
        >
          <Reveal className="text-center">
            <SectionKicker center>Good to know</SectionKicker>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-[2.6rem]">
              Documents, deposits & the details
            </h2>
            <p className="mt-4 text-[var(--color-muted-fg)]">
              The practical stuff, answered plainly. Still unsure? Message us on
              WhatsApp — we reply fast.
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-10">
            <FaqAccordion items={faqs} />
          </Reveal>
        </section>

        {/* ============ FINAL CTA ============ */}
        <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
          <Reveal className="relative overflow-hidden rounded-3xl bg-[var(--color-slate-900)] px-6 py-14 sm:px-12 sm:py-16">
            <div
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-60"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(45,212,191,0.35), transparent)",
              }}
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Ready when you are.
                </h2>
                <p className="mt-4 text-slate-300">
                  Tell us your dates and where you&apos;re headed. We&apos;ll
                  confirm the right vehicle, a fair all-in price, and free
                  delivery in Bukittinggi — usually within the hour.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://wa.me/6281234567890"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[var(--color-accent-hover)]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Book on WhatsApp
                </a>
                <a
                  href="#fleet"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-white/10"
                >
                  Browse the fleet
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-[var(--color-border)] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-[10px] bg-[var(--color-slate)] font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                  R
                  <span className="absolute bottom-1.5 h-[3px] w-4 rounded-full bg-[var(--color-accent-bright)]" />
                </span>
                <span className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight">
                  RantauDrive
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--color-muted-fg)]">
                Self-drive cars, chauffeur trips, and scooters for exploring West
                Sumatra. Clean vehicles, transparent prices, genuine local
                knowledge.
              </p>
              <div className="mt-5 flex gap-2">
                <a
                  href="https://wa.me/6281234567890"
                  aria-label="Chat on WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-muted-fg)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
                <a
                  href="https://instagram.com"
                  aria-label="RantauDrive on Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-muted-fg)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            <FooterCol
              title="Explore"
              links={[
                { label: "The fleet", href: "#fleet" },
                { label: "How it works", href: "#how" },
                { label: "Services", href: "#services" },
                { label: "Pricing", href: "#pricing" },
                { label: "FAQ", href: "#faq" },
              ]}
            />
            <FooterCol
              title="Popular trips"
              links={[
                { label: "Harau Valley", href: "#coverage" },
                { label: "Lake Maninjau", href: "#coverage" },
                { label: "Sianok Canyon", href: "#coverage" },
                { label: "PDG airport transfer", href: "#coverage" },
              ]}
            />

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-ink)]">
                Get in touch
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[var(--color-muted-fg)]">
                <li className="flex items-start gap-2.5">
                  <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                  Jl. Ahmad Yani, Bukittinggi, Sumatera Barat 26117
                </li>
                <li className="flex items-start gap-2.5">
                  <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                  <a href="https://wa.me/6281234567890" className="hover:text-[var(--color-ink)]">
                    +62 812 3456 7890
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                  Support 24/7 · Office 7am–9pm daily
                </li>
              </ul>

              <form className="mt-5" aria-label="Newsletter signup">
                <label
                  htmlFor="newsletter"
                  className="text-sm font-medium text-[var(--color-ink)]"
                >
                  Highland travel tips, now and then
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="newsletter"
                    type="email"
                    required
                    placeholder="you@email.com"
                    className="h-11 w-full rounded-lg border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-ink)] transition-colors focus:border-[var(--color-accent)]"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[var(--color-slate)] px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--color-accent)]"
                  >
                    Join
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--color-border)] pt-6 text-[13px] text-[var(--color-muted-fg)] sm:flex-row sm:items-center">
            <p>© {2026} RantauDrive. Bukittinggi, West Sumatra.</p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-[var(--color-ink)]">
                Terms
              </a>
              <a href="#" className="hover:text-[var(--color-ink)]">
                Privacy
              </a>
              <a href="#" className="hover:text-[var(--color-ink)]">
                Rental agreement
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ---------- small server helpers ---------- */

function SectionKicker({
  children,
  dark = false,
  center = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${
        center ? "justify-center" : ""
      } ${dark ? "text-[var(--color-accent-bright)]" : "text-[var(--color-accent)]"}`}
    >
      <span
        className={`h-px w-6 ${
          dark ? "bg-[var(--color-accent-bright)]" : "bg-[var(--color-accent)]"
        }`}
      />
      {children}
    </span>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-ink)]">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-[var(--color-muted-fg)] transition-colors hover:text-[var(--color-ink)]"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
