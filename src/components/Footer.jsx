export default function Footer() {
    return (
        <footer className="bg-gray-50 border-t border-gray-100 py-12 text-sm text-gray-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-2">
                        <a href="#" className="font-serif text-xl font-bold tracking-tight text-gray-900 mb-4 block group">
                            Heirloom <span className="text-amber-800 font-light italic group-hover:text-amber-600 transition-colors">&</span> Hearth
                        </a>
                        <p className="max-w-xs text-gray-500 mb-6 leading-relaxed">
                            Solid wood furniture engineered with precision. Built to last generations, designed to get stronger over time.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 uppercase tracking-wider mb-4 text-xs">Shop</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-amber-800 transition-colors">The Foundation Series</a></li>
                            <li><a href="#" className="hover:text-amber-800 transition-colors">The Growth Suite</a></li>
                            <li><a href="#" className="hover:text-amber-800 transition-colors">The Quiet Hours</a></li>
                            <li><a href="#" className="hover:text-amber-800 transition-colors">All Furniture</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 uppercase tracking-wider mb-4 text-xs">About</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-amber-800 transition-colors">Our Story</a></li>
                            <li><a href="#" className="hover:text-amber-800 transition-colors">The Ever-Link Tech</a></li>
                            <li><a href="#" className="hover:text-amber-800 transition-colors">Sustainability</a></li>
                            <li><a href="#" className="hover:text-amber-800 transition-colors">Contact</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p>&copy; {new Date().getFullYear()} Heirloom & Hearth. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors">Terms</a>
                        <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors">Privacy</a>
                        <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors">Returns</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
