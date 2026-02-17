import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Plus } from 'lucide-react'
import { Canvas } from '@react-three/fiber'
import { Glitter } from '../components/canvas/Glitter'
import { useStore } from '../store'
import { fetchProducts } from '../api'
import { useEffect, useState } from 'react'

export const CategoryPage = () => {
    const { id } = useParams()
    const addToCart = useStore((state) => state.addToCart)
    const [categoryProducts, setCategoryProducts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadCategoryProducts = async () => {
            setLoading(true)
            try {
                const allProducts = await fetchProducts(id)
                setCategoryProducts(allProducts)
            } catch (error) {
                console.error("Failed to load category products", error)
            } finally {
                setLoading(false)
            }
        }
        loadCategoryProducts()
    }, [id])

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [id])

    return (
        <>
            {/* 3D Background Layer */}
            <div className="fixed top-0 left-0 w-full h-screen z-0">
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                    <color attach="background" args={['#101010']} />
                    <Glitter />
                </Canvas>
            </div>

            <div className="relative z-10 w-full min-h-screen p-6 md:p-12 pt-24 text-white pointer-events-none">
                <div className="pointer-events-auto">
                    <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
                        <ArrowLeft size={20} />
                        Back to 3D Experience
                    </Link>

                    <h1 className="text-5xl font-bold mb-12 capitalize">{id === 'veg' ? 'Vegetables' : id} Collection</h1>


                    {loading ? (
                        <div className="text-center text-gray-500 text-xl mt-20">Loading...</div>
                    ) : (
                        <>
                            {/* Check if products have subcategories */}
                            {categoryProducts.some(p => p.subCategory) ? (
                                Object.entries(
                                    categoryProducts.reduce((acc, product) => {
                                        const sub = product.subCategory || 'Others'
                                        if (!acc[sub]) acc[sub] = []
                                        acc[sub].push(product)
                                        return acc
                                    }, {})
                                ).map(([subCategory, products]) => (
                                    <div key={subCategory} className="mb-16">
                                        <h2 className="text-3xl font-bold mb-8 capitalize text-cyan-400 flex items-center gap-4">
                                            <span className="w-2 h-8 bg-cyan-500 rounded-full"></span>
                                            {subCategory.replace('-', ' ')}
                                        </h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                            {products.map((product, index) => (
                                                <ProductCard key={product.id} product={product} index={index} addToCart={addToCart} />
                                            ))}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {categoryProducts.map((product, index) => (
                                        <ProductCard key={product.id} product={product} index={index} addToCart={addToCart} />
                                    ))}
                                </div>
                            )}
                        </>
                    )}

                    {categoryProducts.length === 0 && (
                        <div className="text-center text-gray-500 text-xl mt-20">
                            Category not found or empty.
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

const ProductCard = ({ product, index, addToCart }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-colors group"
    >
        <div className="h-64 overflow-hidden relative">
            <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
        </div>
        <div className="p-6">
            <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
            <p className="text-gray-400 mb-4 h-12">{product.description}</p>
            <div className="flex items-center justify-between">
                <span className="text-2xl font-mono">₹{product.price.toLocaleString('en-IN')}</span>
                <button
                    onClick={() => addToCart(product)}
                    className="p-3 bg-white text-black rounded-full hover:bg-gray-200 transition-colors"
                >
                    <Plus size={24} />
                </button>
            </div>
        </div>
    </motion.div>
)
