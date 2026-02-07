import { Briefcase, Book, Users } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: "Digital Marketing Sales",
      company: "Freelance - Facebook Marketplace",
      period: "2023-2024",
      icon: <Briefcase className="w-5 h-5 text-blue-600" />,
      description: [
        "Sold online courses through Facebook Marketplace",
        "Created and managed digital listings and advertising",
        "Engaged customers and handled transactions independently"
      ]
    },
    {
      title: "Sales Assistant",
      company: "Adloha Library Bookstore",
      period: "2021-2023",
      icon: <Book className="w-5 h-5 text-blue-600" />,
      description: [
        "Sold books, school supplies, and products to clients",
        "Managed product inventory and organized display shelves",
        "Built customer relationships and offered product advice"
      ]
    },
    {
      title: "English Teacher for Kids",
      company: "Private Tutoring",
      location: "Sidi Taibi, Kenitra",
      period: "2021-2023",
      icon: <Users className="w-5 h-5 text-blue-600" />,
      description: [
        "Taught basic English to children, focusing on vocabulary, speaking, and listening",
        "Used interactive and age-appropriate teaching methods"
      ]
    }
  ]

  return (
    <section className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-8 text-gray-800">Professional Experience</h2>
      
      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div key={index} className="relative pl-10">
            <div className="absolute left-0 top-0 flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full">
              {exp.icon}
            </div>
            
            <div className="border-l-2 border-blue-200 pl-6 pb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">{exp.title}</h3>
                  <p className="text-blue-600 font-medium">{exp.company}</p>
                  {exp.location && (
                    <p className="text-gray-600 text-sm">{exp.location}</p>
                  )}
                </div>
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mt-2 sm:mt-0">
                  {exp.period}
                </span>
              </div>
              
              <ul className="space-y-2 mt-3">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience