import { useFrame } from '@react-three/fiber'
import { easing } from 'maath'

const CameraRig = () => {
    useFrame((state, delta) => {
        // Smooth parallax based on mouse
        easing.damp3(
            state.camera.position,
            [
                -state.pointer.x * 2, // Move x opposite to pointer
                -state.pointer.y * 2, // Move y opposite to pointer
                5 // Maintain z distance
            ],
            0.5, // Smooth time
            delta
        )

        // Look at center slightly offset by pointer
        state.camera.lookAt(0, 0, 0)
    })

    return null
}

export default CameraRig
