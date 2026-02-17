import { Link } from 'react-router-dom'
import { ArrowLeft, Shield, Lock, Eye } from 'lucide-react'

export const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-4xl mx-auto text-gray-300">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft size={20} />
                Back to Home
            </Link>

            <h1 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter text-white">Privacy Policy</h1>

            <div className="space-y-12">
                <section className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
                            <Shield size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-white">Data Protection</h2>
                    </div>
                    <p className="leading-relaxed mb-4">
                        At Future Shop, we take your privacy seriously. We utilize state-of-the-art encryption to protect your personal information. Your data is stored on secure servers and is never shared with unauthorized third parties.
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-gray-400">
                        <li>End-to-end encryption for all transactions</li>
                        <li>Regular security audits</li>
                        <li>Strict access controls</li>
                    </ul>
                </section>

                <section className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                            <Eye size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-white">Information We Collect</h2>
                    </div>
                    <p className="leading-relaxed mb-4">
                        We collect only the information necessary to provide you with the best shopping experience.
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-gray-400">
                        <li>Contact information (Name, Email, Phone)</li>
                        <li>Shipping and billing addresses</li>
                        <li>Order history and preferences</li>
                        <li>Device and usage information for site optimization</li>
                    </ul>
                </section>

                <section className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-pink-500/10 rounded-xl text-pink-400">
                            <Lock size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-white">Your Rights</h2>
                    </div>
                    <p className="leading-relaxed mb-4">
                        You have full control over your data.
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-gray-400">
                        <li>Right to access your personal data</li>
                        <li>Right to correction of inaccurate data</li>
                        <li>Right to deletion ("Right to be forgotten")</li>
                        <li>Right to opt-out of marketing communications</li>
                    </ul>
                </section>

                <p className="text-sm text-gray-500 text-center pt-8 border-t border-white/10">
                    Last updated: {new Date().toLocaleDateString()}
                </p>
            </div>
        </div>
    )
}
