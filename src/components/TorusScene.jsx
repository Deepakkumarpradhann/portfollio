import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const TorusScene = () => {
  const torusRef = useRef()

  useFrame((state) => {
    if (torusRef.current) {
      torusRef.current.rotation.x += 0.01
      torusRef.current.rotation.y += 0.02
    }
  })

  const neonMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#00f5ff',
      emissive: '#00f5ff',
      emissiveIntensity: 0.5,
      metalness: 0.8,
      roughness: 0.2,
    })
  }, [])

  return (
    <group>
      <mesh ref={torusRef} position={[0, 0, 0]}>
        <torusGeometry args={[1.5, 0.4, 16, 100]} />
        <primitive object={neonMaterial} attach="material" />
      </mesh>
      
      {/* Additional orbiting particles */}
      {[...Array(8)].map((_, i) => (
        <OrbitingParticle key={i} index={i} />
      ))}
    </group>
  )
}

const OrbitingParticle = ({ index }) => {
  const particleRef = useRef()
  
  useFrame((state) => {
    if (particleRef.current) {
      const angle = (index / 8) * Math.PI * 2 + state.clock.elapsedTime * 0.5
      const radius = 2.5
      particleRef.current.position.x = Math.cos(angle) * radius
      particleRef.current.position.y = Math.sin(angle) * radius
      particleRef.current.rotation.x += 0.05
      particleRef.current.rotation.y += 0.05
    }
  })

  const particleMaterial = useMemo(() => {
    const colors = ['#00f5ff', '#a855f7', '#ec4899']
    return new THREE.MeshBasicMaterial({
      color: colors[index % colors.length],
      emissive: colors[index % colors.length],
      emissiveIntensity: 1,
    })
  }, [index])

  return (
    <mesh ref={particleRef}>
      <icosahedronGeometry args={[0.1, 1]} />
      <primitive object={particleMaterial} attach="material" />
    </mesh>
  )
}

export default TorusScene

