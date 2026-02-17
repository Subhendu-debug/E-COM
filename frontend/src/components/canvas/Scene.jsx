import { useRef, useLayoutEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { PerspectiveCamera, Environment, Lightformer, ContactShadows, Float } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Glitter } from './Glitter'

gsap.registerPlugin(ScrollTrigger)

export const Scene = () => {
    const tl = useRef()
    const cameraRef = useRef()
    const heroRef = useRef()
    const clothingRef = useRef()
    const vegRef = useRef()
    const elecRef = useRef()
    const gameRef = useRef()

    useLayoutEffect(() => {
        // Master Timeline
        tl.current = gsap.timeline({
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 1, // Smooth interaction
            }
        })

        // NOTE: The DOM structure in App.jsx defines 5 sections (Hero, Clothing, Veg, Elec, Gaming)
        // Each section is 100vh.

        // 1. Hero -> Clothing (Scroll 0 -> 100vh)
        tl.current.to(cameraRef.current.position, { z: 4, y: -0.5 }, 0)
        tl.current.to(heroRef.current.position, { y: 10, z: -10 }, 0) // Hero leaves

        // Clothing Enters
        tl.current.from(clothingRef.current.position, { y: -10, z: -5, duration: 1 }, 0.5)
        tl.current.to(clothingRef.current.rotation, { y: Math.PI * 2 }, 0)

        // 2. Clothing -> Veg (Scroll 100 -> 200vh)
        tl.current.to(cameraRef.current.position, { z: 5, y: -0.5 }, 2) // Slight camera adjust
        tl.current.to(clothingRef.current.position, { x: -10 }, 2) // Clothing exits left

        // Veg enters from right
        tl.current.from(vegRef.current.position, { x: 10, duration: 1 }, 2.5)
        tl.current.to(vegRef.current.rotation, { x: Math.PI, z: Math.PI }, 2)

        // 3. Veg -> Electronics (Scroll 200 -> 300vh)
        tl.current.to(vegRef.current.position, { y: 10 }, 4) // Veg exits up

        // Elec enters from bottom
        tl.current.from(elecRef.current.position, { y: -10, duration: 1 }, 4.5)
        tl.current.to(elecRef.current.rotation, { y: Math.PI }, 4)

        // 4. Electronics -> Gaming (Scroll 300 -> 400vh)
        tl.current.to(elecRef.current.position, { z: -10, scale: 0 }, 6) // Elec shrinks away

        // Game enters from behind camera
        tl.current.from(gameRef.current.position, { z: 10, duration: 1 }, 6.5)
        tl.current.to(gameRef.current.rotation, { z: Math.PI * 0.5 }, 6)

        return () => {
            if (tl.current) tl.current.kill()
        }
    }, [])

    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} ref={cameraRef} />

            {/* Dynamic Lighting */}
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#5555ff" />

            <Environment preset="city">
                <Lightformer intensity={8} position={[10, 5, 0]} scale={[10, 50, 1]} onUpdate={(self) => self.lookAt(0, 0, 0)} />
            </Environment>

            <Glitter />

            {/* Hero: Abstract Shape - Glassy */}
            <Float>
                <mesh ref={heroRef} position={[0, 0, 0]}>
                    <torusKnotGeometry args={[0.8, 0.3, 100, 16]} />
                    <meshPhysicalMaterial
                        color="#ffffff"
                        roughness={0}
                        metalness={0.2}
                        transmission={1}
                        thickness={0.5}
                    />
                </mesh>
            </Float>

            {/* Clothing: T-Shirt Placeholder - Fabric */}
            <Float floatIntensity={0.5}>
                <mesh ref={clothingRef} position={[0, -10, 0]} rotation={[0, 0, 0.1]}>
                    <boxGeometry args={[1.5, 2, 0.5]} />
                    <meshStandardMaterial color="#ff5555" roughness={0.8} />
                </mesh>
            </Float>

            {/* Vegetables: Apple Placeholder - Organic */}
            <Float floatIntensity={0.5}>
                <mesh ref={vegRef} position={[10, 0, 0]}>
                    <sphereGeometry args={[1, 32, 32]} />
                    <meshStandardMaterial color="#55ff55" roughness={0.2} />
                </mesh>
            </Float>

            {/* Electronics: Phone Placeholder - Metallic/Glass */}
            <Float floatIntensity={0.5}>
                <mesh ref={elecRef} position={[0, -10, 0]}>
                    <boxGeometry args={[1, 2, 0.1]} />
                    <meshPhysicalMaterial color="#333333" metalness={1} roughness={0.1} clearcoat={1} />
                </mesh>
            </Float>

            {/* Gaming: Controller Placeholder - Neon */}
            <Float floatIntensity={0.5}>
                <mesh ref={gameRef} position={[0, 0, 10]}>
                    <torusGeometry args={[1, 0.4, 16, 100]} />
                    <meshStandardMaterial color="#220022" emissive="#aa00aa" emissiveIntensity={2} toneMapped={false} />
                    <pointLight color="#ff00ff" distance={3} intensity={5} />
                </mesh>
            </Float>

            <group position={[0, -2, 0]}>
                <ContactShadows resolution={1024} scale={20} blur={2} opacity={0.25} far={10} color="#000000" />
            </group>
        </>
    )
}
