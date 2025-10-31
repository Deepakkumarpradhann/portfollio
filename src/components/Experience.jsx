import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaRocket, FaChartLine, FaLightbulb } from 'react-icons/fa'

gsap.registerPlugin(ScrollTrigger)

const Experience = () => {
  const sectionRef = useRef(null)

  const achievements = [
    {
      icon: <FaRocket />,
      metric: 'Cut p95 Latency by 44%',
      description: 'Optimized API response times through database query optimization and caching strategies',
      color: 'from-neon-cyan to-neon-blue'
    },
    {
      icon: <FaChartLine />,
      metric: 'Improved TTI by 42%',
      description: 'Enhanced Time to Interactive metrics with code splitting and lazy loading techniques',
      color: 'from-neon-purple to-neon-pink'
    },
    {
      icon: <FaLightbulb />,
      metric: '99.9% Uptime',
      description: 'Maintained high availability through robust error handling and monitoring systems',
      color: 'from-neon-cyan to-neon-purple'
    },
    {
      icon: <FaRocket />,
      metric: '3M+ API Requests/Day',
      description: 'Built and scaled API infrastructure handling millions of daily requests',
      color: 'from-neon-pink to-neon-purple'
    }
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.achievement-card')
      
      cards.forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          },
          duration: 0.8,
          x: index % 2 === 0 ? -100 : 100,
          opacity: 0,
          scale: 0.8,
          ease: 'power3.out'
        })
      })

      // Timeline animation
      gsap.from('.timeline-line', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        },
        duration: 2,
        scaleY: 0,
        transformOrigin: 'top',
        ease: 'power2.out'
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="experience" 
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-6 relative"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-blue/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-5xl md:text-6xl font-['Orbitron'] font-bold mb-16 text-center">
          <span className="gradient-text">Performance Metrics</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-neon-cyan via-neon-purple to-neon-pink timeline-line" />

          {/* Achievement cards */}
          <div className="space-y-12">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`achievement-card relative ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex flex-col items-center`}
              >
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple z-10 border-4 border-dark-bg" />
                
                {/* Card */}
                <div 
                  className={`md:w-5/12 ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                  } w-full`}
                >
                  <div className="bg-dark-surface border-2 border-gradient-to-r from-neon-cyan to-neon-purple rounded-2xl p-8 relative overflow-hidden group hover:border-neon-cyan transition-all duration-300">
                    {/* Gradient background on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                    
                    <div className="relative z-10">
                      {/* Icon */}
                      <div className={`text-4xl mb-4 bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent`}>
                        {achievement.icon}
                      </div>
                      
                      {/* Metric */}
                      <h3 className="text-2xl md:text-3xl font-['Orbitron'] font-bold text-neon-cyan mb-3">
                        {achievement.metric}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-gray-300 text-lg leading-relaxed">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience

