import { motion } from 'framer-motion';
import { ShimmerText } from '@/components/ui/shimmer-text';
import { ShineBorder } from '@/components/ui/shine-border';
import { Quote } from 'lucide-react';

const references = [
  {
    client: "Bakkerij Vanherck",
    industry: "Food & Beverage",
    testimony: "De nieuwe webshop heeft onze online bestellingen in het eerste kwartaal met 40% doen stijgen. De snelheid en het gebruiksgemak zijn ongeëvenaard.",
    name: "Jan Vanherck",
    role: "Eigenaar",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2972&auto=format&fit=crop"
  },
  {
    client: "Le Petit Restaurant",
    industry: "Fine Dining",
    testimony: "Elite Digital Agency heeft onze visie perfect vertaald naar een digitale ervaring die net zo premium aanvoelt als onze gerechten.",
    name: "Sophie De Clercq",
    role: "Marketing Manager",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2874&auto=format&fit=crop"
  },
  {
    client: "Studio Bloom",
    industry: "Beauty & Wellness",
    testimony: "Sinds de lancering van onze nieuwe site krijgen we dagelijks complimenten van klanten over de prachtige vormgeving.",
    name: "Emma Peeters",
    role: "Founding Artist",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2874&auto=format&fit=crop"
  }
];

export default function References() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="pt-32 pb-24 text-white min-h-[90vh] flex flex-col items-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-sky-600/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-emerald-600/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-5xl relative z-10 w-full">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center flex flex-col items-center"
        >
          <div className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
            <ShimmerText variant="default">Referenties</ShimmerText>
          </div>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mt-4">
            Ontdek wat onze klanten over ons zeggen en hoe we impact maken.
          </p>
        </motion.div>
        
        <motion.div 
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {references.map((ref, index) => (
            <motion.div key={index} variants={itemVariants}>
              <ShineBorder
                borderRadius={32}
                borderWidth={1.5}
                className="w-full bg-neutral-900/40 backdrop-blur-md p-8 md:p-12"
                color={["#a855f7", "#3b82f6", "#0ea5e9"]}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
                  <div className="md:col-span-1 rounded-2xl overflow-hidden aspect-square">
                    <img src={ref.image} alt={ref.client} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                  </div>
                  <div className="md:col-span-2 relative">
                    <Quote className="absolute -top-6 -left-6 text-white/5 size-24 -z-10" />
                    <div className="mb-6">
                      <span className="text-blue-400 font-semibold tracking-wider text-sm uppercase">{ref.industry}</span>
                      <h3 className="text-2xl font-bold text-white mt-1">{ref.client}</h3>
                    </div>
                    <p className="text-xl italic text-neutral-300 mb-8 leading-relaxed">
                      "{ref.testimony}"
                    </p>
                    <div className="flex flex-col">
                      <span className="text-white font-bold">{ref.name}</span>
                      <span className="text-neutral-500 text-sm">{ref.role}</span>
                    </div>
                  </div>
                </div>
              </ShineBorder>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
