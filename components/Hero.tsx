'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'

const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles: Array<{
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
    }> = []

    const colors = ['#3B82F6', '#8B5CF6', '#10B981']

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)]
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach(particle => {
        particle.x += particle.speedX
        particle.y += particle.speedY

        if (particle.x > canvas.width) particle.x = 0
        if (particle.x < 0) particle.x = canvas.width
        if (particle.y > canvas.height) particle.y = 0
        if (particle.y < 0) particle.y = canvas.height

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.fill()
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white shadow-2xl">
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 opacity-20"
      />
      
      <div className="relative z-10 p-8 md:p-12 lg:p-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Profile Image/Icon */}
            <div className="relative">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="w-48 h-48 lg:w-56 lg:h-56 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-1 shadow-2xl"
              >
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-blue-600 to-purple-700 flex flex-col items-center justify-center">
                  <Sparkles className="w-16 h-16 mb-4" />
                  <span className="text-4xl font-bold tracking-wider">HD</span>
                  <span className="text-sm opacity-80 mt-2">MARKETING</span>
                </div>
              </motion.div>
              
              {/* Badge */}
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full shadow-lg">
                <span className="text-sm font-semibold">Available for Work</span>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-sm font-medium">Open for Opportunities</span>
                </div>

                <h1 className="text-5xl lg:text-6xl font-bold mb-4">
                  HICHAM <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">DEGDOUI</span>
                </h1>
                
                <div className="text-2xl lg:text-3xl font-semibold mb-6">
                  <span className="text-blue-300">Digital Marketing</span> & 
                  <span className="text-purple-300"> Sales Specialist</span>
                </div>

                <p className="text-lg lg:text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl">
                  Driving engagement and sales through innovative multi-platform marketing strategies. 
                  Expert in social media campaigns, visual content creation, and data-driven digital sales.
                </p>

                <div className="flex flex-wrap gap-4">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="#contact"
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    Get in Touch
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>
                  
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="#experience"
                    className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white/20 transition"
                  >
                    View My Work
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative z-10 bg-black/20 backdrop-blur-sm border-t border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-6">
          {[
            { value: '2+', label: 'Years Experience' },
            { value: '50+', label: 'Campaigns Managed' },
            { value: '4', label: 'Platforms Expert' },
            { value: '100%', label: 'Client Satisfaction' },
          ].map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-300">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero