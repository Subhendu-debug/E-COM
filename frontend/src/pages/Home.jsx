import { useRef, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { Scene } from '../components/canvas/Scene'
import { ProductSection } from '../components/ui/ProductSection'
import { fetchProducts } from '../api'

export const Home = () => {
    const [products, setProducts] = useState({
        clothing: null,
        veg: null,
        electronics: null,
        gaming: null
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const allProducts = await fetchProducts()
                // Group by category and take the first item
                const getFirstByCategory = (cat) => allProducts.find(p => p.category === cat) || null

                setProducts({
                    clothing: getFirstByCategory('clothing'),
                    veg: getFirstByCategory('veg'),
                    electronics: getFirstByCategory('electronics'),
                    gaming: getFirstByCategory('gaming')
                })
            } catch (error) {
                console.error("Failed to load products", error)
            } finally {
                setLoading(false)
            }
        }
        loadProducts()
    }, [])

    if (loading) return <div className="text-white text-center mt-20">Loading...</div>

    return (
        <>
            {/* 3D Background Layer */}
            <div className="fixed top-0 left-0 w-full h-screen z-0">
                <Canvas
                    shadows
                    dpr={[1, 2]}
                    className="w-full h-full"
                    camera={{ position: [0, 0, 5], fov: 45 }}
                >
                    <color attach="background" args={['#101010']} />
                    <Suspense fallback={null}>
                        <Scene />
                    </Suspense>
                </Canvas>
            </div>

            <div className="relative z-10 w-full pointer-events-none">
                <section className="h-screen w-full flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-8xl font-black mb-4 tracking-tighter text-white drop-shadow-2xl">
                            FUTURE SHOP
                        </h1>
                        <p className="text-xl uppercase tracking-widest text-gray-200 font-bold drop-shadow-lg">Scroll to Explore</p>
                    </div>
                </section>

                {products.clothing && (
                    <ProductSection
                        id={products.clothing.id}
                        category="clothing"
                        title={products.clothing.name}
                        price={products.clothing.price}
                        description={products.clothing.description}
                        image={products.clothing.image}
                        showPrice={false}
                        showAddToCart={false}
                    />
                )}

                {products.veg && (
                    <ProductSection
                        id={products.veg.id}
                        category="veg"
                        title={products.veg.name}
                        price={products.veg.price}
                        description={products.veg.description}
                        image={products.veg.image}
                        showPrice={false}
                        showAddToCart={false}
                    />
                )}

                {products.electronics && (
                    <ProductSection
                        id={products.electronics.id}
                        category="electronics"
                        title={products.electronics.name}
                        price={products.electronics.price}
                        description={products.electronics.description}
                        image={products.electronics.image}
                        showPrice={false}
                        showAddToCart={false}
                    />
                )}

                {products.gaming && (
                    <ProductSection
                        id={products.gaming.id}
                        category="gaming"
                        title={products.gaming.name}
                        price={products.gaming.price}
                        description={products.gaming.description}
                        image={products.gaming.image}
                        showPrice={false}
                        showAddToCart={false}
                    />
                )}
            </div>
        </>
    )
}
