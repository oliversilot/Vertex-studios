import { motion } from 'framer-motion';
import { ShimmerText } from '@/components/ui/shimmer-text';
import { ShineBorder } from '@/components/ui/shine-border';

export default function Privacy() {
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
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10 w-full">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12 text-center flex flex-col items-center"
        >
          <div className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            <ShimmerText variant="default">Privacybeleid</ShimmerText>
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
                            Welkom bij Elite Digital Agency. Wij hechten enorm veel waarde aan uw privacy en de bescherming van uw persoonsgegevens. 
                            Dit privacybeleid (het "Beleid") legt uit hoe wij (de "Verwerkingsverantwoordelijke") persoonlijke gegevens verzamelen, 
                            gebruiken, beveiligen en delen in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG/GDPR) en de toepasselijke Belgische wetgeving.
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">1. Identiteit van de Onderneming</h2>
                        <ul className="list-none p-0 space-y-1 text-neutral-400">
                            <li><strong>Elite Digital Agency</strong></li>
                            <li>KBO-nummer: BE 0123.456.789 (Fictief)</li>
                            <li>E-mail: privacy@elitedigital.be</li>
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">2. Verzameling van Persoonsgegevens</h2>
                        <p className="mb-2">Wij verzamelen en verwerken enkel de gegevens die noodzakelijk zijn voor de uitvoering van onze diensten:</p>
                        <ul className="list-disc pl-6 space-y-2 text-neutral-400">
                            <li><strong>Identificatiegegevens:</strong> Naam, voornaam, bedrijfsnaam, functie.</li>
                            <li><strong>Maatschappelijke naam:</strong> Elite Digital Agency BV</li>
                            <li><strong>Contactgegevens:</strong> E-mailadres, telefoonnummer, facturatie- en leveringsadres.</li>
                            <li><strong>Technische gegevens:</strong> IP-adres, browsertype, apparaatidentificatie, via cookies verzameld tijdens uw bezoek.</li>
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">3. Doeleinden van de Verwerking</h2>
                        <p>Uw gegevens worden uitsluitend verwerkt voor de volgende legitieme doeleinden:</p>
                        <ul className="list-disc pl-6 space-y-2 text-neutral-400">
                            <li>Het opstellen van offertes en het uitvoeren van overeenkomsten.</li>
                            <li>Klantenbeheer en facturatie.</li>
                            <li>Het verbeteren van onze website en dienstverlening via geanonimiseerde statistieken.</li>
                            <li>Het voldoen aan onze wettelijke en fiscale verplichtingen in België.</li>
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">4. Bewaartermijn</h2>
                        <p>
                            Wij bewaren uw persoonsgegevens niet langer dan strikt noodzakelijk is om de doelen te realiseren waarvoor 
                            uw gegevens worden verzameld. Voor administratieve en fiscale documenten hanteren wij de wettelijke Belgische 
                            bewaartermijn van 7 jaar.
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">5. Uw Rechten (GDPR)</h2>
                        <p className="mb-2">Onder de geldende Europese en Belgische wetgeving beschikt u over uitgebreide rechten met betrekking tot uw data:</p>
                        <ul className="list-disc pl-6 space-y-2 text-neutral-400">
                            <li><strong>Recht op inzage:</strong> U mag opvragen welke gegevens wij van u hebben.</li>
                            <li><strong>Recht op rectificatie:</strong> U mag onjuiste gegevens laten aanpassen.</li>
                            <li><strong>Recht op vergetelheid ("wissing"):</strong> U mag verzoeken uw gegevens te verwijderen.</li>
                            <li><strong>Recht op overdraagbaarheid:</strong> U kunt uw gegevens opvragen in een machinaal leesbaar formaat.</li>
                        </ul>
                        <p className="mt-4">
                            Om een van deze rechten uit te oefenen, kunt u contact opnemen via privacy@elitedigital.be. 
                            Indien u van mening bent dat wij uw privacyrechten schenden, heeft u het recht een klacht in te dienen bij 
                            de Belgische <strong>Gegevensbeschermingsautoriteit (GBA)</strong>.
                        </p>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-bold text-white mb-4">6. Cookies & Tracking</h2>
                        <p>
                            Onze website maakt gebruik van functionele en analytische cookies. Deze kleine tekstbestanden worden lokaal op uw apparaat bewaard om de gebruikerservaring te optimaliseren. U kunt via uw browserinstellingen cookies weigeren, hoewel dit de functionaliteit van de site kan beïnvloeden.
                        </p>
                    </motion.div>
                </div>
            </motion.div>
        </ShineBorder>
      </div>
    </div>
  );
}
