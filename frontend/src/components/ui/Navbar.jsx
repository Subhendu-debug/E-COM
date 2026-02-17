import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, Menu, X, Search } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { useStore } from '../../store'
import { AnimatePresence, motion } from 'framer-motion'
import { fetchProducts } from '../../api'

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [products, setProducts] = useState([])
    const [filteredProducts, setFilteredProducts] = useState([])
    const searchInputRef = useRef(null)
    const navigate = useNavigate()

    const { cart, toggleCart } = useStore()
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)

    useEffect(() => {
        if (isSearchOpen) {
            const loadProducts = async () => {
                const allProducts = await fetchProducts()
                setProducts(allProducts)
            }
            loadProducts()
            setTimeout(() => searchInputRef.current?.focus(), 100)
        }
    }, [isSearchOpen])

    useEffect(() => {
        if (searchQuery.trim() === '') {
            setFilteredProducts([])
        } else {
            const lowerQuery = searchQuery.toLowerCase()
            const filtered = products.filter(product =>
                product.name.toLowerCase().includes(lowerQuery) ||
                product.description.toLowerCase().includes(lowerQuery) ||
                product.category.toLowerCase().includes(lowerQuery)
            )
            setFilteredProducts(filtered)
        }
    }, [searchQuery, products])

    const handleSearchClose = () => {
        setIsSearchOpen(false)
        setSearchQuery('')
        setFilteredProducts([])
    }

    const handleProductClick = (product) => {
        handleSearchClose()
        navigate(`/category/${product.category}`)
    }

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center mix-blend-difference text-white">
                <Link to="/" className="text-2xl font-bold tracking-tighter">FUTURE SHOP</Link>

                <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest">
                    <Link to="/category/clothing" className="hover:text-cyan-400 transition-colors">Clothing</Link>
                    <Link to="/category/electronics" className="hover:text-cyan-400 transition-colors">Electronics</Link>
                    <Link to="/category/gaming" className="hover:text-cyan-400 transition-colors">Gaming</Link>
                    <Link to="/category/veg" className="hover:text-cyan-400 transition-colors">Vegetables</Link>
                </div>

                <div className="flex items-center gap-6 mr-16">
                    <button onClick={() => setIsSearchOpen(true)} className="hover:text-cyan-400 transition-colors">
                        <Search size={20} />
                    </button>
                    <button onClick={() => setIsMenuOpen(true)} className="md:hidden hover:text-cyan-400 transition-colors">
                        <Menu size={24} />
                    </button>
                </div>
            </nav>

            {/* Search Overlay */}
            <AnimatePresence>
                {isSearchOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-[70] bg-black/95 flex flex-col pt-24 px-6"
                    >
                        <div className="max-w-4xl mx-auto w-full relative">
                            <button
                                onClick={handleSearchClose}
                                className="absolute -top-12 right-0 text-gray-400 hover:text-white"
                            >
                                <X size={32} />
                            </button>
                            <div className="relative mb-12">
                                <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
                                <input
                                    ref={searchInputRef}
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-transparent border-b-2 border-white/20 py-4 pl-10 text-3xl font-bold text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto max-h-[60vh] pb-12">
                                {filteredProducts.map(product => (
                                    <div
                                        key={product.id}
                                        onClick={() => handleProductClick(product)}
                                        className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-colors group"
                                    >
                                        <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-lg" />
                                        <div>
                                            <h4 className="font-bold text-lg group-hover:text-cyan-400 transition-colors">{product.name}</h4>
                                            <p className="text-sm text-gray-400">₹{product.price.toLocaleString('en-IN')}</p>
                                        </div>
                                    </div>
                                ))}
                                {searchQuery && filteredProducts.length === 0 && (
                                    <p className="text-gray-500 text-xl text-center col-span-2">No products found.</p>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center"
                    >
                        <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 text-white hover:text-cyan-400 transition-colors">
                            <X size={32} />
                        </button>
                        <div className="flex flex-col gap-8 text-2xl font-bold uppercase tracking-widest text-white text-center">
                            <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-cyan-400 transition-colors">Home</Link>
                            <Link to="/category/clothing" onClick={() => setIsMenuOpen(false)} className="hover:text-cyan-400 transition-colors">Clothing</Link>
                            <Link to="/category/electronics" onClick={() => setIsMenuOpen(false)} className="hover:text-cyan-400 transition-colors">Electronics</Link>
                            <Link to="/category/gaming" onClick={() => setIsMenuOpen(false)} className="hover:text-cyan-400 transition-colors">Gaming</Link>
                            <Link to="/category/veg" onClick={() => setIsMenuOpen(false)} className="hover:text-cyan-400 transition-colors">Vegetables</Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
