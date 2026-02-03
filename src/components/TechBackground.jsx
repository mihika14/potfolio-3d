import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, Points, PointMaterial } from '@react-three/drei'
import * as random from 'maath/random/dist/maath-random.esm'

const TechBackground = () => {
    const sphereRef1 = useRef()
    const sphereRef2 = useRef()

    useFrame((state, delta) => {
        sphereRef1.current.rotation.y += delta * 0.05
        sphereRef1.current.rotation.x += delta * 0.02
        sphereRef2.current.rotation.y -= delta * 0.1
    })

    return (
        <group>
            {/* Outer large slow wireframe */}
            <Sphere ref={sphereRef1} args={[12, 64, 64]}>
                <meshBasicMaterial
                    color="#222"
                    wireframe
                    transparent
                    opacity={0.1}
                />
            </Sphere>

            {/* Inner faster complex wireframe - The "Core" */}
            <Sphere ref={sphereRef2} args={[8, 32, 32]}>
                <meshBasicMaterial
                    color="#444"
                    wireframe
                    transparent
                    opacity={0.15}
                />
            </Sphere>

            {/* Floating Particles/Data points */}
            <DataParticles />
        </group>
    )
}

const DataParticles = (props) => {
    const ref = useRef()
    // Generate 500 random points in a sphere of radius 15
    const sphere = random.inSphere(new Float32Array(1500), { radius: 15 })

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 10
        ref.current.rotation.y -= delta / 15
    })

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#F5D861" // Neon yellow
                    size={0.03}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    )
}

export default TechBackground
