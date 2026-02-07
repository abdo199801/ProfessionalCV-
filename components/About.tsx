import { Globe, Mail, MapPin } from 'lucide-react'

const About = () => {
  return (
    <section className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Personal Information</h2>
      
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-blue-600" />
          <a href="mailto:aviationhicham@gmail.com" className="text-gray-700 hover:text-blue-600 transition">
            aviationhicham@gmail.com
          </a>
        </div>
        
        <div className="flex items-center gap-3">
          <Phone className="w-5 h-5 text-blue-600" />
          <span className="text-gray-700">+212 71 4993249</span>
        </div>
        
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-blue-600" />
          <span className="text-gray-700">DOUAR OULED TALEB OUEST SIDI TAIBI KENITRA</span>
        </div>
      </div>
      
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Languages</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <span className="font-medium">English</span>
            <div className="mt-2">
              <span className="text-sm bg-blue-600 text-white px-2 py-1 rounded">C1 Level</span>
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <span className="font-medium">French</span>
            <div className="mt-2">
              <span className="text-sm bg-blue-500 text-white px-2 py-1 rounded">B1 Level</span>
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <span className="font-medium">Arabic</span>
            <div className="mt-2">
              <span className="text-sm bg-blue-700 text-white px-2 py-1 rounded">Native</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

// Add Phone icon component
const Phone = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
)