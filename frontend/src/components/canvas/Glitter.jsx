import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'

export const Glitter = () => {
    const groupRef = useRef()

    useFrame((state, delta) => {
        if (groupRef.current) {
            // Move entire group towards camera (+Z)
            // Adjust speed here (dheere dheere = slow)
            groupRef.current.position.z += delta * 2

            // Loop logic: If z > 20, reset to 0
            // Assuming the group is long enough to cover the jump.
            // Actually, better to have two groups and leapfrog? 
            // Or just reset when it passes camera?
            // If we reset at z=20, and start at z=0, we need content from z=-20 to z=0.
            if (groupRef.current.position.z > 20) {
                groupRef.current.position.z = 0
            }

            // Subtle mouse rotation (keep existing feel)
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, state.pointer.x * 0.05, 0.02)
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -state.pointer.y * 0.05, 0.02)
        }
    })

    return (
        <group ref={groupRef}>
            {/* Create depth by placing sparkles at different Z and duplicating for seamless loop */}
            {/* Range: -30 to 10? Camera is at 5. */}

            {/* Segment 1: z -20 to 0 */}
            <group position={[0, 0, -10]}>
                <Sparkles count={100} scale={[12, 12, 20]} size={4} speed={2} opacity={0.5} color="white" />
                <Sparkles count={50} scale={[10, 10, 20]} size={6} speed={2} color="#ff0088" opacity={0.5} />
                <Sparkles count={50} scale={[10, 10, 20]} size={6} speed={2} color="#0088ff" opacity={0.5} />
                <Sparkles count={50} scale={[10, 10, 20]} size={6} speed={2} color="#ffff00" opacity={0.5} />
                <Sparkles count={30} scale={[8, 8, 20]} size={8} speed={2} color="#00ff00" opacity={0.3} />
            </group>

            {/* Segment 2: z -40 to -20 (Duplicate for loop) */}
            <group position={[0, 0, -30]}>
                <Sparkles count={100} scale={[12, 12, 20]} size={4} speed={2} opacity={0.5} color="white" />
                <Sparkles count={50} scale={[10, 10, 20]} size={6} speed={2} color="#ff0088" opacity={0.5} />
                <Sparkles count={50} scale={[10, 10, 20]} size={6} speed={2} color="#0088ff" opacity={0.5} />
                <Sparkles count={50} scale={[10, 10, 20]} size={6} speed={2} color="#ffff00" opacity={0.5} />
                <Sparkles count={30} scale={[8, 8, 20]} size={8} speed={2} color="#00ff00" opacity={0.3} />
            </group>
        </group>
    )
}
