import { motion, useScroll, useTransform } from 'framer-motion'
import { Plus, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../../store'
import { useRef } from 'react'

export const ProductSection = ({ id, category, title, price, description, image, showPrice = true, showAddToCart = true }) => {
    const addToCart = useStore((state) => state.addToCart)
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    })

    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0, 1, 1, 0])
    const scale = useTransform(scrollYProgress, [0, 0.3], [0.8, 1])
    const y = useTransform(scrollYProgress, [0, 0.3], [100, 0])

    return (
        <section ref={ref} className="min-h-screen w-full flex items-center justify-center p-4 py-24 pointer-events-none perspective-1000">
            <motion.div
                style={{ opacity, scale, y }}
                className="max-w-6xl w-full pointer-events-auto bg-black/80 backdrop-blur-xl p-8 rounded-xl border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col md:flex-row gap-12 items-center relative overflow-hidden group/card"
            >
                {/* Decorative Tech Elements */}
                <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-cyan-500/50 rounded-tl-xl" />
                <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-purple-500/50 rounded-br-xl" />
                <div className="absolute top-1/2 -translate-y-1/2 left-4 w-1 h-24 bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent" />
                <div className="absolute top-1/2 -translate-y-1/2 right-4 w-1 h-24 bg-gradient-to-b from-transparent via-purple-500/50 to-transparent" />

                {/* Product Image */}
                <div className="w-full md:w-1/2 relative group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                    <div className="overflow-hidden rounded-lg h-64 md:h-96 border border-white/10 relative">
                        <img
                            src={image}
                            alt={title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    </div>
                </div>

                {/* Product Info */}
                <div className="w-full md:w-1/2 flex flex-col items-start relative z-10">
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex items-center gap-3 mb-2"
                    >
                        <span className="h-[1px] w-8 bg-cyan-500"></span>
                        <span className="text-cyan-400 font-mono text-xs tracking-[0.2em] uppercase">
                            Series // {category}
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-4xl md:text-6xl font-black mb-6 leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 uppercase"
                    >
                        {title}
                    </motion.h2>

                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="pl-4 border-l border-white/20 mb-8"
                    >
                        <p className="text-gray-400 text-lg font-light leading-relaxed max-w-md">
                            {description}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="flex flex-col sm:flex-row items-center gap-6 w-full mb-8"
                    >
                        {showPrice && (
                            <div className="flex flex-col">
                                <span className="text-xs text-gray-500 font-mono mb-1">UNIT COST</span>
                                <span className="text-3xl font-mono text-cyan-400 tracking-tighter">
                                    ₹{price.toLocaleString('en-IN')}
                                </span>
                            </div>
                        )}

                        {showAddToCart && (
                            <button
                                onClick={() => addToCart({ id, name: title, price, image })}
                                className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-none ml-auto"
                            >
                                <div className="absolute inset-0 w-full h-full bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors duration-300 border border-cyan-500/50 skew-x-[-10deg]" />
                                <div className="relative flex items-center gap-3 text-cyan-400 font-mono tracking-widest uppercase text-sm font-bold">
                                    <Plus size={16} />
                                    <span>Initialize</span>
                                </div>
                            </button>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                    >
                        <Link
                            to={`/category/${category}`}
                            className="group flex items-center gap-4 text-gray-500 hover:text-white transition-colors text-sm font-mono tracking-widest uppercase mt-auto"
                        >
                            <span className="w-8 h-[1px] bg-gray-700 group-hover:bg-white transition-colors" />
                            Explore Collection
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    )
}
