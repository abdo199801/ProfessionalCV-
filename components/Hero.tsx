const Hero = () => {
  return (
    <section className="bg-white rounded-2xl shadow-lg p-8">
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Placeholder for image - replace with actual image */}
        <div className="w-48 h-48 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full flex items-center justify-center">
          <span className="text-4xl font-bold text-blue-600">HD</span>
        </div>
        
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-4">Professional Summary</h2>
          <p className="text-gray-700 leading-relaxed">
            Commerce and Marketing student with hands-on experience in digital sales and social media marketing. 
            Proven ability to manage multi-platform ad campaigns and apply visual marketing strategies to drive 
            engagement and sales. Skilled in content creation, voice-over, and customer communication, seeking 
            to apply analytical and creative skills in a dynamic marketing role.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero