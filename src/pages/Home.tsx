import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { CardStack } from '@/components/ui/card-stack';
import { ShineBorder } from '@/components/ui/shine-border';
import { Button } from '@/components/ui/button';
import { GlareCard } from '@/components/ui/glare-card';
import ScrollFloat from '@/components/ui/scroll-float';
import LogoLoop from '@/components/ui/logo-loop';
import ShinyText from '@/components/ui/shiny-text';
import MotionButton from '@/components/ui/motion-button';

const servicesData = [
  {
    title: 'High-End Design',
    description: 'We maken geen templates. Elke website is een op maat gemaakt digitaal meesterwerk ontworpen om uw merk exact te weerspiegelen.',
    icon: '✨'
  },
  {
    title: 'Conversiegericht',
    description: 'Design is meer dan esthetiek. Onze interfaces zijn psychologisch ontworpen om bezoekers om te zetten in loyale klanten.',
    icon: '🎯'
  },
  {
    title: 'Mobile Perfection',
    description: 'Omdat 70% van uw verkeer mobiel is, bouwen wij mobile-first. Vloeiende, app-achtige ervaringen op elk schermformaat.',
    icon: '📱'
  },
  {
    title: 'Blazing Fast',
    description: 'Geavanceerde technologieën zoals React en Next.js zorgen voor laadtijden onder de seconde. Snelheid is SEO en UX.',
    icon: '⚡'
  }
];

const portfolioItems = [
  {
    id: 1,
    title: "Ambachtelijk Brood & Banket",
    description: "Concept: een warme, authentieke e-commerce ervaring voor een lokale bakkerij.",
    imageSrc: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2972&auto=format&fit=crop",
    href: "#",
  },
  {
    id: 2,
    title: "Fine Dining Restaurant",
    description: "Concept: een elegante reserveringswebsite met focus op visuele storytelling.",
    imageSrc: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2874&auto=format&fit=crop",
    href: "#",
  },
  {
    id: 3,
    title: "Boutique Kapsalon",
    description: "Concept: een stijlvolle online portfolio met geïntegreerd boekingssysteem.",
    imageSrc: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2874&auto=format&fit=crop",
    href: "#",
  },
  {
    id: 4,
    title: "High-End Fitness Club",
    description: "Concept: een energieke, conversiegerichte landingspagina voor ledenwerving.",
    imageSrc: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2940&auto=format&fit=crop",
    href: "#",
  },
  {
    id: 5,
    title: "Lokale Concept Store",
    description: "Concept: een minimalistische webshop die de merkidentiteit online doortrekt.",
    imageSrc: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2940&auto=format&fit=crop",
    href: "#",
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Intake & Strategie',
    description: 'We luisteren naar uw doelen, analyseren uw markt en stellen een heldere digitale strategie op maat op.',
  },
  {
    step: '02',
    title: 'Design & Concept',
    description: 'Onze designers ontwerpen een uniek concept dat uw merk weerspiegelt en conversiepunten strategisch plaatst.',
  },
  {
    step: '03',
    title: 'Ontwikkeling',
    description: 'We bouwen uw website met de nieuwste technologie: razendsnel, SEO-geoptimaliseerd en volledig responsief.',
  },
  {
    step: '04',
    title: 'Launch & Groei',
    description: 'Na een grondige test lanceren we samen. Wij blijven u begeleiden met updates en groeistrategie.',
  },
];

const testimonialsData = [
  {
    name: 'Thomas V.',
    role: 'Eigenaar, Bakkerij De Molen',
    quote: 'Vertex Studios heeft onze online aanwezigheid volledig getransformeerd. Binnen twee maanden na de lancering steeg ons online verkeer met 180%. Absolute aanraders!',
    rating: 5,
  },
  {
    name: 'Sarah K.',
    role: 'Directeur, Studio Luxe',
    quote: 'Professioneel, snel en echt betrokken. Ze dachten actief mee over onze strategie en leverden een website die veel beter converteert dan onze vorige.',
    rating: 5,
  },
  {
    name: 'Marco B.',
    role: 'Oprichter, FitClub Amsterdam',
    quote: 'De samenwerking verliep vlekkeloos. Het resultaat overtreft alle verwachtingen — onze nieuwe website genereert nu dagelijks nieuwe ledenregistraties.',
    rating: 5,
  },
];

const packagesData = [
  {
    name: 'Launch',
    price: '€ 1.950',
    priceNote: 'eenmalig',
    description: 'Perfect voor startende bedrijven die online willen groeien.',
    features: [
      'Op maat ontworpen website (5 pagina\'s)',
      'Mobile-first & responsive design',
      'Basis SEO-optimalisatie',
      'Contactformulier & Google Maps',
      'Gratis domein & hosting setup',
      '3 maanden gratis support',
    ],
    cta: 'Start met Launch',
    featured: false,
  },
  {
    name: 'Business',
    price: '€ 3.500',
    priceNote: 'eenmalig',
    description: 'Voor bedrijven die maximaal impact willen maken.',
    features: [
      'Alles in Launch, plus:',
      'Volledig custom design & animaties',
      'Tot 15 pagina\'s content',
      'Geavanceerde SEO & performance',
      'CRM-integratie & automatisering',
      'Copywriting ondersteuning',
      '6 maanden gratis support',
    ],
    cta: 'Start met Business',
    featured: true,
  },
  {
    name: 'Groei',
    price: '€ 650',
    priceNote: 'per maand',
    description: 'Doorlopende groei met maandelijkse updates en marketing.',
    features: [
      'Business website inbegrepen',
      'Maandelijkse content updates',
      'SEO monitoring & rapportage',
      'E-mail marketing campagnes',
      'A/B testing & conversie-optimalisatie',
      'Prioriteit support 7 dagen/week',
    ],
    cta: 'Start met Groei',
    featured: false,
  },
];

const clientLogos = [
  { node: <span className="text-white/60 font-semibold tracking-widest text-sm uppercase">De Molen</span>, title: 'De Molen', ariaLabel: 'De Molen' },
  { node: <span className="text-white/60 font-semibold tracking-widest text-sm uppercase">Studio Luxe</span>, title: 'Studio Luxe', ariaLabel: 'Studio Luxe' },
  { node: <span className="text-white/60 font-semibold tracking-widest text-sm uppercase">FitClub</span>, title: 'FitClub', ariaLabel: 'FitClub' },
  { node: <span className="text-white/60 font-semibold tracking-widest text-sm uppercase">Atelier Noord</span>, title: 'Atelier Noord', ariaLabel: 'Atelier Noord' },
  { node: <span className="text-white/60 font-semibold tracking-widest text-sm uppercase">Maison Belle</span>, title: 'Maison Belle', ariaLabel: 'Maison Belle' },
  { node: <span className="text-white/60 font-semibold tracking-widest text-sm uppercase">Viva Concepts</span>, title: 'Viva Concepts', ariaLabel: 'Viva Concepts' },
  { node: <span className="text-white/60 font-semibold tracking-widest text-sm uppercase">Zenith Media</span>, title: 'Zenith Media', ariaLabel: 'Zenith Media' },
  { node: <span className="text-white/60 font-semibold tracking-widest text-sm uppercase">Craft & Co.</span>, title: 'Craft & Co.', ariaLabel: 'Craft & Co.' },
];

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    const res = await fetch('https://formspree.io/f/mpqypdrl', {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    });
    setIsSubmitting(false);
    if (res.ok) {
      setIsSubmitted(true);
      form.reset();
    }
  };

  return (
    <>
      {/* ── HERO ── */}
      <section id="home" className="relative w-full z-10 flex flex-col items-center justify-center min-h-[90vh]">
        <div className="relative z-10 flex flex-col items-center justify-center gap-6 px-4 text-center">

          {/* Rating badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-neutral-300"
          >
            <span className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
              ))}
            </span>
            <span>4.9 gemiddelde beoordeling · 30+ tevreden klanten</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            <ShinyText
              text="Meer Klanten."
              speed={4}
              color="#d4d4d4"
              shineColor="#ffffff"
              spread={100}
            />
            <br />
            <ShinyText
              text="Meer Omzet."
              speed={4}
              color="#a3a3a3"
              shineColor="#ffffff"
              spread={100}
            />
          </h1>

          <p className="text-lg text-neutral-400 max-w-xl">
            Wij bouwen high-end websites die uw bedrijf laten groeien — niet alleen mooi, maar meetbaar effectief.
          </p>

          <MotionButton
            label="Start uw project"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          />
        </div>
      </section>

      {/* ── TRUSTED BY ── */}
      <section className="relative z-10 py-14 w-full">
        <p className="text-center text-xs uppercase tracking-widest text-neutral-500 mb-8 font-medium">
          Vertrouwd door bedrijven die willen groeien
        </p>
        <LogoLoop
          logos={clientLogos}
          speed={60}
          logoHeight={32}
          gap={80}
          pauseOnHover
          fadeOut
          fadeOutColor="#080808"
          ariaLabel="Onze klanten"
        />
      </section>

      {/* ── DIENSTEN ── */}
      <section id="diensten" className="py-24 md:py-32 container mx-auto px-4 relative z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center mb-20 flex flex-col items-center">
          <div className="mb-6">
            <ScrollFloat
              containerClassName="text-4xl md:text-5xl font-bold tracking-tight"
              textClassName=""
              animationDuration={1}
              stagger={0.04}
            >
              Digitale Uitmuntendheid
            </ScrollFloat>
          </div>
          <p className="text-lg text-neutral-400">
            Wij leveren geen standaardoplossingen. U krijgt het niveau van een top tier agency,
            toegankelijk gemaakt voor ambitieuze lokale bedrijven.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {servicesData.map((service, index) => (
            <div key={index} className="group h-56">
              <GlareCard className="relative bg-neutral-900/60 h-full cursor-default">
                {/* Icon + Title: centered on desktop, floats to top-left on hover */}
                <div
                  className="
                    absolute left-1/2 top-1/2
                    -translate-x-1/2 -translate-y-1/2
                    md:group-hover:-translate-x-0 md:group-hover:-translate-y-0
                    md:group-hover:left-8 md:group-hover:top-8
                    max-md:left-8 max-md:top-8 max-md:translate-x-0 max-md:-translate-y-0
                    flex items-center gap-4
                    transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                    will-change-transform
                    whitespace-nowrap
                  "
                >
                  <span className="text-4xl">{service.icon}</span>
                  <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                </div>
                {/* Description: always visible on mobile, hover-reveal on desktop */}
                <div
                  className="
                    absolute bottom-0 left-0 right-0 p-8
                    max-md:opacity-100 max-md:translate-y-0
                    opacity-0 translate-y-6
                    md:group-hover:opacity-100 md:group-hover:translate-y-0
                    transition-all duration-500 delay-150 ease-out
                    will-change-transform
                  "
                >
                  <p className="text-neutral-400 leading-relaxed text-sm md:text-base">
                    {service.description}
                  </p>
                </div>
              </GlareCard>
            </div>
          ))}
        </div>
      </section>

      {/* ── WERKWIJZE ── */}
      <section id="werkwijze" className="py-24 md:py-32 container mx-auto px-4 relative z-10">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center mb-20 flex flex-col items-center">
          <div className="mb-6">
            <ScrollFloat
              containerClassName="text-4xl md:text-5xl font-bold tracking-tight"
              stagger={0.04}
            >
              Hoe Wij Werken
            </ScrollFloat>
          </div>
          <p className="text-lg text-neutral-400">
            Een transparant en bewezen proces — van eerste gesprek tot live website die resultaten levert.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative bg-neutral-900/50 border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-colors"
            >
              <span className="text-5xl font-black text-white/5 absolute top-6 right-8 select-none leading-none">
                {step.step}
              </span>
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm font-bold text-white/60 mb-6">
                {step.step}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-neutral-400 leading-relaxed text-sm">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section id="portfolio" className="relative z-10 py-24 w-full flex flex-col items-center justify-center">
        <div className="container mx-auto px-4 flex flex-col items-center">
          <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center">
            <div className="mb-4">
              <ScrollFloat
                containerClassName="text-4xl md:text-5xl font-bold tracking-tight"
                stagger={0.05}
              >
                Design Concepten
              </ScrollFloat>
            </div>
            <p className="text-lg text-neutral-400">
              Stijlvoorbeelden van hoe wij uw branche aanpakken. Uw project krijgt een even unieke behandeling.
            </p>
          </div>

          <div className="w-full max-w-5xl">
            <CardStack
              items={portfolioItems}
              initialIndex={0}
              autoAdvance
              intervalMs={3500}
              pauseOnHover
              showDots
            />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="reviews" className="py-24 md:py-32 container mx-auto px-4 relative z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center mb-20 flex flex-col items-center">
          <div className="mb-4">
            <ScrollFloat
              containerClassName="text-4xl md:text-5xl font-bold tracking-tight"
              stagger={0.04}
            >
              Wat Klanten Zeggen
            </ScrollFloat>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <span className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </span>
            <span className="text-neutral-400 text-sm">4.9 / 5 gemiddeld</span>
          </div>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="flex flex-col bg-neutral-900/50 border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-colors"
            >
              <div className="flex gap-0.5 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-neutral-300 leading-relaxed text-sm flex-1 mb-8">
                "{t.quote}"
              </p>
              <div>
                <p className="text-white font-semibold text-sm">{t.name}</p>
                <p className="text-neutral-500 text-xs mt-0.5">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── PAKKETTEN ── */}
      <section id="pakketten" className="py-24 md:py-32 container mx-auto px-4 relative z-10">
        <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-purple-500/5 rounded-full blur-[140px] -z-10 pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center mb-20 flex flex-col items-center">
          <div className="mb-6">
            <ScrollFloat
              containerClassName="text-4xl md:text-5xl font-bold tracking-tight"
              stagger={0.04}
            >
              Transparante Prijzen
            </ScrollFloat>
          </div>
          <p className="text-lg text-neutral-400">
            Geen verrassingen. Vaste prijzen, duidelijke afspraken, meetbare resultaten.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {packagesData.map((pkg, index) => {
            if (pkg.featured) {
              return (
                <ShineBorder
                  key={index}
                  borderRadius={24}
                  borderWidth={1.5}
                  className="w-full text-left p-0 bg-neutral-950 dark:bg-neutral-950"
                  color={["#a855f7", "#3b82f6", "#0ea5e9"]}
                >
                  <div className="flex flex-col h-full p-8 relative overflow-hidden rounded-[24px]">
                    <div className="absolute top-4 right-4 bg-white/10 text-white text-xs font-semibold px-3 py-1 rounded-full border border-white/10">
                      Meest gekozen
                    </div>
                    <div className="mb-6">
                      <p className="text-sm font-medium text-neutral-400 mb-1">{pkg.name}</p>
                      <p className="text-4xl font-black text-white">{pkg.price}</p>
                      <p className="text-xs text-neutral-500 mt-1">{pkg.priceNote}</p>
                    </div>
                    <p className="text-neutral-400 text-sm mb-8 leading-relaxed">{pkg.description}</p>
                    <ul className="space-y-3 flex-1 mb-8">
                      {pkg.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-neutral-300">
                          <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                      className="w-full bg-white text-black font-semibold py-3 rounded-xl text-sm hover:bg-neutral-200 transition-colors"
                    >
                      {pkg.cta}
                    </button>
                  </div>
                </ShineBorder>
              );
            }

            return (
              <div
                key={index}
                className="flex flex-col bg-neutral-900/50 border border-white/5 rounded-[24px] p-8 hover:border-white/10 transition-colors"
              >
                <div className="mb-6">
                  <p className="text-sm font-medium text-neutral-400 mb-1">{pkg.name}</p>
                  <p className="text-4xl font-black text-white">{pkg.price}</p>
                  <p className="text-xs text-neutral-500 mt-1">{pkg.priceNote}</p>
                </div>
                <p className="text-neutral-400 text-sm mb-8 leading-relaxed">{pkg.description}</p>
                <ul className="space-y-3 flex-1 mb-8">
                  {pkg.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-neutral-300">
                      <Check className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full bg-white/5 border border-white/10 text-white font-semibold py-3 rounded-xl text-sm hover:bg-white/10 transition-colors"
                >
                  {pkg.cta}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-32 container mx-auto px-4 flex flex-col items-center z-10 relative">
        <div className="max-w-3xl mx-auto text-center mb-16 flex flex-col items-center">
          <div className="mb-6">
            <ScrollFloat
              containerClassName="text-4xl md:text-5xl font-bold tracking-tight"
              stagger={0.03}
            >
              Klaar Voor Het Volgende Niveau?
            </ScrollFloat>
          </div>
          <p className="text-neutral-400 text-lg">
            Vertel ons over uw project. We reageren binnen 24 uur.
          </p>
        </div>

        <div className="relative w-full max-w-5xl h-full mx-auto">
          <ShineBorder
            borderRadius={32}
            borderWidth={1.5}
            className="w-full text-left p-0 bg-neutral-950 dark:bg-neutral-950"
            color={["#a855f7", "#3b82f6", "#0ea5e9"]}
          >
            <div className="w-full p-8 md:p-12 overflow-hidden relative z-10 rounded-[32px]">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/10 text-transparent rounded-full blur-[100px] pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 w-full relative z-10">
                <div className="flex flex-col justify-center">
                  <h3 className="text-3xl font-bold text-white mb-6">Start Uw Project</h3>
                  <p className="text-neutral-400 mb-10 leading-relaxed">
                    Neem contact met ons op om te bespreken hoe we uw digitale aanwezigheid kunnen transformeren met high-end webdesign.
                    We reageren binnen 24 uur.
                  </p>

                  <div className="space-y-5 text-neutral-300">
                    <div className="flex items-center gap-4 group hover:text-white transition-colors cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl group-hover:bg-white/10 transition-colors">✉️</div>
                      <span className="text-base tracking-wide">hello@vertexstudios.nl</span>
                    </div>
                    <div className="flex items-center gap-4 group hover:text-white transition-colors cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl group-hover:bg-white/10 transition-colors">📞</div>
                      <span className="text-base tracking-wide">+31 20 000 0000</span>
                    </div>
                  </div>
                </div>

                <div className="bg-black/40 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-white/5 shadow-2xl min-h-[450px] flex flex-col justify-center">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="text-6xl mb-6">🚀</div>
                      <h3 className="text-2xl font-bold text-white mb-4">Bericht Ontvangen!</h3>
                      <p className="text-neutral-400">Bedankt voor uw interesse. We nemen zo snel mogelijk contact met u op.</p>
                      <Button
                        variant="outline"
                        className="mt-8 border-white/10 text-white hover:bg-white/10"
                        onClick={() => setIsSubmitted(false)}
                      >
                        Stuur nog een bericht
                      </Button>
                    </motion.div>
                  ) : (
                    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                      <div>
                        <label className="text-sm font-medium text-neutral-400 mb-2 block">Naam</label>
                        <input
                          required
                          type="text"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors focus:bg-white/10"
                          placeholder="Uw naam"
                          name="naam"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-neutral-400 mb-2 block">E-mailadres</label>
                        <input
                          required
                          type="email"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors focus:bg-white/10"
                          placeholder="uw@email.nl"
                          name="email"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-neutral-400 mb-2 block">Pakket interesse</label>
                        <select
                          name="pakket"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors focus:bg-white/10 appearance-none"
                        >
                          <option value="" className="bg-neutral-900">Kies een pakket (optioneel)</option>
                          <option value="launch" className="bg-neutral-900">Launch — € 1.950</option>
                          <option value="business" className="bg-neutral-900">Business — € 3.500</option>
                          <option value="groei" className="bg-neutral-900">Groei — € 650/maand</option>
                          <option value="anders" className="bg-neutral-900">Anders / weet ik nog niet</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-neutral-400 mb-2 block">Bericht</label>
                        <textarea
                          required
                          rows={3}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors focus:bg-white/10 resize-none"
                          placeholder="Vertel ons over uw project..."
                          name="bericht"
                        />
                      </div>
                      <Button
                        size="lg"
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full mt-2 rounded-xl py-6 text-[15px] font-semibold bg-white text-black hover:bg-neutral-200 disabled:opacity-50"
                      >
                        {isSubmitting ? 'Verzenden...' : 'Verstuur Bericht'}
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </ShineBorder>
        </div>
      </section>
    </>
  );
}
