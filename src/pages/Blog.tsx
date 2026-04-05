import { motion } from 'framer-motion';
import { ShimmerText } from '@/components/ui/shimmer-text';
import { ShineBorder } from '@/components/ui/shine-border';
import { Button } from '@/components/ui/button';
import { Calendar, User, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: "De Kracht van Minimalistisch Design in 2024",
    excerpt: "Waarom minder vaak meer is als het gaat om conversie en gebruikerservaring.",
    date: "12 Maart 2024",
    author: "Thomas van Damme",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"
  },
  {
    title: "Next.js vs traditionele CMS-systemen",
    excerpt: "Een diepe duik in waarom wij kiezen voor headless oplossingen voor maximale snelheid.",
    date: "5 Maart 2024",
    author: "Sarah Janssens",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Psychologie achter UX: Kleuren en Conversie",
    excerpt: "Hoe de juiste kleurkeuze het gedrag van uw websitebezoekers kan beïnvloeden.",
    date: "28 Februari 2024",
    author: "Liesbeth Peeters",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2074&auto=format&fit=crop"
  }
];

export default function Blog() {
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

      <div className="container mx-auto px-4 max-w-6xl relative z-10 w-full">
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center flex flex-col items-center"
        >
          <div className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
            <ShimmerText variant="default">Onze Blog</ShimmerText>
          </div>
          <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mt-4">
            Inzichten, trends en expertise over high-end web development en design.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {blogPosts.map((post, index) => (
            <motion.div key={index} variants={itemVariants} className="group">
              <ShineBorder
                borderRadius={24}
                borderWidth={1}
                className="w-full h-full bg-neutral-900/40 backdrop-blur-md overflow-hidden flex flex-col"
                color={["#a855f7", "#3b82f6", "#0ea5e9"]}
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs text-neutral-500 mb-4 font-medium uppercase tracking-wider">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                    <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-neutral-400 text-sm mb-6 flex-grow">
                    {post.excerpt}
                  </p>
                  <Button variant="link" className="text-blue-400 p-0 h-auto flex items-center gap-2 self-start hover:text-blue-300 transition-colors">
                    Lees Meer <ArrowRight size={16} />
                  </Button>
                </div>
              </ShineBorder>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
