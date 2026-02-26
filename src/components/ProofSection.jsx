export default function ProofSection() {
    const testimonials = [
        {
            id: 1,
            quote: "I used to buy those flat-pack desks, but they always wobbled. Heirloom & Hearth is a different beast entirely because the solid oak feels like a literal fortress.",
            author: "Sarah L."
        },
        {
            id: 2,
            quote: "The moment I unboxed this, I noticed the Ever-Link Joinery. I put the entire table together in four minutes flat and didn't need a single screwdriver.",
            author: "James P."
        },
        {
            id: 3,
            quote: "Finally, furniture that understands the assignment. It's beautiful, incredibly sturdy, and aligns perfectly with my intentional, sustainable home.",
            author: "Emily D."
        }
    ];

    return (
        <section id="reviews" className="py-24 bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="flex justify-center mb-6 space-x-1 text-amber-500">
                        {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-6 h-6 fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
                        Rated 5 Stars For Durability & Grace.
                    </h2>
                </div>

                {/* Testimonials Slider (Static grid representation for now) */}
                <div className="grid md:grid-cols-3 gap-8 mb-24">
                    {testimonials.map((item) => (
                        <div key={item.id} className="bg-gray-50 p-8 rounded-lg shadow-sm font-sans flex flex-col justify-between border border-gray-100 hover:shadow-md transition-shadow">
                            <p className="text-gray-600 mb-8 italic text-lg leading-relaxed text-center sm:text-left">
                                "{item.quote}"
                            </p>
                            <div className="font-semibold text-gray-900 uppercase tracking-wider text-sm text-center sm:text-left border-t border-gray-200 pt-6">
                                &mdash; {item.author}
                            </div>
                        </div>
                    ))}
                </div>

                {/* "As Seen In" Logos */}
                <div className="border-t border-gray-200 pt-16">
                    <p className="text-center font-bold text-xs uppercase tracking-widest text-gray-400 mb-8">
                        As Seen In
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
                        {['Architectural Digest', 'Vogue Living', 'Dwell', 'The Design Files'].map((logo, i) => (
                            <span key={i} className="text-xl md:text-2xl font-serif font-bold text-gray-800 uppercase tracking-widest">
                                {logo}
                            </span>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
