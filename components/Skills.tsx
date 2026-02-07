import { TrendingUp, Users, Brain, Mic } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: "Core Skills",
      icon: <Brain className="w-5 h-5" />,
      skills: ["Sales Communication", "Negotiation", "Creativity", "Teamwork", "Critical Thinking"]
    },
    {
      title: "Digital Marketing",
      icon: <TrendingUp className="w-5 h-5" />,
      skills: ["Social Media Management", "TikTok ads", "Facebook ads", "Instagram ads", "Pinterest Marketing"]
    },
    {
      title: "Content Creation",
      icon: <Mic className="w-5 h-5" />,
      skills: ["Voice-over", "A/V Content Creation", "Visual Marketing"]
    }
  ]

  const interests = [
    "Digital Marketing Trends & Analysis",
    "Tech & AI in Marketing",
    "Professional Reading"
  ]

  return (
    <section className="bg-gradient-to-br from-blue-900 to-indigo-800 text-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-8">Skills & Interests</h2>
      
      <div className="space-y-8">
        {skillCategories.map((category, index) => (
          <div key={index} className="space-y-3">
            <div className="flex items-center gap-2">
              {category.icon}
              <h3 className="font-semibold text-lg">{category.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, idx) => (
                <span 
                  key={idx}
                  className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm hover:bg-white/20 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
        
        <div className="pt-6 border-t border-white/20">
          <h3 className="font-semibold text-lg mb-4">Interests</h3>
          <ul className="space-y-2">
            {interests.map((interest, index) => (
              <li key={index} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-white rounded-full mt-2" />
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Skills