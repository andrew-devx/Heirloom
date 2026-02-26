import { motion } from 'framer-motion';

export default function CollectionGrid() {
    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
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

    const collections = [
        {
            id: 1,
            title: "The Foundation Series",
            copy: "Essential centerpieces for the \"First Forever Home.\" Featuring our signature 8-seater dining tables and master bed frames.",
            image: "/oak.png",
            href: "#foundation"
        },
        {
            id: 2,
            title: "The Growth Suite",
            copy: "Modular storage and shelving that expands as your family grows. Add sections as you add memories.",
            image: "/collection_growth.png",
            href: "#growth"
        },
        {
            id: 3,
            title: "The Quiet Hours Collection",
            copy: "Hand-finished accent chairs and side tables designed for nursery corners and late-night reading nooks.",
            image: "/collection_quiet.png",
            href: "#quiet-hours"
        }
    ];

    return (
        <section id="collections" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="text-center max-w-2xl mx-auto mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 tracking-tight">
                        Curated For The Intentional Home.
                    </h2>
                    <div className="w-16 h-1 bg-amber-800 mx-auto rounded"></div>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {collections.map((collection) => (
                        <motion.a
                            variants={itemVariants}
                            key={collection.id}
                            href={collection.href}
                            className="group block relative overflow-hidden rounded-md bg-white shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 block-link"
                        >
                            <div className="relative h-80 overflow-hidden">
                                <img
                                    src={collection.image}
                                    alt={collection.title}
                                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500"></div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-3 group-hover:text-amber-800 transition-colors">
                                    {collection.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed max-w-sm">
                                    {collection.copy}
                                </p>
                                <div className="mt-6 flex items-center text-sm font-semibold text-amber-800 uppercase tracking-widest group-hover:text-amber-600 transition-colors">
                                    Explore Collection
                                    <svg className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
