import { useRef } from 'react';
import { GlowCard } from '@/components/ui/spotlight-card';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ShimmerText } from '@/components/ui/shimmer-text';

const faqCategories = [
// ... (keep categories array exactly the same)
  {
    title: "Project & Samenwerking",
    color: "blue" as const,
    questions: [
      { q: "Hoe ziet het ontwerpproces eruit?", a: "We beginnen met een diepgaande luistersessie en marktanalyse. Daarna volgt wireframing, high-fidelity design, ontwikkeling en lancering." },
      { q: "Wat is de gemiddelde doorlooptijd?", a: "Voor een custom premium website hanteren we gemiddeld 4 tot 6 weken van eerste schets tot perfecte livegang." },
      { q: "Kan ik gaandeweg nog feedback geven?", a: "Absoluut. We werken in overzichtelijke fases (concept, structuur, design) met duidelijke evaluatiemomenten." },
      { q: "Werken jullie ook voor startende bedrijven?", a: "Zeker, we helpen start-ups en ambitieuze MKB's aan een enterprise-grade online uitstraling zonder de verborgen kosten." },
    ]
  },
  {
    title: "Techniek & Beheer",
    color: "purple" as const,
    questions: [
      { q: "Kan ik mijn website zelf aanpassen?", a: "Ja, we integreren een modern, blok-gebaseerd CMS waarmee u eenvoudig teksten, afbeeldingen en cases kunt updaten." },
      { q: "Is de website geoptimaliseerd voor mobiel?", a: "100%. We hanteren een mobile-first benadering. Meer dan 70% van de web traffic is mobiel, dus de app-ervaring moet perfect zijn." },
      { q: "Hoe zit het met de laadsnelheid?", a: "Onze stack (React/Next.js) zorgt voor bliksemsnelle laadtijden, wat cruciaal is voor zowel SEO als conversie." },
      { q: "Bieden jullie hosting en onderhoud aan?", a: "Ja, we bieden premium managed hosting aan op ultrasnelle servers, inclusief dagelijkse back-ups en beveiligingsupdates." },
    ]
  },
  {
    title: "Investering & SEO",
    color: "green" as const,
    questions: [
      { q: "Waarom is Elite Digital Agency beter?", a: "Wij maken geen gebruik van trage templates. Ieder project is handgeschreven, psychologisch ingericht voor conversie en visueel uniek." },
      { q: "Word ik gevonden in Google (SEO)?", a: "Elke site die wij afleveren is technisch 100% geoptimaliseerd voor zoekmachines. Van sitemaps tot semantic HTML." },
      { q: "Kan ik het betalen in termijnen?", a: "Natuurlijk. Standaard factureren we 50% bij aanvang en 50% bij oplevering, maar maatwerkafspraken zijn mogelijk." },
      { q: "Zijn er maandelijkse, verborgen kosten?", a: "Nee, alleen als u ervoor kiest om de hosting en onderhoud via ons te laten verlopen na de initiële aankoop." },
    ]
  }
];

const Carousel = ({ category, index }: { category: typeof faqCategories[0], index: number }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
  };

  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, delay: 0.2 + (index * 0.15) }
    }
  };

  return (
    <motion.div 
      className="w-full mb-20"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="flex items-center justify-between mb-8 px-4 md:px-0">
        <h2 className="text-3xl font-semibold text-white tracking-tight">{category.title}</h2>
        <div className="flex gap-2">
          <button onClick={scrollLeft} className="p-2 rounded-full border border-white/10 hover:bg-white/10 transition-colors bg-neutral-900/50 backdrop-blur text-white">
            <ChevronLeft size={20} />
          </button>
          <button onClick={scrollRight} className="p-2 rounded-full border border-white/10 hover:bg-white/10 transition-colors bg-neutral-900/50 backdrop-blur text-white">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef} 
        className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar px-4 md:px-0"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {category.questions.map((item, i) => (
          <div key={i} className="snap-start shrink-0 cursor-grab active:cursor-grabbing">
            <GlowCard 
              glowColor={category.color} 
              customSize={true} 
              className="w-[280px] md:w-[320px] h-[340px] flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white/50 text-sm font-bold shadow-inner">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{item.q}</h3>
              </div>
              <p className="text-neutral-400 leading-relaxed text-[15px]">{item.a}</p>
            </GlowCard>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default function FAQ() {
  return (
    <div className="pt-32 pb-24 min-h-screen flex flex-col items-center relative overflow-hidden">
      <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl w-full relative z-10">
        
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center mb-20 flex flex-col items-center"
        >
            <div className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
                <ShimmerText variant="default">Veelgestelde Vragen</ShimmerText>
            </div>
            <p className="text-lg text-neutral-400 leading-relaxed max-w-2xl">
                Transparantie vinden we cruciaal. Lees hieronder alle veelgestelde vragen over onze werkwijze, 
                investeringen en technische prestaties.
            </p>
        </motion.div>

        {/* Global style to aggressively hide WebKit scrollbars on this page component */}
        <style dangerouslySetInnerHTML={{__html: `
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}} />

        <div className="w-full flex flex-col">
          {faqCategories.map((cat, idx) => (
            <Carousel key={idx} category={cat} index={idx} />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 w-full max-w-4xl mx-auto bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-white/10 rounded-3xl p-10 md:p-14 text-center backdrop-blur-sm"
        >
          <h3 className="text-3xl font-bold text-white mb-4">Staat uw vraag er niet bij?</h3>
          <p className="text-neutral-400 mb-8 max-w-lg mx-auto">
            Geen zorgen. Ons team staat klaar om u te helpen met al uw specifieke vragen en digitale uitdagingen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => window.location.href = '/#contact'} 
              className="bg-white text-black hover:bg-neutral-200 px-8 py-4 rounded-xl font-bold transition-all active:scale-95"
            >
              Contacteer Ons
            </button>
            <button 
              onClick={() => window.location.href = '/help'} 
              className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-bold transition-all active:scale-95"
            >
              Ga naar Klantenservice
            </button>
          </div>
        </motion.div>
        
      </div>
    </div>
  );
}
