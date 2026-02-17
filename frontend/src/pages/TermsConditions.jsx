import { Link } from 'react-router-dom'
import { ArrowLeft, FileText, Gavel, AlertCircle } from 'lucide-react'

export const TermsConditions = () => {
    return (
        <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-4xl mx-auto text-gray-300">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft size={20} />
                Back to Home
            </Link>

            <h1 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter text-white">Terms & Conditions</h1>

            <div className="space-y-12">
                <section>
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                        <FileText className="text-cyan-400" /> 1. Introduction
                    </h2>
                    <p className="leading-relaxed bg-white/5 border border-white/10 p-6 rounded-xl">
                        Welcome to Future Shop. By accessing our website, you agree to be bound by these Terms & Conditions. Please read them carefully. These terms apply to all visitors, users, and others who access or use the Service.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                        <Gavel className="text-purple-400" /> 2. Purchases & Payment
                    </h2>
                    <div className="bg-white/5 border border-white/10 p-6 rounded-xl space-y-4">
                        <p className="leading-relaxed">
                            If you wish to purchase any product or service made available through the Service ("Purchase"), you may be asked to supply certain information relevant to your Purchase including, without limitation, your credit card number, the expiration date of your credit card, your billing address, and your shipping information.
                        </p>
                        <p className="leading-relaxed">
                            You represent and warrant that: (i) you have the legal right to use any credit card(s) or other payment method(s) in connection with any Purchase; and that (ii) the information you supply to us is true, correct and complete.
                        </p>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                        <AlertCircle className="text-pink-400" /> 3. Prohibited Uses
                    </h2>
                    <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
                        <p className="leading-relaxed mb-2">
                            You may use the Service only for lawful purposes and in accordance with Terms. You agree not to use the Service:
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-gray-400">
                            <li>In any way that violates any applicable national or international law or regulation.</li>
                            <li>For the purpose of exploiting, harming, or attempting to exploit or harm minors in any way.</li>
                            <li>To transmit, or procure the sending of, any advertising or promotional material, including any "junk mail", "chain letter," "spam," or any other similar solicitation.</li>
                            <li>To impersonate or attempt to impersonate the Company, a Company employee, another user, or any other person or entity.</li>
                        </ul>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-white mb-4">4. Changes</h2>
                    <p className="leading-relaxed bg-white/5 border border-white/10 p-6 rounded-xl">
                        We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                    </p>
                </section>

                <p className="text-sm text-gray-500 text-center pt-8 border-t border-white/10">
                    Last updated: {new Date().toLocaleDateString()}
                </p>
            </div>
        </div>
    )
}
