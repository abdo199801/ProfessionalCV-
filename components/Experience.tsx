'use client'

import { motion } from 'framer-motion'
import { Briefcase, Book, Users, Calendar, TrendingUp, Target } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: "Digital Marketing Sales Specialist",
      company: "Freelance - Facebook Marketplace",
      period: "2023-2024",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
      achievements: [
        "Managed complete sales cycle for online courses, achieving 95% customer satisfaction",
        "Created and optimized 50+ digital listings, increasing visibility by 200%",
        "Developed targeted ad campaigns resulting in 40% sales growth",
        "Implemented customer engagement strategies that improved repeat business by 30%"
      ],
      tags: ["Digital Sales", "Facebook Ads", "Customer Engagement", "E-commerce"]
    },
    {
      title: "Sales & Inventory Manager",
      company: "Adloha Library Bookstore",
      period: "2021-2023",
      icon: <Target className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
      achievements: [
        "Managed inventory of 5000+ products with 99.8% accuracy rate",
        "Increased store revenue by 25% through strategic product placement",
        "Built loyal customer base with personalized service approach",
        "Trained 3 new staff members in sales techniques and product knowledge"
      ],
      tags: ["Retail Sales", "Inventory Management", "Customer Relations", "Team Training"]
    },
    {
      title: "English Language Instructor",
      company: "Private Tutoring - Sidi Taibi",
      period: "2021-2023",
      icon: <Users className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
      achievements: [
        "Developed custom curriculum for 20+ students aged 5-12",
        "Improved student engagement by 40% through interactive teaching methods",
        "Achieved 100% parent satisfaction rate with progress reporting",
        "Created multimedia learning materials enhancing retention rates"
      ],
      tags: ["Teaching", "Curriculum Development", "Communication", "Adaptive Learning"]
    }
  ]

  return (
    <section className="bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-2xl p-8">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <Briefcase className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Professional Journey</h2>
          <p className="text-gray-600">Where passion meets performance</p>
        </div>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500"></div>
        
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="relative mb-12 pl-16"
          >
            {/* Timeline dot */}
            <div className={`absolute left-4 top-0 w-8 h-8 rounded-full bg-gradient-to-r ${exp.color} shadow-lg flex items-center justify-center`}>
              {exp.icon}
            </div>

            {/* Content Card */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow group border border-gray-100">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all">
                    {exp.title}
                  </h3>
                  <p className="text-lg text-blue-600 font-semibold mt-1">{exp.company}</p>
                </div>
                
                <div className="flex items-center gap-2 bg-gradient-to-r from-gray-100 to-gray-50 px-4 py-2 rounded-full">
                  <Calendar className="w-4 h-4 text-gray-600" />
                  <span className="font-semibold text-gray-800">{exp.period}</span>
                </div>
              </div>

              {/* Achievements */}
              <ul className="space-y-3 mb-6">
                {exp.achievements.map((achievement, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className={`w-2 h-2 rounded-full mt-2 bg-gradient-to-r ${exp.color}`}></div>
                    <span className="text-gray-700">{achievement}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1.5 text-sm font-medium rounded-full bg-gradient-to-r ${exp.color} bg-opacity-10 text-gray-800 border border-transparent hover:border-current transition-colors`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Decorative element */}
            {index < experiences.length - 1 && (
              <div className="absolute -bottom-6 left-12 w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-50 rounded-full"></div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 text-center"
      >
        <div className="inline-block p-1 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
          <div className="bg-white rounded-xl p-6">
            <p className="text-lg text-gray-700 mb-4">
              Looking for a results-driven marketing professional?
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-xl transition-shadow"
            >
              Let&apos;s Work Together
              <TrendingUp className="w-5 h-5" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Experience