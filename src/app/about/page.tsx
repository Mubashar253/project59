export default function AboutPage() {
  const skills = ['AI Projects', 'Creative Design', 'Automation Tools', 'Web Development']

  return (
    <div className="min-h-screen bg-gradient-to-r from-teal-100 via-lime-200 to-green-100 px-6 py-24 text-green-900">
      <h1 className="text-4xl font-bold mb-10 text-center drop-shadow-lg">About Me</h1>
      <p className="max-w-3xl mx-auto text-lg mb-10 text-center">
        I am Mubashar Hassan, a creative AI & Automation professional passionate about building unique digital solutions.
      </p>
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {skills.map((skill, index) => (
          <div key={index} className="p-6 bg-white/20 backdrop-blur-md rounded-xl shadow-lg hover:scale-105 transition text-center">
            {skill}
          </div>
        ))}
      </div>
    </div>
  )
}
