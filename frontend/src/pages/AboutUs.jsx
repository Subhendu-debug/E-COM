import { Link } from 'react-router-dom'
import { ArrowLeft, Rocket, Users, Globe, Award } from 'lucide-react'

export const AboutUs = () => {
    return (
        <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-5xl mx-auto text-gray-300">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft size={20} />
                Back to Home
            </Link>

            <div className="text-center mb-16">
                <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter text-white">FUTURE SHOP</h1>
                <p className="text-xl text-cyan-400 uppercase tracking-widest font-bold">Redefining Digital Commerce</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-center">
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-white">Our Mission</h2>
                    <p className="leading-relaxed text-lg">
                        Future Shop was born from a simple idea: shopping shouldn't just be transactional; it should be experiential. We blend cutting-edge technology with premium products to create a marketplace that feels like it belongs in the year 3000.
                    </p>
                    <p className="leading-relaxed">
                        We don't just sell products; we curate experiences. From neon-lit apparel to quantum-computing electronics, every item in our inventory is selected to propel you into the future.
                    </p>
                </div>
                <div className="h-64 md:h-96 rounded-2xl overflow-hidden border border-white/10 relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 group-hover:opacity-75 transition-opacity"></div>
                    <img
                        src="https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=2674&auto=format&fit=crop"
                        alt="Future City"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl text-center hover:bg-white/10 transition-colors">
                    <Rocket className="mx-auto mb-4 text-cyan-400" size={40} />
                    <h3 className="text-xl font-bold text-white mb-2">Innovation</h3>
                    <p className="text-sm">Always pushing boundaries.</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl text-center hover:bg-white/10 transition-colors">
                    <Users className="mx-auto mb-4 text-purple-400" size={40} />
                    <h3 className="text-xl font-bold text-white mb-2">Community</h3>
                    <p className="text-sm">Driven by our users.</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl text-center hover:bg-white/10 transition-colors">
                    <Globe className="mx-auto mb-4 text-pink-400" size={40} />
                    <h3 className="text-xl font-bold text-white mb-2">Sustainability</h3>
                    <p className="text-sm">Green tech for a green planet.</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl text-center hover:bg-white/10 transition-colors">
                    <Award className="mx-auto mb-4 text-yellow-400" size={40} />
                    <h3 className="text-xl font-bold text-white mb-2">Quality</h3>
                    <p className="text-sm">Only the best survives.</p>
                </div>
            </div>

            <section className="bg-gradient-to-r from-cyan-900/20 to-purple-900/20 border border-white/10 rounded-2xl p-12 text-center">
                <h2 className="text-3xl font-bold text-white mb-6">Join the Revolution</h2>
                <p className="max-w-2xl mx-auto mb-8 text-lg">
                    Stay ahead of the curve. Subscribe to our newsletter for exclusive drops and future tech news.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 bg-black/40 border border-white/20 rounded-lg px-6 py-3 focus:outline-none focus:border-cyan-500 text-white"
                    />
                    <button className="bg-white text-black font-bold uppercase tracking-wider px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors">
                        Subscribe
                    </button>
                </div>
            </section>
        </div>
    )
}
