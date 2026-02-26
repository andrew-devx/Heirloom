import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const products = [
    { id: 1, name: "The Ever-Link Dining Table", category: "Foundation", price: "$2,400", image: "/dining_table.png" },
    { id: 2, name: "The Legacy Master Bed", category: "Foundation", price: "$3,100", image: "/master_bed.png" },
    { id: 3, name: "Modular Library Unit", category: "Growth", price: "$1,850", image: "/library_unit.png" },
    { id: 4, name: "Expandable Media Console", category: "Growth", price: "$1,200", image: "/media_console.png" },
    { id: 5, name: "The Reader's Armchair", category: "Quiet Hours", price: "$850", image: "/armchair.png" },
    { id: 6, name: "Nursery Rocker & Glide", category: "Quiet Hours", price: "$920", image: "/collection_quiet.png" },
    { id: 7, name: "Solid Oak Bench", category: "Foundation", price: "$600", image: "/bench.jpg" },
    { id: 8, name: "Floating Nightstand Duo", category: "Quiet Hours", price: "$450", image: "/collection_quiet.png" },
    { id: 9, name: "The Heirloom Cradle", category: "Growth", price: "$1,100", image: "/collection_growth.png" },
];

const categories = ["All", "Foundation", "Growth", "Quiet Hours"];

export default function Shop() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredProducts = activeCategory === "All"
        ? products
        : products.filter(p => p.category === activeCategory);

    return (
        <div className="bg-gray-50 min-h-screen pb-24">
            {/* Shop Hero */}
            <motion.section
                className="w-full pt-28 pb-8 flex flex-col items-center justify-center bg-gray-50 border-b border-gray-100"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="text-center px-4 max-w-3xl mx-auto">
                    <motion.h1
                        className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6 tracking-tight"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        The Collections
                    </motion.h1>
                    <motion.p
                        className="text-gray-500 text-lg md:text-xl leading-relaxed font-light mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Every piece is a testament to solid oak and precision engineering. <br className="hidden md:block" />Built to gather your family today, and ground their homes tomorrow.
                    </motion.p>
                    <motion.div
                        className="w-24 h-1 bg-amber-800 mx-auto mt-10 rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    />
                </div>
            </motion.section>

            {/* Main Shop Interface */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${activeCategory === category
                                ? 'bg-amber-800 text-white shadow-md'
                                : 'bg-white text-gray-600 hover:bg-gray-100 hover:text-gray-900 shadow-sm border border-gray-100'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10"
                >
                    <AnimatePresence mode="wait">
                        {filteredProducts.map((product) => (
                            <motion.div
                                key={product.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                                transition={{ duration: 0.25, ease: "easeInOut" }}
                                className="group relative"
                            >
                                <div className="aspect-[3/2] relative overflow-hidden rounded-md bg-white border border-gray-100 mb-4 transition-all duration-500 group-hover:shadow-xl">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                                    />

                                    {/* Hover Quick Add Action */}
                                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6 pointer-events-none">
                                        <button
                                            onClick={() => setSelectedProduct(product)}
                                            className="pointer-events-auto relative z-20 bg-white/90 backdrop-blur text-gray-900 px-6 py-2 rounded shadow-sm text-sm font-semibold uppercase tracking-wider translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-white"
                                        >
                                            Quick View
                                        </button>
                                    </div>
                                </div>

                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{product.category}</p>
                                        <h3 className="text-lg font-serif font-semibold text-gray-900 mb-1 group-hover:text-amber-800 transition-colors">
                                            <button onClick={() => setSelectedProduct(product)} className="text-left focus:outline-none">
                                                <span className="absolute inset-0 z-10" aria-hidden="true" />
                                                {product.name}
                                            </button>
                                        </h3>
                                    </div>
                                    <p className="text-lg font-medium text-gray-900">{product.price}</p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Empty State Fallback (just in case) */}
                {filteredProducts.length === 0 && (
                    <div className="text-center py-24">
                        <p className="text-xl text-gray-500">No products found in this category.</p>
                    </div>
                )}

            </div>

            {/* Product Modal */}
            <AnimatePresence>
                {selectedProduct && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        {/* Backdrop */}
                        <motion.div
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProduct(null)}
                        ></motion.div>

                        {/* Modal Panel */}
                        <motion.div
                            className="relative bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto flex flex-col md:flex-row"
                            initial={{ opacity: 0, y: 50, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300, mass: 0.5 }}
                        >
                            <button
                                onClick={() => setSelectedProduct(null)}
                                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-900 bg-white/80 rounded-full shadow-sm z-20 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            {/* Image Section */}
                            <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-gray-100">
                                <img
                                    src={selectedProduct.image}
                                    alt={selectedProduct.name}
                                    className="w-full h-auto object-contain max-h-[50vh] drop-shadow-xl"
                                />
                            </div>

                            {/* Details Section */}
                            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                                <p className="text-sm font-bold text-amber-800 uppercase tracking-widest mb-2">
                                    {selectedProduct.category} Collection
                                </p>
                                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
                                    {selectedProduct.name}
                                </h2>
                                <p className="text-2xl font-medium text-gray-900 mb-6 border-b border-gray-100 pb-6">
                                    {selectedProduct.price}
                                </p>

                                <div className="text-gray-600 mb-8 font-light leading-relaxed">
                                    <p>
                                        Experience the pinnacle of craftsmanship with {selectedProduct.name}.
                                        Engineered using our signature Ever-Link joinery system, this piece requires no tools
                                        for assembly and is built from 100% solid oak. Designed to get stronger with every
                                        move, ensuring it remains in your family for generations.
                                    </p>
                                    <ul className="mt-6 space-y-3 font-medium text-sm text-gray-800">
                                        <li className="flex items-center"><svg className="w-5 h-5 text-amber-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Solid oak construction</li>
                                        <li className="flex items-center"><svg className="w-5 h-5 text-amber-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Tool-free Ever-Link assembly</li>
                                        <li className="flex items-center"><svg className="w-5 h-5 text-amber-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg> Lifetime structural warranty</li>
                                    </ul>
                                </div>

                                <button
                                    onClick={() => {
                                        addToCart(selectedProduct);
                                        setSelectedProduct(null);
                                    }}
                                    className="w-full bg-gray-900 text-white py-4 rounded-sm font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors shadow-lg active:scale-95"
                                >
                                    Add to Legacy Cart
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
