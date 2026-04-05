import { motion } from 'framer-motion';
import { ShimmerText } from '@/components/ui/shimmer-text';
import { ShineBorder } from '@/components/ui/shine-border';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MessageSquare, BookOpen, Shield, LifeBuoy } from 'lucide-react';

const supportTopics = [
  {
    title: "Project Ondersteuning",
    icon: <LifeBuoy className="text-blue-400" />,
    description: "Vragen over de voortgang van uw lopende project of technische assistentie nodig?"
  },
  {
    title: "Documentatie",
    icon: <BookOpen className="text-purple-400" />,
    description: "Handleidingen voor uw CMS, e-mailinstellingen en algemene websitebeheer."
  },
  {
    title: "Beveiliging",
    icon: <Shield className="text-emerald-400" />,
    description: "Informatie over SSL-certificaten, back-ups en hoe we uw data veilig houden."
  }
];

export default function Help() {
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
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-600/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-5xl relative z-10 w-full">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center flex flex-col items-center"
        >
          <div className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
            <ShimmerText variant="default">Klantenservice</ShimmerText>
          </div>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mt-4">
            Hoe kunnen we u vandaag verder helpen? Ons team staat klaar om al uw vragen te beantwoorden.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-md flex flex-col items-center text-center group hover:bg-white/10 transition-colors">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Mail className="text-blue-400 size-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">E-mail ons</h3>
            <p className="text-neutral-400 mb-6 text-sm">Voor al uw technische en algemene vragen.</p>
            <span className="text-white font-semibold">hello@elitedigital.be</span>
          </div>
          
          <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-md flex flex-col items-center text-center group hover:bg-white/10 transition-colors">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Phone className="text-purple-400 size-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Bel ons</h3>
            <p className="text-neutral-400 mb-6 text-sm">Bereikbaar op werkdagen van 09:00 tot 17:00.</p>
            <span className="text-white font-semibold">+32 (0)2 123 45 67</span>
          </div>

          <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-md flex flex-col items-center text-center group hover:bg-white/10 transition-colors">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MessageSquare className="text-emerald-400 size-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Live Chat</h3>
            <p className="text-neutral-400 mb-6 text-sm">Direct antwoord op al uw snelle vragen.</p>
            <span className="text-white font-semibold underline cursor-pointer">Start Chat</span>
          </div>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {supportTopics.map((topic, index) => (
            <motion.div key={index} variants={itemVariants}>
              <ShineBorder
                borderRadius={24}
                borderWidth={1}
                className="w-full h-full bg-neutral-900/40 backdrop-blur-md p-8"
                color={["#a855f7", "#3b82f6", "#0ea5e9"]}
              >
                <div className="flex flex-col h-full">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-6">
                    {topic.icon}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{topic.title}</h4>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    {topic.description}
                  </p>
                </div>
              </ShineBorder>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-20 flex justify-center">
            <Button size="lg" className="bg-white text-black hover:bg-neutral-200 rounded-xl px-10 py-7 h-auto font-bold text-lg" onClick={() => window.location.href = '/#contact'}>
              Een nieuw project starten?
            </Button>
        </div>
      </div>
    </div>
  );
}
