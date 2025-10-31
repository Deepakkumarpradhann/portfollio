import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { FaCode, FaServer, FaPalette, FaSort } from 'react-icons/fa'

gsap.registerPlugin(ScrollTrigger)

const Projects = () => {
  const sectionRef = useRef(null)

  const projects = [
    {
      icon: <FaCode />,
      title: 'Invoice Management System',
      description: 'Full-stack invoice tracking system with real-time calculations, PDF generation, and multi-user authentication built with React and Node.js.',
      tags: ['React', 'Node.js', 'MongoDB', 'Express'],
      github: 'https://github.com/yourusername/invoice-system',
      demo: 'https://invoice-demo.com',
      color: 'from-neon-cyan to-neon-blue',
      delay: 0
    },
    {
      icon: <FaSort />,
      title: 'Sorting Visualizer',
      description: 'Interactive visualization tool for various sorting algorithms with speed controls and comparison features to understand algorithm performance.',
      tags: ['React', 'JavaScript', 'Canvas API', 'Algorithms'],
      github: 'https://github.com/yourusername/sorting-viz',
      demo: 'https://sorting-viz-demo.com',
      color: 'from-neon-purple to-neon-pink',
      delay: 0.1
    },
    {
      icon: <FaServer />,
      title: 'High-Performance API',
      description: 'Scalable REST API with advanced caching, rate limiting, and database optimization handling millions of requests with sub-100ms response times.',
      tags: ['Node.js', 'Express', 'Redis', 'PostgreSQL'],
      github: 'https://github.com/yourusername/api-project',
      demo: null,
      color: 'from-neon-cyan to-neon-purple',
      delay: 0.2
    },
    {
      icon: <FaPalette />,
      title: '3D Portfolio Website',
      description: 'Immersive portfolio website featuring Three.js 3D animations, GSAP transitions, and a modern dark UI showcasing development projects.',
      tags: ['React', 'Three.js', 'GSAP', 'Tailwind'],
      github: 'https://github.com/yourusername/portfolio',
      demo: null,
      color: 'from-neon-pink to-neon-cyan',
      delay: 0.3
    }
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.project-card')
      
      cards.forEach((card) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          },
          duration: 0.8,
          y: 100,
          opacity: 0,
          scale: 0.8,
          ease: 'power3.out',
          delay: card.dataset.delay || 0
        })
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-6 relative"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-neon-purple/5 via-transparent to-neon-cyan/5" />
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <h2 className="text-5xl md:text-6xl font-['Orbitron'] font-bold mb-16 text-center">
          <span className="gradient-text">Featured Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard 
              key={index} 
              project={project} 
              delay={project.delay}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

const ProjectCard = ({ project, delay }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="project-card group cursor-pointer"
      data-delay={delay}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-dark-surface border-2 border-dark-border rounded-2xl p-8 h-full relative overflow-hidden transition-all duration-300 hover:border-neon-cyan">
        {/* Animated gradient background */}
        <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
        
        {/* Glowing effect on hover */}
        <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-300`} />
        
        <div className="relative z-10">
          {/* Icon */}
          <div className={`text-5xl mb-6 bg-gradient-to-r ${project.color} bg-clip-text text-transparent transform group-hover:scale-110 transition-transform duration-300`}>
            {project.icon}
          </div>
          
          {/* Title */}
          <h3 className="text-2xl font-['Orbitron'] font-bold text-neon-cyan mb-4 group-hover:glow-text transition-all duration-300">
            {project.title}
          </h3>
          
          {/* Description */}
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            {project.description}
          </p>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-dark-bg border border-neon-cyan/30 rounded-md text-sm text-neon-cyan"
              >
                {tag}
              </span>
            ))}
          </div>
          
          {/* Links */}
          <div className="flex gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-neon-cyan text-dark-bg rounded-lg font-semibold hover:bg-neon-cyan/80 transition-all duration-300 hover:scale-105"
            >
              <FiGithub size={20} />
              Code
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 border-2 border-neon-cyan text-neon-cyan rounded-lg font-semibold hover:bg-neon-cyan/10 transition-all duration-300 hover:scale-105"
              >
                <FiExternalLink size={20} />
                Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Projects

