import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function CartModal() {
    const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotalPrice } = useCart();
    
    // Checkout States
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [showError, setShowError] = useState(false);

    const handleCheckoutSubmit = (e) => {
        e.preventDefault();
        setShowError(true);
    };

    const resetModal = () => {
        setIsCartOpen(false);
        setTimeout(() => {
            setIsCheckingOut(false);
            setShowError(false);
        }, 500); // Reset states after close animation finishes
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={resetModal}
                    />

                    {/* Sliding Panel */}
                    <motion.div
                        className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-white shadow-2xl z-50 flex flex-col overflow-hidden"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.8 }}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-10">
                            {isCheckingOut ? (
                                <button 
                                    onClick={() => { setIsCheckingOut(false); setShowError(false); }}
                                    className="text-gray-500 hover:text-gray-900 flex items-center gap-2 text-sm font-medium tracking-wide transition-colors"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                    </svg>
                                    Back to Cart
                                </button>
                            ) : (
                                <h2 className="text-xl font-serif font-bold text-gray-900">Your Legacy Cart</h2>
                            )}
                            <button
                                onClick={resetModal}
                                className="p-2 -mr-2 text-gray-400 hover:text-gray-900 rounded-full transition-colors focus:outline-none"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 overflow-y-auto relative bg-white">
                            <AnimatePresence mode="wait">
                                {!isCheckingOut ? (
                                    /* CART VIEW */
                                    <motion.div 
                                        key="cart-view"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.2 }}
                                        className="h-full px-6 py-4"
                                    >
                                        {cartItems.length === 0 ? (
                                            <div className="h-full flex flex-col items-center justify-center text-gray-400">
                                                <svg className="w-16 h-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                                </svg>
                                                <p className="text-lg font-medium">Your cart is empty.</p>
                                                <p className="text-sm mt-1">Begin building your legacy.</p>
                                                <button 
                                                    className="mt-6 px-6 py-2 border border-gray-900 text-gray-900 text-sm uppercase tracking-wider font-semibold hover:bg-gray-900 hover:text-white transition-colors"
                                                    onClick={resetModal}
                                                >
                                                    Back to Shop
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="space-y-6">
                                                {cartItems.map((item) => (
                                                    <div key={item.id} className="flex gap-4 border-b border-gray-50 pb-6 last:border-0">
                                                        {/* Item Image */}
                                                        <div className="w-24 h-24 bg-gray-50 rounded overflow-hidden flex-shrink-0 border border-gray-100 p-1">
                                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-sm" />
                                                        </div>

                                                        {/* Item Details */}
                                                        <div className="flex-1 flex flex-col justify-between py-1">
                                                            <div>
                                                                <div className="flex justify-between items-start">
                                                                    <h3 className="text-sm font-bold text-gray-900 pr-4">{item.name}</h3>
                                                                    <p className="text-sm font-medium text-gray-900 whitespace-nowrap">{item.price}</p>
                                                                </div>
                                                                <p className="text-xs text-amber-800 uppercase tracking-wider mt-1">{item.category}</p>
                                                            </div>

                                                            <div className="flex items-end justify-between mt-2">
                                                                <div className="flex items-center border border-gray-200 rounded-sm">
                                                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">-</button>
                                                                    <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center border-x border-gray-200">{item.quantity}</span>
                                                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">+</button>
                                                                </div>
                                                                <button onClick={() => removeFromCart(item.id)} className="text-xs text-gray-400 font-medium hover:text-red-600 transition-colors tracking-wide underline underline-offset-4">Remove</button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                ) : (
                                    /* CHECKOUT VIEW */
                                    <motion.div 
                                        key="checkout-view"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ duration: 0.2 }}
                                        className="px-6 py-6"
                                    >
                                        <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Secure Checkout</h3>
                                        
                                        <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Full Name</label>
                                                <input required type="text" className="w-full px-4 py-3 border border-gray-200 rounded bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-800 focus:border-transparent transition-colors" placeholder="John Doe" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
                                                <input required type="email" className="w-full px-4 py-3 border border-gray-200 rounded bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-800 focus:border-transparent transition-colors" placeholder="john@example.com" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Shipping Address</label>
                                                <input required type="text" className="w-full px-4 py-3 border border-gray-200 rounded bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-800 focus:border-transparent transition-colors mb-2" placeholder="123 Oak Lane" />
                                                <div className="grid grid-cols-2 gap-2">
                                                    <input required type="text" className="w-full px-4 py-3 border border-gray-200 rounded bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-800 focus:border-transparent transition-colors" placeholder="City" />
                                                    <input required type="text" className="w-full px-4 py-3 border border-gray-200 rounded bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-800 focus:border-transparent transition-colors" placeholder="ZIP Code" />
                                                </div>
                                            </div>
                                            
                                            {/* Error Message Display */}
                                            <AnimatePresence>
                                                {showError && (
                                                    <motion.div 
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        className="pt-4"
                                                    >
                                                        <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded text-sm flex items-start">
                                                            <svg className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                                            </svg>
                                                            <div>
                                                                <p className="font-bold mb-1">We're under construction!</p>
                                                                <p>Thank you for your interest! Heirloom & Hearth is currently in pre-launch. Payment processing is temporarily disabled while we fine-tune our workshop. Please check back soon.</p>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </form>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Footer (Total & Checkout Action) */}
                        {cartItems.length > 0 && (
                            <div className="p-6 bg-gray-50 border-t border-gray-100 pb-8 z-10">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-gray-600 font-medium text-sm uppercase tracking-wider">Total</span>
                                    <span className="text-2xl font-serif font-bold text-gray-900">${cartTotalPrice.toLocaleString()}</span>
                                </div>
                                {!isCheckingOut ? (
                                    <>
                                        <p className="text-xs text-gray-500 mb-6 font-light">
                                            Shipping & taxes calculated at checkout. Delivery typically within 6-8 weeks for handcrafted items.
                                        </p>
                                        <button 
                                            onClick={() => setIsCheckingOut(true)}
                                            className="w-full bg-gray-900 text-white py-4 rounded-sm font-semibold uppercase tracking-wider hover:bg-gray-800 transition-all shadow-md active:scale-[0.98]"
                                        >
                                            Proceed to Checkout
                                        </button>
                                    </>
                                ) : (
                                    <button 
                                        onClick={handleCheckoutSubmit}
                                        className="w-full bg-amber-800 text-white py-4 rounded-sm font-semibold uppercase tracking-wider hover:bg-amber-700 transition-all shadow-md active:scale-[0.98]"
                                    >
                                        Complete Purchase
                                    </button>
                                )}
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
