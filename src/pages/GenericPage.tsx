import { motion } from 'framer-motion';
import { ShimmerText } from '@/components/ui/shimmer-text';
import { ShineBorder } from '@/components/ui/shine-border';
import { Button } from '@/components/ui/button';

export default function GenericPage({ title, description }: { title: string, description: string }) {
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

      <div className="container mx-auto px-4 max-w-4xl relative z-10 w-full text-center">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center flex flex-col items-center"
        >
          <div className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
            <ShimmerText variant="default">{title}</ShimmerText>
          </div>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mt-4">
            {description}
          </p>
        </motion.div>
        
        <ShineBorder
            borderRadius={32}
            borderWidth={1.5}
            className="w-full text-center p-0 bg-neutral-950 dark:bg-neutral-950 shadow-2xl mx-auto"
            color={["#a855f7", "#3b82f6", "#0ea5e9"]}
        >
            <motion.div 
                className="w-full p-8 md:p-14 overflow-hidden relative z-10 rounded-[32px] bg-neutral-900/40 backdrop-blur-md flex flex-col items-center"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <div className="space-y-8 text-neutral-300 text-lg leading-relaxed flex flex-col items-center">
                    <motion.div variants={itemVariants} className="max-w-xl text-center">
                        <h3 className="text-2xl font-bold text-white mb-4">Binnenkort Beschikbaar</h3>
                        <p>
                          We leggen momenteel de laatste hand aan onze {title.toLowerCase()}. 
                          Kom snel terug voor updates of neem direct contact met ons op via de homepagina.
                        </p>
                    </motion.div>
                    <motion.div variants={itemVariants} className="flex gap-4">
                        <Button 
                          variant="outline" 
                          className="border-white/10 text-white hover:bg-white/10"
                          onClick={() => window.location.href = '/'}
                        >
                          Terug naar Home
                        </Button>
                    </motion.div>
                </div>
            </motion.div>
        </ShineBorder>
      </div>
    </div>
  );
}
