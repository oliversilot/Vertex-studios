import { motion } from 'framer-motion';
import { ShimmerText } from '@/components/ui/shimmer-text';
import { ShineBorder } from '@/components/ui/shine-border';
import { Button } from '@/components/ui/button';
import { Briefcase, MapPin, Clock } from 'lucide-react';

const vacancies = [
  {
    title: "Senior Full-Stack Developer",
    location: "Brussel / Remote",
    type: "Full-time",
    description: "Ben jij een meester in React, Typescript en Node.js? Wij zoeken een architect die onze high-end applicaties naar het volgende niveau tilt."
  },
  {
    title: "Creative UI/UX Designer",
    location: "Antwerpen / Hybrid",
    type: "Full-time",
    description: "Wij zoeken een designer die niet alleen begrijpt wat mooi is, maar ook wat werkt. Ervaring met Framer is een grote plus."
  },
  {
    title: "Digital Growth Strategist",
    location: "Gent / Hybrid",
    type: "Full-time",
    description: "Help onze klanten groeien door data-gedreven strategieën en geoptimaliseerde conversie-funnels."
  }
];

export default function Vacancies() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="pt-32 pb-24 text-white min-h-[90vh] flex flex-col items-center relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10 w-full">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center flex flex-col items-center"
        >
          <div className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
            <ShimmerText variant="default">Vacatures</ShimmerText>
          </div>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mt-4">
            Kom werken bij het meest ambitieuze digital agency van België. Bouw mee aan de toekomst van het internet.
          </p>
        </motion.div>
        
        <motion.div 
          className="space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {vacancies.map((job, index) => (
            <motion.div key={index} variants={itemVariants}>
              <ShineBorder
                borderRadius={24}
                borderWidth={1}
                className="w-full bg-neutral-900/40 backdrop-blur-md p-6 md:p-8 hover:bg-neutral-800/50 transition-colors"
                color={["#a855f7", "#3b82f6", "#0ea5e9"]}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-3">
                      <Briefcase size={20} className="text-blue-400" />
                      <h3 className="text-2xl font-bold text-white">{job.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-neutral-500 mb-4 font-medium uppercase tracking-wider">
                      <span className="flex items-center gap-1.5"><MapPin size={14} className="text-blue-400" /> {job.location}</span>
                      <span className="flex items-center gap-1.5"><Clock size={14} className="text-purple-400" /> {job.type}</span>
                    </div>
                    <p className="text-neutral-400 max-w-xl">
                      {job.description}
                    </p>
                  </div>
                  <Button className="bg-white text-black hover:bg-neutral-200 px-8 py-6 h-auto font-bold rounded-xl shrink-0 transition-transform active:scale-95">
                    Solliciteer Nu
                  </Button>
                </div>
              </ShineBorder>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20 text-center p-12 border border-white/5 bg-white/5 rounded-[40px] backdrop-blur-sm"
        >
          <h4 className="text-xl font-bold text-white mb-4">Staat jouw droomjob er niet bij?</h4>
          <p className="text-neutral-400 mb-8 max-w-lg mx-auto">
            Wij zijn altijd op zoek naar uitzonderlijk talent. Stuur een open sollicitatie naar 
            <strong className="text-white ml-2 underline underline-offset-4 cursor-pointer">jobs@elitedigital.be</strong>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
