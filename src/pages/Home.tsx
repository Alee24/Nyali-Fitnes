import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Flame, MapPin, Trophy, Users } from 'lucide-react';
import { ScrollReveal, CountUp } from '@/components/Animations';
import { HeroSlideshow, Slide } from '@/components/HeroSlideshow';

// Add more photos here (put files in public/images) and the slideshow will cycle through them.
const HERO_SLIDES: Slide[] = [
  { src: '/images/gym-floor.jpg', alt: 'Upgraded main strength floor at Nyali CrossFit & Gym' },
  { src: '/images/gym-equipment.jpg', alt: 'Pivot leg press and plate-loaded equipment at Nyali CrossFit & Gym' },
  { src: '/images/gym-racks.jpg', alt: 'Olympic lifting platforms, power racks, and machines at Nyali CrossFit & Gym' },
];

const STATS = [
  { label: 'Active Members', value: 250, suffix: '+' },
  { label: 'Expert Coaches', value: 12, suffix: '' },
  { label: 'Classes Weekly', value: 50, suffix: '+' },
  { label: 'Years Strong', value: 2, suffix: '' },
];

const PILLARS = [
  {
    index: '01',
    icon: Trophy,
    title: 'Expert Coaching',
    desc: 'Certified coaches guide every movement to ensure proper technique, safety, and measurable progress.',
    image: 'https://mclinic.co.ke/wp-content/uploads/2026/03/WhatsApp-Image-2026-02-28-at-15.05.03.jpeg',
  },
  {
    index: '02',
    icon: Users,
    title: 'Community Support',
    desc: 'Train alongside a focused, welcoming community that shows up, pushes hard, and celebrates every milestone.',
    image: 'https://mclinic.co.ke/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-26-at-09.05.17.jpeg',
  },
  {
    index: '03',
    icon: Flame,
    title: 'Results Driven',
    desc: 'Structured programming and commercial-grade equipment designed to build real strength, endurance, and resilience.',
    image: 'https://mclinic.co.ke/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-01-at-16.05.50.jpeg',
  },
];

const PROGRAMS = [
  {
    tag: 'High Intensity',
    title: 'CrossFit Group',
    desc: 'Coach-led functional workouts combining strength, conditioning, and skill work scaled for every level.',
    image: 'https://mclinic.co.ke/wp-content/uploads/2026/03/WhatsApp-Image-2026-03-01-at-11.23.29.jpeg',
    to: '/crossfit',
  },
  {
    tag: 'Upgraded Floor',
    title: 'Strength & Open Gym',
    desc: 'Train at your own pace on commercial Pivot machines, Olympic lifting platforms, racks, and free weights.',
    image: '/images/gym-equipment.jpg',
    to: '/facility',
  },
  {
    tag: 'Tribe & Recovery',
    title: 'Community & Sauna',
    desc: 'Show up with a dedicated training community and recharge in our recovery sauna right after your session.',
    image: '/images/gym-racks.jpg',
    to: '/schedule',
  },
];

const TESTIMONIALS = [
  {
    name: 'Bina.',
    role: 'Member since 2023',
    quote:
      'I found a community that supports me every single day. The coaching here is unmatched and the atmosphere is electric.',
    image: '/images/testimonials/member1.jpeg',
  },
  {
    name: 'Dhrupita.',
    role: 'Fitness enthusiast',
    quote:
      'Nyali CrossFit & Gym took my training to the next level. The programming is intelligent, challenging, and scalable. I love every session.',
    image: '/images/testimonials/member2.jpeg',
  },
  {
    name: 'Swaleh.',
    role: 'Kenyan Swimmer',
    quote:
      'Training at Nyali CrossFit has played a huge role in helping me grow as a Kenyan swimmer — giving me the high-performance environment I need to be the best I can be.',
    image: '/images/testimonials/member3.jpeg',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-obsidian text-white overflow-hidden">
      {/* Architectural Hero — Matte Obsidian Header + Full-Visibility Auto-Rotating Slideshow */}
      <section className="relative bg-brand-obsidian border-b border-white/10">
        {/* Top Architectural Typography Band (inspired by the Upgraded NCG poster) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 md:pt-12 md:pb-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-sans font-black text-base sm:text-lg tracking-[0.22em] text-white uppercase">
                  NCG
                </span>
                <span className="h-[1px] w-8 bg-brand-oak" />
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-brand-oak">
                  <MapPin className="h-3.5 w-3.5" />
                  Promenade Mall • Nyali
                </span>
              </div>

              <h1 className="font-sans font-extrabold uppercase text-white text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] leading-[1.02] tracking-[-0.02em]">
                Welcome to
                <span className="block">The Upgraded NCG</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="flex flex-col lg:items-end gap-4 max-w-lg"
            >
              <p className="text-sm sm:text-base text-gray-400 font-normal leading-relaxed lg:text-right">
                Architectural training floor, commercial Pivot equipment, Olympic platforms, CrossFit &amp; recovery sauna.
              </p>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
                <Link
                  to="/pricing"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-white text-brand-obsidian hover:bg-brand-oak hover:text-brand-obsidian font-sans font-bold text-xs sm:text-sm uppercase tracking-[0.16em] px-6 py-3.5 rounded-sm transition-colors duration-200"
                >
                  View Memberships
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/facility"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-white/25 text-white hover:border-white hover:bg-white/5 font-sans font-semibold text-xs sm:text-sm uppercase tracking-[0.16em] px-6 py-3.5 rounded-sm transition-colors duration-200"
                >
                  Facility Tour
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Architectural LED Light Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[1px] w-full bg-gradient-to-r from-white/70 via-white/20 to-transparent shadow-[0_0_16px_rgba(255,255,255,0.45)]" />
        </div>

        {/* Full-Visibility 16:9 Auto-Rotating Slideshow — All 4 Corners Visible */}
        <div className="bg-brand-obsidian py-4 sm:py-6">
          <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
            <HeroSlideshow
              slides={HERO_SLIDES}
              className="mx-auto w-full aspect-[16/9] max-h-[calc(100svh-140px)] max-w-[calc((100svh-140px)*16/9)] sm:rounded-lg border-y sm:border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
            />
          </div>
        </div>
      </section>

      {/* Architectural Stats Strip */}
      <section className="py-16 md:py-20 bg-brand-obsidian border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10 border border-white/10 bg-brand-surface rounded-lg overflow-hidden">
            {STATS.map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 0.08} className="p-6 sm:p-8 text-center">
                <div className="text-4xl sm:text-5xl font-sans font-extrabold text-white tracking-tight mb-2">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-brand-oak uppercase tracking-[0.2em] text-[11px] font-bold">
                  {stat.label}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Membership Spotlight */}
      <section className="py-16 md:py-24 bg-brand-obsidian border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative bg-brand-surface border border-white/15 rounded-xl p-8 md:p-12 lg:p-14 overflow-hidden">
              {/* Warm Oak Architectural Top Accent + Subtle LED Glow */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-oak via-white/80 to-transparent" />
              <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-brand-oak/10 blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-oak mb-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-oak" />
                    Best Value Membership
                  </div>
                  <h2 className="font-sans font-extrabold uppercase text-white text-3xl sm:text-5xl tracking-[-0.02em] leading-[1.05] mb-4">
                    Annual All-Access
                  </h2>
                  <p className="text-gray-300 text-base sm:text-lg font-light leading-relaxed">
                    Commit to a full year in the upgraded space for{' '}
                    <strong className="text-white font-semibold">KSh 110,000</strong> — unlimited gym floor access, CrossFit group classes, and recovery sauna included every day.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                  <Link
                    to="/pricing"
                    className="inline-flex items-center justify-center gap-2 bg-white text-brand-obsidian hover:bg-brand-oak font-sans font-bold text-sm uppercase tracking-[0.16em] px-8 py-4 rounded-sm transition-colors duration-200"
                  >
                    See All Plans
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <span className="text-center text-xs text-gray-400 tracking-wider uppercase">
                    Monthly from KSh 12,900 • Daily KSh 2,000
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose The Upgraded NCG */}
      <section className="py-20 md:py-28 bg-brand-obsidian border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
              <div>
                <span className="text-brand-oak text-xs font-bold uppercase tracking-[0.22em] block mb-3">
                  The NCG Standard
                </span>
                <h2 className="font-sans font-extrabold uppercase text-white text-3xl sm:text-5xl tracking-[-0.02em]">
                  Built For Discipline
                </h2>
              </div>
              <p className="text-gray-400 max-w-md text-sm sm:text-base font-light">
                Every detail — from lighting and layout to coaching and programming — is crafted to elevate how you train.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {PILLARS.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={index * 0.1}>
                  <article className="group bg-brand-surface border border-white/10 hover:border-brand-oak/60 rounded-xl overflow-hidden transition-colors duration-300 h-full flex flex-col">
                    <div className="relative h-56 overflow-hidden bg-brand-obsidian">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-surface via-brand-surface/20 to-transparent" />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="px-2.5 py-1 text-[11px] font-bold tracking-[0.18em] uppercase bg-brand-obsidian/80 text-brand-oak border border-white/10 rounded-sm backdrop-blur-sm">
                          {item.index}
                        </span>
                      </div>
                    </div>

                    <div className="p-7 flex flex-col flex-grow">
                      <div className="h-11 w-11 rounded-lg bg-brand-obsidian border border-white/10 flex items-center justify-center text-brand-oak mb-5 group-hover:border-brand-oak/50 transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-sans font-extrabold uppercase text-white text-xl tracking-wide mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-20 md:py-28 bg-brand-surface/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
              <div>
                <span className="text-brand-oak text-xs font-bold uppercase tracking-[0.22em] block mb-3">
                  Training Disciplines
                </span>
                <h2 className="font-sans font-extrabold uppercase text-white text-3xl sm:text-5xl tracking-[-0.02em]">
                  Find Your Focus
                </h2>
              </div>
              <Link
                to="/schedule"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-white hover:text-brand-oak transition-colors self-start md:self-auto"
              >
                Full Class Schedule
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {PROGRAMS.map((program, idx) => (
              <ScrollReveal key={program.title} delay={idx * 0.1}>
                <Link
                  to={program.to}
                  className="group relative flex flex-col justify-end h-[440px] rounded-xl overflow-hidden bg-brand-obsidian border border-white/10 hover:border-white/30 transition-all duration-300"
                >
                  <img
                    src={program.image}
                    alt={program.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian via-brand-obsidian/60 to-transparent" />

                  <div className="relative z-10 p-7">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-brand-oak mb-2">
                      {program.tag}
                    </span>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="font-sans font-extrabold uppercase text-white text-2xl tracking-wide">
                        {program.title}
                      </h3>
                      <ArrowUpRight className="h-5 w-5 text-white/70 group-hover:text-brand-oak group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed font-normal">
                      {program.desc}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Member Stories */}
      <section className="py-20 md:py-28 bg-brand-obsidian border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-brand-oak text-xs font-bold uppercase tracking-[0.22em] block mb-3">
                Community Voices
              </span>
              <h2 className="font-sans font-extrabold uppercase text-white text-3xl sm:text-5xl tracking-[-0.02em]">
                Member Stories
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((testimonial, idx) => (
              <ScrollReveal key={testimonial.name} delay={idx * 0.1} className="h-full">
                <div className="bg-brand-surface border border-white/10 hover:border-brand-oak/40 rounded-xl p-8 transition-colors h-full flex flex-col justify-between">
                  <div>
                    <div className="h-[2px] w-10 bg-brand-oak mb-6" />
                    <p className="text-gray-200 text-base leading-relaxed font-light mb-8">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      loading="lazy"
                      className="w-12 h-12 rounded-full border border-brand-oak/60 object-cover"
                    />
                    <div>
                      <h4 className="font-sans font-bold uppercase text-white text-sm tracking-wider">
                        {testimonial.name}
                      </h4>
                      <p className="text-brand-oak text-[11px] uppercase tracking-[0.16em] font-semibold mt-0.5">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Closing CTA */}
      <section className="py-24 md:py-32 bg-brand-surface relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-white/70 to-transparent shadow-[0_0_24px_rgba(255,255,255,0.6)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-oak/[0.06] via-transparent to-brand-obsidian pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <ScrollReveal>
            <span className="inline-block font-sans font-black text-xs tracking-[0.28em] text-brand-oak uppercase mb-5">
              NCG • Promenade Mall, Links Rd
            </span>
            <h2 className="font-sans font-extrabold uppercase text-white text-4xl sm:text-6xl md:text-7xl tracking-[-0.02em] leading-[1.02] mb-6">
              Ready To Train In The Upgraded Space?
            </h2>
            <p className="text-gray-300 text-base sm:text-lg font-light max-w-xl mx-auto mb-10 leading-relaxed">
              Visit the gym floor, meet our coaches, and experience your first session on us. Open Monday to Sunday.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  window.open(
                    'https://nyalicrossfit.wodify.com/OnlineSalesPage/Main?q=Classes%7cOnlineMembershipId%3d249561%26LocationId%3d10746%26ProgramId%3d114395%26IsToViewScheduleOnly%3dTrue',
                    '_blank',
                    'noopener,noreferrer'
                  )
                }
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-brand-obsidian hover:bg-brand-oak font-sans font-bold text-xs sm:text-sm uppercase tracking-[0.18em] px-10 py-4 rounded-sm transition-colors duration-200 cursor-pointer"
              >
                Book a Free Trial
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="https://wa.me/254743040404"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/25 text-white hover:border-white hover:bg-white/5 font-sans font-semibold text-xs sm:text-sm uppercase tracking-[0.18em] px-10 py-4 rounded-sm transition-colors duration-200"
              >
                WhatsApp Us
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
