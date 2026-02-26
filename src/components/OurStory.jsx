import { motion } from 'framer-motion';

export default function OurStory() {
  return (
    <section id="story" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[4/5] relative rounded-lg overflow-hidden shadow-xl">
              <img src="/our_story.png" alt="Our founder working on solid oak" className="w-full h-full object-cover" />
            </div>
          </motion.div>
          
          <motion.div 
            className="w-full lg:w-1/2 flex flex-col justify-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-sm font-bold tracking-widest text-amber-800 uppercase mb-4">Our Story</h3>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">Born from Frustration,<br />Built for Generations</h2>
            <div className="text-gray-600 text-lg leading-relaxed space-y-6">
                <p>
                    It started on moving day. After disassembling a particle board bookshelf for the third time, the screws stripped entirely. What was supposed to be a functional piece of furniture became landfill waste over a single stripped thread.
                </p>
                <p>
                    We realized the modern furniture industry was broken. It was built on the premise of planned obsolescence—cheap materials, hidden flaws, and an expectation that you'd just "buy another one" when it inevitably failed.
                </p>
                <p>
                    <strong>Heirloom & Hearth</strong> was founded to bring back the integrity of the past using the technology of the future. We spent two years engineering the Ever-Link system, ensuring that anyone could assemble solid oak furniture without tools, and more importantly, that it would never lose its strength.
                </p>
            </div>
            
            <motion.div 
                className="mt-10 pt-10 border-t border-gray-200"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 }}
            >
                <p className="font-serif italic text-xl text-gray-800">
                    "We don't just build furniture. We build the physical foundation for your family's memories."
                </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
