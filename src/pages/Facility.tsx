import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '@/components/Animations';
import { BookingModal, BookingDetails } from '@/components/BookingModal';
import { Button } from '@/components/Button';
import {
  ArrowRight,
  Check,
  Clock,
  Dumbbell,
  Flame,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';

const FACILITY_VIDEO_URL =
  'https://mclinic.co.ke/wp-content/uploads/2026/02/WhatsApp-Video-2026-02-23-at-12.06.50.mp4';

const TRAINING_ZONES = [
  {
    tag: 'Zone 01',
    title: 'Main Strength & Machine Floor',
    description:
      'Spacious, bright architectural training floor lined with commercial pin-loaded and plate-loaded machines for every muscle group.',
    image: '/images/gym-floor.jpg',
    alt: 'Main strength training floor with modern machines at Nyali CrossFit & Gym',
  },
  {
    tag: 'Zone 02',
    title: 'Lower-Body & Plate-Loaded Performance',
    description:
      'Heavy-duty Pivot leg presses, calibrated weight plates, and ergonomic stations built for serious strength progression.',
    image: '/images/gym-equipment.jpg',
    alt: 'Pivot leg press and heavy plate-loaded equipment at Nyali CrossFit & Gym',
  },
  {
    tag: 'Zone 03',
    title: 'Lifting Platforms, Racks & CrossFit',
    description:
      'Dedicated Olympic lifting platforms, power racks, competition barbells, dumbbells, and open functional training lanes.',
    image: '/images/gym-racks.jpg',
    alt: 'Olympic lifting platforms, racks, and free weights at Nyali CrossFit & Gym',
  },
];

const AMENITIES = [
  {
    icon: Dumbbell,
    title: 'Commercial Pivot & Olympic Gear',
    detail: 'Maintained daily for smooth, safe heavy lifting.',
  },
  {
    icon: Flame,
    title: 'CrossFit & Functional Arena',
    detail: 'Coach-led WODs scaled for beginners and competitive athletes.',
  },
  {
    icon: Sparkles,
    title: 'Recovery Sauna Included',
    detail: 'Unwind and accelerate recovery right after your session.',
  },
  {
    icon: Users,
    title: 'Certified Floor Coaches',
    detail: 'On-hand guidance for form, programming, and progression.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean Lockers & Showers',
    detail: 'Spotless changing facilities so you can train before or after work.',
  },
  {
    icon: Clock,
    title: 'Open 7 Days a Week',
    detail: 'Early 5:00 AM starts on weekdays and full weekend access.',
  },
];

const MEMBERSHIP_HIGHLIGHTS = [
  {
    name: 'Daily Pass',
    price: 'KSh 2,000',
    cadence: 'Per session',
    features: ['Full Gym Floor Access', 'CrossFit Class Entry', 'Sauna Access'],
    featured: false,
  },
  {
    name: 'Monthly Membership',
    price: 'KSh 12,900',
    cadence: 'Per month',
    features: ['Unlimited Gym Access', 'All CrossFit & Group Classes', 'Sauna Access Included'],
    featured: true,
  },
  {
    name: 'Annual Membership',
    price: 'KSh 110,000',
    cadence: '12 months • Best Value',
    features: ['12 Months Unlimited Access', 'All CrossFit & Group Classes', 'Sauna & Priority Support'],
    featured: false,
  },
];

export default function Facility() {
  const [selectedPlan, setSelectedPlan] = useState<BookingDetails | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleBooking = (title: string, subtitle: string) => {
    setSelectedPlan({
      title,
      subtitle,
      type: 'Membership',
    });
    setIsModalOpen(true);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const next = !isMuted;
    videoRef.current.muted = next;
    setIsMuted(next);
  };

  return (
    <div className="min-h-screen bg-brand-black text-white">
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        bookingDetails={selectedPlan}
      />

      {/* Hero Header + Landscape Video Tour */}
      <section className="relative bg-brand-charcoal border-b border-white/10 pt-10 pb-16 md:pt-14 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-accent mb-3"
              >
                <MapPin className="h-4 w-4" />
                Promenade Mall, Links Rd • Nyali, Mombasa
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="text-5xl sm:text-7xl md:text-8xl font-heading text-white leading-[0.9] tracking-wide"
              >
                Our <span className="text-brand-accent">Facility</span>
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="max-w-md lg:text-right"
            >
              <p className="text-gray-300 text-base sm:text-lg font-light leading-relaxed mb-5">
                Step inside Mombasa&apos;s premier strength, conditioning, and CrossFit training floor — built for discipline, resilience, and real progress.
              </p>
              <div className="flex flex-wrap lg:justify-end gap-3">
                <Button
                  size="md"
                  onClick={() => handleBooking('Facility Tour & Trial', 'Promenade Mall, Links Rd')}
                >
                  Book a Tour
                </Button>
                <Link to="/pricing">
                  <Button variant="outline" size="md">
                    View Pricing
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Full-Width 16:9 Landscape Video Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.6 }}
            className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-brand-accent z-20" />
            <video
              ref={videoRef}
              src={FACILITY_VIDEO_URL}
              poster="/images/gym-floor.jpg"
              controls
              autoPlay
              muted
              loop
              playsInline
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain bg-black"
            >
              Your browser does not support the video tag.
            </video>

            {/* Quick Mute/Unmute Pill */}
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              className="absolute top-4 right-4 z-20 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/65 hover:bg-brand-accent text-white hover:text-brand-black text-xs font-bold uppercase tracking-wider backdrop-blur-md border border-white/15 transition-colors cursor-pointer"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-4 w-4" />
                  <span className="hidden sm:inline">Sound Off</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" />
                  <span className="hidden sm:inline">Sound On</span>
                </>
              )}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Mission & Culture */}
      <section className="py-20 md:py-24 bg-brand-black border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <ScrollReveal>
                <span className="text-brand-accent text-xs font-bold uppercase tracking-widest block mb-3">
                  Who We Are
                </span>
                <h2 className="text-4xl md:text-6xl font-heading text-white mb-6 tracking-wide">
                  Built for Every <span className="text-brand-accent">Level</span>
                </h2>
                <div className="space-y-5 text-gray-300 text-base sm:text-lg leading-relaxed font-light">
                  <p>
                    At Nyali CrossFit &amp; Gym, our mission is to build a stronger, healthier community through high-performance training, premium facilities, and an environment that inspires consistency and growth.
                  </p>
                  <p>
                    We provide commercial-grade equipment, expert coaching, and a motivating atmosphere where beginners feel welcome and experienced athletes feel challenged. Every square metre is laid out to help you move better, train smarter, and unlock your full potential — physically and mentally.
                  </p>
                </div>
                <div className="mt-8 border-l-4 border-brand-accent pl-6 py-1">
                  <p className="font-heading text-2xl sm:text-3xl text-white tracking-wide">
                    We are more than a gym.
                  </p>
                  <p className="text-brand-accent font-bold uppercase tracking-widest text-xs sm:text-sm mt-1">
                    We are a culture of discipline, resilience, and progress.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5">
              <ScrollReveal delay={0.12}>
                <div className="bg-brand-charcoal border border-white/10 rounded-xl p-6 sm:p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-6 pb-6 border-b border-white/10">
                    <div>
                      <div className="text-4xl sm:text-5xl font-heading text-white">250+</div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest mt-1 font-semibold">
                        Active Members
                      </p>
                    </div>
                    <div>
                      <div className="text-4xl sm:text-5xl font-heading text-brand-accent">50+</div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest mt-1 font-semibold">
                        Classes Weekly
                      </p>
                    </div>
                    <div>
                      <div className="text-4xl sm:text-5xl font-heading text-white">12</div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest mt-1 font-semibold">
                        Expert Coaches
                      </p>
                    </div>
                    <div>
                      <div className="text-4xl sm:text-5xl font-heading text-brand-accent">7 Days</div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest mt-1 font-semibold">
                        Weekly Access
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading text-xl text-white tracking-wider mb-3 flex items-center gap-2">
                      <Clock className="h-5 w-5 text-brand-accent" />
                      Opening Hours
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-300">
                      <li className="flex justify-between">
                        <span className="text-gray-400">Monday – Friday</span>
                        <span className="font-semibold text-white">05:00 – 22:00</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Saturday</span>
                        <span className="font-semibold text-white">06:00 – 18:00</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Sunday</span>
                        <span className="font-semibold text-white">09:00 – 16:00</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Training Zones Gallery */}
      <section className="py-20 md:py-24 bg-brand-charcoal/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
              <div>
                <span className="text-brand-accent text-xs font-bold uppercase tracking-widest block mb-2">
                  Explore The Space
                </span>
                <h2 className="text-4xl md:text-6xl font-heading text-white tracking-wide">
                  Training <span className="text-brand-accent">Zones</span>
                </h2>
              </div>
              <p className="text-gray-400 max-w-md text-sm sm:text-base">
                Every zone is intentionally organized for smooth flow, heavy lifting safety, and uninterrupted workouts.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {TRAINING_ZONES.map((zone, idx) => (
              <ScrollReveal key={zone.title} delay={idx * 0.08}>
                <article className="bg-brand-charcoal border border-white/10 rounded-xl overflow-hidden hover:border-brand-accent/60 transition-colors duration-300 h-full flex flex-col group">
                  <div className="relative aspect-video bg-black overflow-hidden">
                    <img
                      src={zone.image}
                      alt={zone.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 bg-brand-black/85 border border-white/15 text-brand-accent text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-sm">
                      {zone.tag}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-2xl font-heading text-white tracking-wide mb-2">
                      {zone.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {zone.description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {/* Amenities Grid */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AMENITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={idx * 0.05}>
                  <div className="bg-brand-black border border-white/10 rounded-xl p-6 flex items-start gap-4 h-full">
                    <div className="p-3 rounded-lg bg-brand-charcoal border border-white/10 text-brand-accent shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl text-white tracking-wide mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Membership Access */}
      <section className="py-20 md:py-24 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-14">
              <span className="text-brand-accent text-xs font-bold uppercase tracking-widest block mb-2">
                Start Training Today
              </span>
              <h2 className="text-4xl md:text-6xl font-heading text-white mb-4 tracking-wide">
                Membership <span className="text-brand-accent">Options</span>
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
                All memberships include full access to the gym floor, CrossFit classes, and recovery sauna.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {MEMBERSHIP_HIGHLIGHTS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl border-2 flex flex-col p-8 transition-colors duration-300 ${
                  plan.featured
                    ? 'bg-brand-charcoal border-brand-accent shadow-[0_0_40px_rgba(236,33,39,0.15)]'
                    : 'bg-brand-charcoal/50 border-white/15 hover:border-white/40'
                }`}
              >
                <div className="mb-6">
                  {plan.featured && (
                    <span className="inline-block bg-brand-accent text-brand-black text-xs font-bold uppercase tracking-widest px-3 py-1 mb-3 rounded-sm">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-3xl font-heading text-white tracking-wide">
                    {plan.name}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-sans font-bold text-white">
                      {plan.price}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mt-1 font-semibold">
                    {plan.cadence}
                  </p>
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-gray-200">
                      <Check className="h-4 w-4 text-brand-accent shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.featured ? 'primary' : 'outline'}
                  size="md"
                  onClick={() => handleBooking(plan.name, `${plan.price} (${plan.cadence})`)}
                  className="w-full"
                >
                  Enquire Now
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-300 hover:text-brand-accent transition-colors border-b border-white/20 hover:border-brand-accent pb-1"
            >
              See Weekly, Quarterly, 6-Month &amp; Corporate Plans
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
