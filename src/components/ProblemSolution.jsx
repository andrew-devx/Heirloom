import { motion } from 'framer-motion';

export default function ProblemSolution() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
            Furniture Shouldn't Be Disposable.
          </h2>
          <div className="w-24 h-1 bg-amber-800 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-0 border border-gray-200 rounded-2xl overflow-hidden shadow-sm">

          {/* Left Column (The Industry) */}
          <motion.div
            className="p-12 md:p-16 bg-gray-50 flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-200"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-8">
              The Industry
            </h3>
            <h4 className="text-3xl font-serif font-medium text-gray-800 mb-6">
              "Cardboard Classics"
            </h4>
            <ul className="space-y-4">
              {['Flimsy particle board.', 'Stripped metal screws.', 'Wobbly legs.', 'Destined for a landfill within 2 years.'].map((item, i) => (
                <li key={i} className="flex items-start text-gray-600">
                  <svg className="w-6 h-6 text-red-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column (Our Standard) */}
          <motion.div
            className="p-12 md:p-16 bg-amber-900 text-white flex flex-col justify-center relative overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-amber-800 rounded-full opacity-50 blur-3xl"></div>

            <div className="relative z-10">
              <h3 className="text-sm font-bold tracking-widest text-amber-200 uppercase mb-8">
                Our Standard
              </h3>
              <h4 className="text-3xl font-serif font-medium text-white mb-6">
                The Ever-Link Standard
              </h4>
              <ul className="space-y-4">
                {['100% Solid Oak.', 'No tools required.', 'Tension-grip seams that lock tighter with every meal shared.', 'Built to be passed down.'].map((item, i) => (
                  <li key={i} className="flex items-start text-amber-50">
                    <svg className="w-6 h-6 text-amber-400 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-lg leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
