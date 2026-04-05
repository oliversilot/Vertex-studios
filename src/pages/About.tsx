import { motion } from 'framer-motion';
import { ShimmerText } from '@/components/ui/shimmer-text';
import { ShineBorder } from '@/components/ui/shine-border';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="pt-32 pb-24 text-white min-h-[90vh] flex flex-col items-center relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10 w-full">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center flex flex-col items-center"
        >
          <div className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
            <ShimmerText variant="default">Over Ons</ShimmerText>
          </div>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mt-4">
            De architecten achter superieure digitale ervaringen.
          </p>
        </motion.div>
        
        <ShineBorder
            borderRadius={32}
            borderWidth={1.5}
            className="w-full text-left p-0 bg-neutral-950 dark:bg-neutral-950 shadow-2xl"
            color={["#a855f7", "#3b82f6", "#0ea5e9"]}
        >
            <motion.div 
                className="w-full p-8 md:p-14 overflow-hidden relative z-10 rounded-[32px] bg-neutral-900/40 backdrop-blur-md"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <div className="space-y-8 text-neutral-300 text-lg leading-relaxed">
                    <motion.p variants={itemVariants}>
                        Welkom bij <strong className="text-white font-semibold">Elite Digital Agency</strong>. Wij zijn een gepassioneerd team van ontwerpers, ontwikkelaars en strategen, 
                        gevestigd in België. Onze fundering is gebouwd op een eenvoudig, maar ambitieus doel: 
                        het niveau van (lokaal) webdesign naar absolute en ongekende hoogtes tillen.
                    </motion.p>
                    
                    <motion.p variants={itemVariants}>
                        In een landschap waar generieke templates, trage WordPress thema's en offshore outsourcing de norm lijken te zijn geworden, 
                        kiezen wij resoluut voor beminnelijk maatwerk. Waarom zou uw unieke bedrijf zich moeten aanpassen aan de beperkingen van een standaardopzet? 
                        Wij engineeren elk project exclusief vanaf de grond op, gewapend met de meest actuele en krachtige technologieën 
                        zoals React, Next.js, en fluweelzachte Framer Motion animaties.
                    </motion.p>
                    
                    <motion.p variants={itemVariants}>
                        Onze kernfilosofie rust op de overtuiging dat high-end, award-winning applicatiedesign niet uitsluitend is gereserveerd 
                        voor enterprise conglomeraten met immense budgetten. Wij garanderen de compromisloze kwaliteit, laadsnelheid en verfijnde 
                        esthetiek van wereldklasse, rechtstreeks ontwikkeld voor ambitieuze lokale en middelgrote ondernemingen.
                    </motion.p>
                    
                    <motion.div variants={itemVariants} className="pt-8 mt-8 border-t border-white/10">
                        <h2 className="text-2xl font-bold text-white mb-6">Onze Werkwijze</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <li className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                                <span className="text-2xl mb-3 block">🧠</span>
                                <strong className="block text-white mb-2">Onderzoek & Strategie</strong>
                                <span className="text-neutral-400 text-base">We duiken uiterst diep in uw merkidentiteit en doelgroepgedrag.</span>
                            </li>
                            <li className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                                <span className="text-2xl mb-3 block">🎨</span>
                                <strong className="block text-white mb-2">Precision Design</strong>
                                <span className="text-neutral-400 text-base">We creëren adembenemende, conversiegerichte UI/UX flow designs.</span>
                            </li>
                            <li className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                                <span className="text-2xl mb-3 block">⚡</span>
                                <strong className="block text-white mb-2">High-Performance Dev</strong>
                                <span className="text-neutral-400 text-base">We bouwen op moderne Javascript stacks: razendsnel en mobile-first.</span>
                            </li>
                            <li className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                                <span className="text-2xl mb-3 block">🚀</span>
                                <strong className="block text-white mb-2">Lancering & Groei</strong>
                                <span className="text-neutral-400 text-base">We begeleiden niet alleen de live-gang, we fungeren als uw digitale partner.</span>
                            </li>
                        </ul>
                    </motion.div>
                </div>
            </motion.div>
        </ShineBorder>
      </div>
    </div>
  );
}
