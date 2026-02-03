import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import Experience from './components/Experience'
import Overlay from './components/Overlay'

function App() {
  return (
    <>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={[1, 2]} // Handle high-res screens
        gl={{ antialias: false, stencil: false, depth: false }} // Optimization for post-processing
      >
        <color attach="background" args={['#000000']} />
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      </Canvas>
      <Overlay />
    </>
  )
}

export default App
