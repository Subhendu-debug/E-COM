import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'

export const Footer = () => {
    return (
        <footer className="bg-black/80 backdrop-blur-xl border-t border-white/10 text-gray-400 py-12 relative z-10 w-full pointer-events-auto">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

                {/* Brand Section */}
                <div className="space-y-4">
                    <h3 className="text-2xl font-black text-white tracking-tighter">FUTURE SHOP</h3>
                    <p className="text-sm leading-relaxed">
                        Experience the next generation of e-commerce. immersive, interactive, and infinite.
                    </p>
                    <div className="flex gap-4 pt-2">
                        <a href="#" className="hover:text-cyan-400 transition-colors"><Facebook size={20} /></a>
                        <a href="#" className="hover:text-cyan-400 transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="hover:text-cyan-400 transition-colors"><Instagram size={20} /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="space-y-4">
                    <h4 className="text-white font-bold uppercase tracking-wider text-sm">Shop</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/category/clothing" className="hover:text-white transition-colors">Clothing</Link></li>
                        <li><Link to="/category/electronics" className="hover:text-white transition-colors">Electronics</Link></li>
                        <li><Link to="/category/gaming" className="hover:text-white transition-colors">Gaming</Link></li>
                        <li><Link to="/category/veg" className="hover:text-white transition-colors">Vegetables</Link></li>
                    </ul>
                </div>

                {/* Support */}
                <div className="space-y-4">
                    <h4 className="text-white font-bold uppercase tracking-wider text-sm">Support</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/help" className="hover:text-white transition-colors">Help & Contact</Link></li>
                        <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                        <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
                        <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                    <h4 className="text-white font-bold uppercase tracking-wider text-sm">Contact</h4>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-start gap-3">
                            <MapPin size={18} className="shrink-0 text-cyan-500" />
                            <span>House No. 268, 1st Floor, Sector 27, Gurugram, Haryana 122022</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone size={18} className="shrink-0 text-cyan-500" />
                            <span>+1 (555) 123-4567</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail size={18} className="shrink-0 text-cyan-500" />
                            <span>support@futureshop.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
                <p>&copy; {new Date().getFullYear()} Future Shop. All rights reserved.</p>
                <div className="flex gap-6">
                    <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
                    <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
                </div>
            </div>
        </footer>
    )
}
