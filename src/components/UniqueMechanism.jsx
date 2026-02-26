import { motion } from 'framer-motion';

export default function UniqueMechanism() {
    return (
        <section id="everlink" className="py-24 bg-gray-900 text-white overflow-hidden relative">
            {/* Decorative gradient orb */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-amber-900/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

                    {/* Visual Side (Mockup of 3D Exploded View) */}
                    <motion.div
                        className="relative aspect-square w-full sm:max-w-md mx-auto lg:max-w-full lg:mx-0 bg-gradient-to-tr from-gray-800 to-gray-700 rounded-full flex items-center justify-center p-6 sm:p-12 shadow-[0_0_60px_rgba(0,0,0,0.5)] isolation-auto overflow-hidden sm:overflow-visible"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <div className="absolute inset-0 sm:inset-0 border border-gray-600 rounded-full animate-[spin_60s_linear_infinite]"></div>
                        <div className="absolute inset-4 sm:inset-8 border border-gray-600 border-dashed rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>

                        {/* The "Joint" Graphics */}
                        <div className="relative w-full h-full flex flex-col sm:flex-row items-center justify-center scale-75 sm:scale-100">
                            <div className="absolute w-1/3 h-5/6 bg-amber-900/80 backdrop-blur-sm rounded-t border-t border-r border-l border-amber-700/50 shadow-2xl skew-x-[-15deg] transform -translate-y-12 translate-x-12 z-20 group hover:-translate-y-16 hover:translate-x-16 transition-transform duration-700">
                                {/* Lines simulating wood grain */}
                                <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_2px,rgba(255,255,255,0.05)_2px,rgba(255,255,255,0.05)_4px)] mix-blend-overlay"></div>
                            </div>

                            <div className="absolute w-2/3 h-1/3 bg-amber-800/90 backdrop-blur-sm shadow-2xl skew-x-[15deg] transform translate-y-16 -translate-x-8 z-10 ring-1 ring-amber-600/30 group hover:translate-y-20 hover:-translate-x-10 transition-transform duration-700"></div>

                            {/* Central connection point indicator */}
                            <div className="absolute w-8 h-8 rounded-full border-2 border-amber-400 z-30 flex items-center justify-center -translate-y-4">
                                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                            </div>

                            {/* Connection paths */}
                            <div className="absolute w-24 h-px bg-gradient-to-r from-amber-400 to-transparent -translate-y-4 translate-x-16 rotate-45"></div>
                            <div className="absolute w-24 h-px bg-gradient-to-r from-transparent to-amber-400 -translate-y-2 -translate-x-12 -rotate-12"></div>
                        </div>

                        <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 bg-gray-900/80 px-4 py-2 rounded-full text-[10px] sm:text-xs text-amber-200 tracking-widest uppercase backdrop-blur-xl border border-gray-700 whitespace-nowrap">
                            Interactive 3D View
                        </div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                            The Invisible Strength of <br />
                            <span className="text-amber-500">Ever-Link&trade;</span>
                        </h2>

                        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                            Most furniture dies in the move. The screws loosen, the particle board crumbles, and the stability vanishes.
                        </p>

                        <p className="text-gray-300 text-lg mb-10 leading-relaxed font-light">
                            The Ever-Link Joinery uses gravity and precision-milled solid wood tension to lock your piece in place. No metal hardware to lose. No cheap glue to crack. <strong className="font-semibold text-white bg-amber-900/30 px-2 py-1 rounded">It is a mechanical bond that actually gets tighter the more weight you put on it.</strong>
                        </p>

                        <blockquote className="border-l-4 border-amber-500 pl-6 my-8 italic text-xl text-gray-200">
                            "You are buying the last table you will ever need."
                        </blockquote>

                        <a
                            href="#shop"
                            className="inline-flex items-center mt-6 px-8 py-4 bg-amber-700 text-white rounded font-bold uppercase tracking-wider hover:bg-amber-600 transition-colors shadow-lg shadow-amber-900/40"
                        >
                            Explore True Engineering
                            <svg className="ml-3 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
