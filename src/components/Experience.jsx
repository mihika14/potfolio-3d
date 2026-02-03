import { OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing'
import TechBackground from './TechBackground'
import CameraRig from './CameraRig' // Assuming TechBackground is a custom component

const Experience = () => {
    return (
        <>
            <color attach="background" args={['#000000']} />

            {/* Lights - Minimalist "Space" lighting */}
            <ambientLight intensity={0.2} />
            <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00F0FF" />

            {/* Main Background Elements */}
            <TechBackground />

            {/* Post Processing for the "Dark" Vibe */}
            <EffectComposer disableNormalPass>
                <Bloom luminanceThreshold={0.5} mipmapBlur intensity={0.8} radius={0.4} />
                <Noise opacity={0.1} />
                <Vignette eskil={false} offset={0.1} darkness={1.1} />
            </EffectComposer>

            <CameraRig />
            {/* <OrbitControls makeDefault enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 1.5} minPolarAngle={Math.PI / 3} /> */}
        </>
    )
}

export default Experience
