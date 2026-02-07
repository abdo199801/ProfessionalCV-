'use client'

import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { useState } from 'react'

const Contact = () => {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Contact Information</h2>
      
      <div className="space-y-6">
        <div className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition cursor-pointer"
             onClick={() => copyToClipboard('+212 71 4993249')}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-blue-600" />
              <span className="font-medium">Phone</span>
            </div>
            <span className="text-gray-700">+212 71 4993249</span>
          </div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition cursor-pointer"
             onClick={() => copyToClipboard('aviationhicham@gmail.com')}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-blue-600" />
              <span className="font-medium">Email</span>
            </div>
            <span className="text-gray-700">aviationhicham@gmail.com</span>
          </div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-blue-600 mt-1" />
            <div>
              <span className="font-medium">Address</span>
              <p className="text-gray-700 mt-1">
                DOUAR OULED TALEB OUEST<br />
                SIDI TAIBI KENITRA
              </p>
            </div>
          </div>
        </div>
        
        <div className="pt-4">
          <a 
            href="mailto:aviationhicham@gmail.com"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-lg flex items-center justify-center gap-2 font-medium hover:from-blue-700 hover:to-indigo-700 transition shadow-md"
          >
            <Send className="w-5 h-5" />
            Send Message
          </a>
        </div>
        
        {copied && (
          <div className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg animate-fade-in">
            Copied to clipboard!
          </div>
        )}
      </div>
    </section>
  )
}

export default Contact