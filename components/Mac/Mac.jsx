import * as THREE from 'three'
import React, { Suspense, useRef } from 'react'
import Image from 'next/image'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, Environment, useGLTF, OrbitControls } from '@react-three/drei'

import useReducedMotion from '../../hooks/reducedMotion'

function Model(props) {
  const group = useRef()
  // Load model
  const { nodes, materials } = useGLTF('/mac.glb')
  // Make it float
  const reducedMotion = useReducedMotion()
  useFrame((state) => {
    if (reducedMotion) return
    const t = state.clock.getElapsedTime()
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      Math.cos(t / 2) / 10 + 0.25,
      0.1
    )
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      Math.sin(t / 4) / 10,
      0.1
    )
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      Math.sin(t / 4) / 20,
      0.1
    )
    group.current.position.y = THREE.MathUtils.lerp(
      group.current.position.y,
      (-5 + Math.sin(t)) / 5,
      0.1
    )
  })
  return (
    <group ref={group} {...props} dispose={null}>
      <mesh
        geometry={nodes['base_notebook'].geometry}
        material={materials['Dust Storm']}
      />
      <mesh
        geometry={nodes['notebook_teclado'].geometry}
        material={materials['Rosemary']}
      />
      <mesh
        geometry={nodes['notebook_tela'].geometry}
        material={materials['Safari']}
      >
        <Html
          transform
          occlude
          position={[0, 10, -13.6]}
          rotation-x={-Math.PI / 12}
        >
          <div className="select-none">
            <Image
              src="/hootsuite.png"
              alt="Hootsuite content planner"
              style={{ width: 1080, maxWidth: 'none' }}
              height={920}
              width={1080}
            />
          </div>
        </Html>
      </mesh>
    </group>
  )
}

export default function HootsuiteMac() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [-10, 0, -80], fov: 35 }}
      style={{ height: '600px', position: 'relative' }}
      className=""
    >
      <pointLight position={[10, 10, 10]} intensity={1.5} />
      <Suspense fallback={null}>
        <group rotation={[0, Math.PI, 0]} position={[0, -10, 0]}>
          <Model />
        </group>
        {/* Self-hosted rather than preset="city": the preset resolves to an
            HDRI on raw.githack.com, which redirects to
            raw.githubusercontent.com. That put a third-party redirect chain on
            the critical path (it has to be allowed by the CSP, and a drei
            asset failure throws, unmounting the whole page). Serving the same
            file from /public keeps connect-src at 'self'. */}
        <Environment files="/potsdamer_platz_256.hdr" />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 2}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  )
}
