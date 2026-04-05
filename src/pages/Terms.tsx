import { motion } from 'framer-motion';
import { ShimmerText } from '@/components/ui/shimmer-text';
import { ShineBorder } from '@/components/ui/shine-border';

export default function Terms() {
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
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10 w-full">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center flex flex-col items-center"
        >
          <div className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            <ShimmerText variant="default">Algemene Voorwaarden</ShimmerText>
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
                            Deze Algemene Voorwaarden beheersen elke overeenkomst tussen Elite Digital Agency (hierna "Wij", "Ons" of de "Dienstverlener") 
                            en de Klant (hierna de "Klant" of "Opdrachtgever"). Door akkoord te gaan met een offerte of door 
                            gebruik te maken van onze diensten, verklaart de Klant zich onvoorwaardelijk akkoord met deze voorwaarden.
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">1. Offertes en Totstandkoming</h2>
                        <p>
                            Alle aanbiedingen en offertes van Elite Digital Agency BV zijn vrijblijvend en geldig voor een termijn van 30 dagen, expressis verbis anders aangegeven. 
                            De overeenkomst komt pas tot stand na uitdrukkelijke en schriftelijke definitieve goedkeuring van de Klant (bijv. via e-mail of digitaal ondertekenplatform) op de gedetailleerde offerte.
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">2. Uitvoering & Oplevering</h2>
                        <p>
                            Ontwikkeling van software en webdesign is een dynamisch, creatief en iteratief proces. ELITE DIGITAL AGENCY verbindt zich tot een inspanningsverbintenis 
                            en zal het project naar best inzicht, vermogen en conform de vereisten van goed vakmanschap uitvoeren. 
                            De overeengekomen oplevertermijnen zijn steeds indicatief en geen fatale termijnen. Het niet behalen van een indicatieve termijn geeft geen recht op schadevergoeding noch ontbinding.
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">3. Prijzen en Betaling</h2>
                        <ul className="list-disc pl-6 space-y-2 text-neutral-400">
                            <li>Alle opgegeven prijzen zijn exclusief de in België geldende BTW (21%) en andere heffingen.</li>
                            <li>Tenzij anders overeengekomen wordt 50% van het totale factuurbedrag aangerekend als voorschot bij de start, en 50% bij livegang/oplevering.</li>
                            <li>Facturen zijn contant betaalbaar binnen de 14 kalenderdagen na factuurdatum.</li>
                            <li>Bij laattijdige betaling is de Klant van rechtswege en zonder ingebrekestelling een verwijlinterest verschuldigd van 10% per jaar, conform de Wet Betalingsachterstand Handelstransacties, onverminderd bovendien een forfaitaire schadevergoeding van 10% (met een minimum van € 150).</li>
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">4. Intellectueel Eigendom</h2>
                        <p>
                            De integrale auteursrechten en intellectuele eigendomsrechten met betrekking tot het gerealiseerde werk, inclusief maar niet beperkt tot 
                            concepten, custom design assets, broncode, en schetsen, blijven te allen tijde eigendom van ELITE DIGITAL AGENCY. 
                            Pas na volledige en integrale betaling van de factu(u)r(en) verwerft de Klant een exclusieve en onbeperkte gebruikslicentie op het eindproduct voor de afgesproken doeleinden. 
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">5. Aansprakelijkheid</h2>
                        <p>
                            Onze aansprakelijkheid is in alle gevallen expliciet beperkt tot de vergoeding van aantoonbare directe schade tot maximaal 
                            het factuurbedrag van het betreffende project of de geleverde dienst (exclusief BTW). Wij zijn nimmer aansprakelijk voor indirecte schade, 
                            waaronder maar niet beperkt tot gederfde winst, gemiste besparingen, verlies van data, en bedrijfsstagnatie.
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">6. Toepasselijk Recht en Forumkeuze</h2>
                        <p>
                            Opzet en uitvoering van alle opdrachten en daaruit voortvloeiende geschillen worden uitsluitend beheerst door het <strong>Belgisch Recht</strong>. 
                            Enkel de bevoegde Rechtbanken behorend tot het gerechtelijk arrondissement waar de zetel van ELITE DIGITAL AGENCY is gevestigd, 
                            zijn bevoegd om kennis te nemen van mogelijke geschillen.
                        </p>
                    </motion.div>
                </div>
            </motion.div>
        </ShineBorder>
      </div>
    </div>
  );
}
