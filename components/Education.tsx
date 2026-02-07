import { GraduationCap, Award } from 'lucide-react'

const Education = () => {
  const education = [
    {
      degree: "Licence in Commerce and Marketing",
      institution: "Université Ibn Tofail - Kenitra",
      period: "2024 - Present",
      icon: <GraduationCap className="w-5 h-5 text-green-600" />,
      current: true
    },
    {
      degree: "Baccalaureat Sciences Physiques (Option Française)",
      institution: "Lycee Anouar - Sidi Taibi, Kenitra",
      period: "2022 - 2023",
      icon: <Award className="w-5 h-5 text-green-600" />
    }
  ]

  return (
    <section className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-8 text-gray-800">Education</h2>
      
      <div className="space-y-8">
        {education.map((edu, index) => (
          <div key={index} className="relative pl-10">
            <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 bg-green-100 rounded-full">
              {edu.icon}
            </div>
            
            <div className="border-l-2 border-green-200 pl-6 pb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">{edu.degree}</h3>
                  <p className="text-green-600 font-medium">{edu.institution}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mt-2 sm:mt-0">
                    {edu.period}
                  </span>
                  {edu.current && (
                    <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      Current
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Education