"use client"

import { Canvas } from "@react-three/fiber"
import { PresentationControls } from "@react-three/drei"
import { Suspense } from "react"

export function Laptop3D() {
  return (
    <div className="w-full h-full min-h-[500px]">
      <Canvas className="w-full h-full">
        <Suspense fallback={null}>
          <PresentationControls speed={1.5} global zoom={1} rotation={[0, -Math.PI / 4, 0]}>
            <mesh>
              <boxGeometry args={[4, 2.5, 0.1]} />
              <meshStandardMaterial color="#2f99a8" metalness={0.8} roughness={0.2} />
            </mesh>
          </PresentationControls>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
        </Suspense>
      </Canvas>
    </div>
  )
}
