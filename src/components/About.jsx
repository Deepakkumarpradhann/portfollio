import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const About = () => {
  const sectionRef = useRef(null)
  const imageRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        scale: 0.5,
        rotation: 180,
        opacity: 0,
        ease: 'back.out(1.7)'
      })

      gsap.from(contentRef.current.children, {
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out'
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-6 relative"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/5 via-transparent to-neon-pink/5" />
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Image Section */}
        <div className="flex justify-center">
          <div 
            ref={imageRef}
            className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden animated-border"
          >
            <div className="absolute inset-[2px] rounded-full bg-dark-bg flex items-center justify-center">
              <div className="w-full h-full bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 rounded-full flex items-center justify-center">
                <div className="w-72 h-72 md:w-88 md:h-88 rounded-full bg-gradient-to-br from-neon-cyan/30 via-neon-purple/30 to-neon-pink/30 animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div ref={contentRef}>
          <h2 className="text-5xl md:text-6xl font-['Orbitron'] font-bold mb-6">
            <span className="gradient-text">About Me</span>
          </h2>
          
          <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
            <p>
              I'm a passionate <span className="text-neon-cyan font-semibold">Full-Stack Software Engineer</span> with a focus on building high-performance, scalable web applications. My expertise spans across modern JavaScript ecosystems including Node.js, Express.js, MongoDB, React.js, and Next.js.
            </p>
            
            <p>
              With a strong foundation in both frontend and backend development, I specialize in creating seamless user experiences while ensuring robust API performance and optimal server-side operations.
            </p>
            
            <p>
              I'm driven by the challenge of optimizing system performance, reducing latency, and improving overall user experience through clean code, efficient algorithms, and innovative solutions.
            </p>
          </div>

          {/* Tech Stack Tags */}
          <div className="mt-8 flex flex-wrap gap-4">
            {['Node.js', 'Express.js', 'MongoDB', 'React', 'Next.js', 'TypeScript', 'Three.js', 'GSAP'].map((tech) => (
              <div
                key={tech}
                className="px-4 py-2 bg-dark-surface border border-neon-cyan/30 rounded-lg hover:border-neon-cyan transition-all duration-300 cursor-default"
              >
                <span className="text-neon-cyan font-semibold">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

