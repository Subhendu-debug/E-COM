import { useEffect } from 'react'
import Lenis from 'lenis'
import { useProgress } from '@react-three/drei'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export const Layout = ({ children }) => {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            smoothWheel: true,
        })

        function raf(time) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        return () => {
            lenis.destroy()
        }
    }, [])

    return (
        <div className="relative min-h-screen bg-[#101010] text-white overflow-x-hidden font-sans">
            <Navbar />
            <main className="relative z-10 w-full min-h-screen">
                {children}
            </main>
            <Footer />
        </div>
    )
}

export const Loader = () => {
    const { progress } = useProgress()
    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-1000 ${progress === 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            <div className="text-4xl font-bold font-mono">{Math.round(progress)}%</div>
        </div>
    )
}
