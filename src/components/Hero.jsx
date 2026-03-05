import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Hero() {
    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2, // Delay between each child animating
                delayChildren: 0.3,   // Initial delay before starting
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    return (
        <section className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image / Video Wrapper */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/hero.png"
                    alt="Solid oak joinery in a sun-drenched dining room"
                    className="w-full h-full object-cover object-center"
                    fetchPriority="high"
                    loading="eager"
                    decoding="sync"
                />
                {/* Dark overlay for text legibility */}
                <div className="absolute inset-0 bg-black/60"></div>
            </div>

            {/* Content Container */}
            <motion.div
                className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.span
                    variants={itemVariants}
                    className="inline-block py-1 px-3 rounded-full bg-amber-900/80 text-amber-50 text-xs font-semibold tracking-widest uppercase mb-6 backdrop-blur-sm border border-amber-800/50"
                >
                    Hand-Finished Quality
                </motion.span>

                <motion.h1
                    variants={itemVariants}
                    className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-white leading-tight mb-8 drop-shadow-lg"
                >
                    Look Like A Modern Traditionalist With <span className="italic font-light text-amber-100">Seamless Aesthetic Beauty</span>
                </motion.h1>

                <motion.p
                    variants={itemVariants}
                    className="text-lg md:text-xl text-gray-100 mb-10 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-md"
                >
                    Stop wasting money on wobbly "cardboard" furniture that crumbles after one move and clutters our landfills. Our solid wood system replaces cheap veneers and stripped screws with a precision-engineered locking mechanism that actually gets stronger over time.
                </motion.p>

                <motion.div
                    variants={itemVariants}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
                >
                    <Link
                        to="/shop"
                        className="min-w-[220px] px-8 py-4 bg-white text-gray-900 rounded-sm font-semibold uppercase tracking-wider text-sm hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 text-center"
                    >
                        Build My Family Legacy
                    </Link>
                    <button className="min-w-[220px] px-8 py-4 bg-transparent border border-white text-white rounded-sm font-semibold uppercase tracking-wider text-sm hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                        </svg>
                        Watch the Joinery in Action
                    </button>
                </motion.div>
            </motion.div>
        </section>
    );
}
