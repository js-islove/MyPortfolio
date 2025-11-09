import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-yellow-50 to-green-50 pt-16">
      <div className="container mx-auto px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6">
            Shreyas Patil
          </h1>
          <p className="text-xl md:text-2xl text-green-700 font-semibold mb-4">
            UAV Systems Developer & Computer Science Student
          </p>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Specializing in backend systems for UAVs with expertise in PX4, ArduPilot, and real-time telemetry systems
          </p>

          <div className="flex justify-center space-x-6 mb-12">
            <a
              href="https://github.com/shreyaspatil"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center space-x-2 shadow-lg"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a
              href="#contact"
              className="px-8 py-3 bg-yellow-500 text-gray-900 rounded-lg hover:bg-yellow-600 transition flex items-center space-x-2 shadow-lg"
            >
              <Mail size={20} />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="flex justify-center space-x-6 text-gray-600">
            <a href="https://github.com/shreyaspatil" target="_blank" rel="noopener noreferrer" className="hover:text-green-600 transition">
              <Github size={28} />
            </a>
            <a href="https://linkedin.com/in/shreyaspatil" target="_blank" rel="noopener noreferrer" className="hover:text-green-600 transition">
              <Linkedin size={28} />
            </a>
            <a href="mailto:shreyas.patil@email.co" className="hover:text-green-600 transition">
              <Mail size={28} />
            </a>
          </div>

          <div className="mt-16 animate-bounce">
            <ArrowDown className="mx-auto text-green-600" size={32} />
          </div>
        </div>
      </div>
    </section>
  );
}
