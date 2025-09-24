import Image from 'next/image'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-green-400 via-lime-300 to-teal-200 text-white px-6 text-center">
      <h1 className="text-5xl font-bold mb-6 drop-shadow-lg">Welcome to My Creative Portfolio</h1>
      <p className="text-lg mb-8 max-w-2xl drop-shadow-md">
        I’m Mubashar Hassan, specializing in AI, Automation, and Creative Web Solutions.
      </p>
      <Image src="/hassan.jpg" alt="Mubashar Hassan" width={150} height={150} className="rounded-full border-4 border-yellow-400 shadow-2xl mb-8"/>
      <div className="flex gap-6">
        <a href="mailto:hassanmubashar101@gmail.com" className="px-6 py-3 bg-yellow-400 text-green-900 font-bold rounded-lg hover:scale-105 transition">Email</a>
        <a href="https://wa.me/03472750600" className="px-6 py-3 bg-white text-green-900 font-bold rounded-lg hover:scale-105 transition">WhatsApp</a>
      </div>
    </div>
  )
}
