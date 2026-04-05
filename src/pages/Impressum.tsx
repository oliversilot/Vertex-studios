import { motion } from 'framer-motion';
import { ShimmerText } from '@/components/ui/shimmer-text';
import { ShineBorder } from '@/components/ui/shine-border';

export default function Impressum() {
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
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-orange-600/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10 w-full">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center flex flex-col items-center"
        >
          <div className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            <ShimmerText variant="default">Impressum</ShimmerText>
          </div>
          <p className="text-neutral-400 text-lg">
            Bedrijfsgegevens en uitoefening e-commerce, conform art. XII.6 WER.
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
                        <h2 className="text-2xl font-bold text-white mb-4">Bedrijfsidentificatie</h2>
                        <ul className="list-none p-0 space-y-2 text-neutral-400">
                             <li><strong>Maatschappelijke naam:</strong> Elite Digital Agency BV</li>
                            <li><strong>Rechtsvorm:</strong> Vennootschap onder firma</li>
                            <li><strong>Maatschappelijke zetel:</strong> Innovatiestraat 1, 1000 Brussel, België</li>
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">Contactgegevens</h2>
                        <ul className="list-none p-0 space-y-2 text-neutral-400">
                            <li><strong>E-mail:</strong> <a href="mailto:info@elitedigital.be" className="text-blue-400 hover:text-blue-300">info@elitedigital.be</a></li>
                            <li><strong>Telefoon:</strong> +32 (0)2 123 45 67</li>
                            <li><strong>Ondernemingsnummer (KBO):</strong> BE 0123.456.789</li>
                            <li><strong>BTW-nummer:</strong> BE 0123.456.789</li>
                            <li><strong>RPR:</strong> Brussel</li>
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">Auteursrechten</h2>
                        <p>
                            De inhoud van deze website (teksten, foto's, illustraties, lay-out, etc.) wordt beschermd door intellectuele eigendomsrechten. Het is niet toegestaan om delen van de site elektronisch of op een andere wijze te kopiëren, aan te passen, te vertalen of te publiceren zonder voorafgaande schriftelijke toestemming van ELITE DIGITAL AGENCY VOF.
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">Aansprakelijkheid Disclaimer</h2>
                        <p>
                            De informatie op deze website is van algemene aard. Deze is niet aangepast aan persoonlijke of specifieke omstandigheden. Hoewel er met de grootst mogelijke zorgvuldigheid aan deze website is gewerkt, kunnen wij niet instaan voor de absolute accuraatheid of actualiteit van de content op het moment van raadpleging. Wij sluiten alle aansprakelijkheid uit voor enigerlei directe of indirecte schade, van welke aard dan ook, die voortvloeit uit of in enig opzicht verband houdt met het gebruik van de website.
                        </p>
                    </motion.div>

                </div>
            </motion.div>
        </ShineBorder>
      </div>
    </div>
  );
}
