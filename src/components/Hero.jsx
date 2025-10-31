import { useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { gsap } from 'gsap'
import TorusScene from './TorusScene'

const Hero = () => {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const taglineRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()
    
    tl.from(titleRef.current, {
      duration: 1,
      y: 100,
      opacity: 0,
      ease: 'power4.out'
    })
    .from(subtitleRef.current, {
      duration: 1,
      x: -100,
      opacity: 0,
      ease: 'power4.out'
    }, '-=0.5')
    .from(taglineRef.current, {
      duration: 1,
      y: 50,
      opacity: 0,
      ease: 'power4.out'
    }, '-=0.5')
  }, [])

  return (
    <section 
      id="home" 
      ref={heroRef} 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/5 via-transparent to-neon-purple/5" />
      
      {/* 3D Canvas */}
      <div className="absolute inset-0 w-full h-full">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <TorusScene />
          <OrbitControls 
            enableZoom={false} 
            autoRotate 
            autoRotateSpeed={1}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
          <Environment preset="city" />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        <h1 
          ref={titleRef}
          className="text-6xl md:text-8xl font-['Orbitron'] font-bold mb-6"
        >
          <span className="gradient-text glow-text">Deepak Kumar</span>
        </h1>
        <h2 
          ref={subtitleRef}
          className="text-3xl md:text-5xl font-['Orbitron'] font-semibold mb-6 text-gray-300"
        >
          Pradhan
        </h2>
        <p 
          ref={taglineRef}
          className="text-xl md:text-3xl text-neon-cyan font-semibold tracking-wide"
        >
          Building Scalable, High-Performance Web Systems
        </p>
        <p className="mt-6 text-lg text-gray-400 font-medium">
          Full-Stack Software Engineer | Node.js • Express • MongoDB • React • Next.js
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-neon-cyan rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-neon-cyan rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}

export default Hero

