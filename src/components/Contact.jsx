import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa'
import { FiSend } from 'react-icons/fi'

gsap.registerPlugin(ScrollTrigger)

const Contact = () => {
  const sectionRef = useRef(null)
  const formRef = useRef(null)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const socialLinks = [
    { icon: <FaGithub />, url: 'https://github.com/yourusername', label: 'GitHub' },
    { icon: <FaLinkedin />, url: 'https://linkedin.com/in/yourusername', label: 'LinkedIn' },
    { icon: <FaTwitter />, url: 'https://twitter.com/yourusername', label: 'Twitter' },
    { icon: <FaEnvelope />, url: 'mailto:deepak.pradhan@email.com', label: 'Email' }
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(formRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 100,
        opacity: 0,
        ease: 'power3.out'
      })

      gsap.from('.social-link', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        scale: 0,
        opacity: 0,
        stagger: 0.1,
        ease: 'back.out(1.7)'
      })
    })

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I\'ll get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center py-20 px-6 relative"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-purple/5 to-transparent" />
      
      <div className="max-w-4xl mx-auto w-full relative z-10">
        <h2 className="text-5xl md:text-6xl font-['Orbitron'] font-bold mb-6 text-center mb-16">
          <span className="gradient-text">Get In Touch</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Social Links */}
          <div>
            <h3 className="text-2xl font-['Orbitron'] font-semibold text-neon-cyan mb-6">
              Connect With Me
            </h3>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Feel free to reach out for collaborations or just to say hello. I'm always open to discussing new projects and opportunities.
            </p>
            
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link w-16 h-16 bg-dark-surface border-2 border-neon-cyan/30 rounded-full flex items-center justify-center text-2xl text-neon-cyan hover:border-neon-cyan hover:bg-neon-cyan/10 transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2 font-semibold">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-surface border-2 border-dark-border rounded-lg text-white focus:outline-none focus:border-neon-cyan transition-all duration-300"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2 font-semibold">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-surface border-2 border-dark-border rounded-lg text-white focus:outline-none focus:border-neon-cyan transition-all duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2 font-semibold">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-dark-surface border-2 border-dark-border rounded-lg text-white focus:outline-none focus:border-neon-cyan transition-all duration-300 resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink text-white font-bold text-lg rounded-lg flex items-center justify-center gap-2 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-neon-cyan/50 group"
              >
                <span>Send Message</span>
                <FiSend className="transform group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 text-center text-gray-400">
          <p className="text-lg">
            Built with ❤️ by <span className="text-neon-cyan font-semibold">Deepak Kumar Pradhan</span>
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact

