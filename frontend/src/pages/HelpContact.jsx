import { Link } from 'react-router-dom'
import { ArrowLeft, MessageSquare, Phone, Mail, FileQuestion, ChevronDown, Send } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export const HelpContact = () => {
    const [activeAccordion, setActiveAccordion] = useState(null)

    const faqs = [
        {
            question: "How do I track my order?",
            answer: "Once your order is shipped, you will receive a tracking number via email. You can also view your order status in your account dashboard."
        },
        {
            question: "Do you ship internationally?",
            answer: "Yes, we ship to the Digital Realm, Neo Tokyo, Silicon Valley, and select off-world colonies. Shipping times may vary."
        },
        {
            question: "What is your return policy?",
            answer: "We offer a 30-day return policy for all physical items. Digital items and neural downloads are non-refundable once accessed."
        },
        {
            question: "How secure is my payment information?",
            answer: "Extremely. We use quantum-entangeled encryption protocols to ensure your data is safer than a vault in the void."
        }
    ]

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-6xl mx-auto text-gray-300">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft size={20} />
                Back to Home
            </Link>

            <h1 className="text-4xl md:text-5xl font-black mb-12 tracking-tighter text-white">Help Center</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* Contact Form & Info */}
                <div className="space-y-12">
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <MessageSquare className="text-cyan-400" /> Get in Touch
                        </h2>
                        <form className="space-y-4 bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-mono text-gray-400">Name</label>
                                    <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-mono text-gray-400">Email</label>
                                    <input type="email" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-mono text-gray-400">Subject</label>
                                <input type="text" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Order Issue, Inquiry..." />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-mono text-gray-400">Message</label>
                                <textarea rows="4" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 focus:outline-none focus:border-cyan-500 transition-colors" placeholder="How can we help?"></textarea>
                            </div>
                            <button className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-widest rounded-xl transition-colors flex items-center justify-center gap-2">
                                <Send size={18} /> Send Message
                            </button>
                        </form>
                    </section>

                    <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-white/5 border border-white/10 p-6 rounded-xl flex items-center gap-4">
                            <div className="p-3 bg-purple-500/10 rounded-full text-purple-400">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">Email Us</h3>
                                <p className="text-sm text-gray-400">support@futureshop.com</p>
                            </div>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-6 rounded-xl flex items-center gap-4">
                            <div className="p-3 bg-pink-500/10 rounded-full text-pink-400">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">Call Us</h3>
                                <p className="text-sm text-gray-400">+1 (555) 123-4567</p>
                            </div>
                        </div>
                    </section>
                </div>

                {/* FAQ */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <FileQuestion className="text-yellow-400" /> FAQ
                    </h2>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                                <button
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                                    onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                                >
                                    <span className="font-bold text-white">{faq.question}</span>
                                    <motion.div
                                        animate={{ rotate: activeAccordion === index ? 180 : 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <ChevronDown size={20} className="text-gray-400" />
                                    </motion.div>
                                </button>
                                <AnimatePresence>
                                    {activeAccordion === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <div className="px-6 pb-6 text-gray-400">
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
