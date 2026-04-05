import { motion } from 'framer-motion';
import { ShimmerText } from '@/components/ui/shimmer-text';
import { ShineBorder } from '@/components/ui/shine-border';

export default function CookiePolicy() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="pt-32 pb-24 text-white min-h-[90vh] flex flex-col items-center relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-sky-600/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10 w-full">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center flex flex-col items-center"
        >
          <div className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            <ShimmerText variant="default">Cookiebeleid</ShimmerText>
          </div>
          <p className="text-neutral-400 text-lg">
            Laatst bijgewerkt: {new Date().toLocaleDateString('nl-BE')}
          </p>
        </motion.div>
        
        <ShineBorder
            borderRadius={24}
            borderWidth={1.5}
            className="w-full text-left p-0 bg-neutral-950 dark:bg-neutral-950 shadow-2xl"
            color={["#a855f7", "#3b82f6", "#0ea5e9"]}
        >
            <motion.div 
                className="w-full p-8 md:p-12 overflow-hidden relative z-10 rounded-[24px] bg-neutral-900/40 backdrop-blur-md prose prose-invert max-w-none"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <div className="space-y-8 text-neutral-300 text-base md:text-lg leading-relaxed">
                    <motion.div variants={itemVariants}>
                        <p>
                            Welkom bij ELITE DIGITAL. Om onze website optimaal te laten functioneren en u de best mogelijke ervaring te bieden, maken wij gebruik van cookies. 
                            Dit cookiebeleid legt uit wat cookies zijn, welke wij gebruiken en hoe u uw voorkeuren kunt beheren, conform de Belgische wetgeving inzake elektronische communicatie.
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">1. Wat zijn Cookies?</h2>
                        <p>
                            Cookies zijn kleine tekstbestanden die op uw computer of mobiele apparaat worden opgeslagen door uw browser wanneer u een website bezoacht.
                            Ze worden algemeen gebruikt om websites correct te laten werken of om bedrijfsinformatie te verzamelen (zoals analytische gegevens).
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">2. Welke Cookies gebruiken wij?</h2>
                        <ul className="list-disc pl-6 space-y-2 text-neutral-400">
                            <li><strong>Essentiële/Strikt noodzakelijke cookies:</strong> Deze zijn essentieel voor de basisfuncties van de site, zoals navigatie en beveiliging. Hiervoor is geen voorafgaande toestemming vereist.</li>
                            <li><strong>Analytische cookies:</strong> Wij gebruiken geanonimiseerde statistieken (bijv. via Google Analytics) om te meten hoe bezoekers onze website gebruiken, zodat we deze kunnen verbeteren.</li>
                            <li><strong>Functionele cookies:</strong> Deze onthouden uw voorkeuren (zoals taal of regio) om een persoonlijkere ervaring te bieden.</li>
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">3. Beheer van Cookies</h2>
                        <p>
                            U kunt uw browser zo instellen dat u geen cookies meer ontvangt. Meestal kunt u in de instellingen van uw browser aangeven of u cookies wilt accepteren of weigeren. Echter, houd er rekening mee dat het uitschakelen van cookies ertoe kan leiden dat bepaalde onderdelen van onze website niet meer (volledig) functioneren.
                        </p>
                        <ul className="list-disc pl-6 mt-2 space-y-2 text-neutral-400">
                            <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">Chrome</a></li>
                            <li><a href="https://support.apple.com/nl-be/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">Safari</a></li>
                            <li><a href="https://support.mozilla.org/nl/kb/cookies-in-en-uitschakelen-websites-voorkeuren" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">Firefox</a></li>
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">4. Vragen en Updates</h2>
                        <p>
                            Dit beleid kan periodiek worden aangepast om te voldoen aan nieuwe wettelijke verplichtingen of operationele veranderingen. Neem gerust contact met ons op via <a href="mailto:privacy@elitedigital.be" className="text-blue-400 hover:text-blue-300">privacy@elitedigital.be</a> als u verdere vragen heeft.
                        </p>
                    </motion.div>
                </div>
            </motion.div>
        </ShineBorder>
      </div>
    </div>
  );
}
