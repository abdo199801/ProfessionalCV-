'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  TrendingUp, 
  Users, 
  Brain, 
  Mic, 
  Target,
  BarChart,
  Video,
  MessageSquare,
  Zap
} from 'lucide-react'

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('digital')

  const categories = {
    digital: {
      title: "Digital Marketing",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "Facebook Ads", level: 95, icon: <i className="fab fa-facebook"></i> },
        { name: "Instagram Ads", level: 90, icon: <i className="fab fa-instagram"></i> },
        { name: "TikTok Marketing", level: 85, icon: <i className="fab fa-tiktok"></i> },
        { name: "Pinterest Strategy", level: 80, icon: <i className="fab fa-pinterest"></i> },
        { name: "Social Media Management", level: 92, icon: <MessageSquare className="w-4 h-4" /> },
      ]
    },
    creative: {
      title: "Creative Skills",
      icon: <Brain className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "Content Creation", level: 88, icon: <Video className="w-4 h-4" /> },
        { name: "Voice-over", level: 82, icon: <Mic className="w-4 h-4" /> },
        { name: "Visual Marketing", level: 85, icon: <Target className="w-4 h-4" /> },
        { name: "Copywriting", level: 78, icon: <i className="fas fa-pen"></i> },
      ]
    },
    business: {
      title: "Business Acumen",
      icon: <BarChart className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
      skills: [
        { name: "Sales Communication", level: 90, icon: <MessageSquare className="w-4 h-4" /> },
        { name: "Negotiation", level: 85, icon: <Users className="w-4 h-4" /> },
        { name: "Critical Thinking", level: 88, icon: <Brain className="w-4 h-4" /> },
        { name: "Team Collaboration", level: 92, icon: <Users className="w-4 h-4" /> },
      ]
    }
  }

  const activeCat = categories[activeCategory as keyof typeof categories]

  return (
    <section className="bg-white rounded-3xl shadow-2xl p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Skills & Expertise</h2>
          <p className="text-gray-600">Proficiency across multiple domains</p>
        </div>
        <Zap className="w-8 h-8 text-blue-500" />
      </div>

      {/* Category Selector */}
      <div className="flex flex-wrap gap-3 mb-8">
        {Object.entries(categories).map(([key, cat]) => (
          <motion.button
            key={key}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(key)}
            className={`px-4 py-2 rounded-xl font-medium transition-all flex items-center gap-2 ${
              activeCategory === key 
                ? `bg-gradient-to-r ${cat.color} text-white shadow-lg`
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {cat.icon}
            {cat.title}
          </motion.button>
        ))}
      </div>

      {/* Skills Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className={`p-3 rounded-xl bg-gradient-to-r ${activeCat.color} text-white`}>
              {activeCat.icon}
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{activeCat.title}</h3>
          </div>

          <div className="space-y-6">
            {activeCat.skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <span className="text-gray-700">{skill.icon}</span>
                    </div>
                    <span className="font-semibold text-gray-800">{skill.name}</span>
                  </div>
                  <span className="font-bold text-gray-900">{skill.level}%</span>
                </div>
                
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 1, type: "spring" }}
                    className={`h-full rounded-full bg-gradient-to-r ${activeCat.color}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Tech Stack */}
      <div className="mt-12 pt-8 border-t border-gray-200">
        <h4 className="text-xl font-semibold mb-6 text-gray-900">Platforms & Tools</h4>
        <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
          {['Facebook', 'Instagram', 'TikTok', 'Pinterest', 'Canva', 'Adobe'].map((tool) => (
            <motion.div
              key={tool}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-xl text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-2xl mb-2 text-gray-700">
                <i className={`fab fa-${tool.toLowerCase()}`}></i>
              </div>
              <span className="text-sm font-medium text-gray-600">{tool}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills