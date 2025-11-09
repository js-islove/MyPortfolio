import { GraduationCap, MapPin, Calendar } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          About Me
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-green-50 to-yellow-50 rounded-2xl p-8 md:p-12 shadow-xl">
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              I'm a Computer Science student with a passion for UAV technology and backend development.
              My expertise lies in building robust, scalable systems for drone operations, with hands-on
              experience in PX4 and ArduPilot flight controllers. I specialize in creating real-time
              Ground Control Stations and developing secure APIs for mission-critical UAV operations.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-green-600 p-3 rounded-lg">
                  <GraduationCap className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">Education</h3>
                  <p className="text-gray-700">Bachelor of Engineering, Computer Science</p>
                  <p className="text-gray-600">Jain University, Bengaluru, Karnataka</p>
                  <p className="text-sm text-gray-500 flex items-center mt-1">
                    <Calendar size={16} className="mr-2" />
                    Expected Graduation: May 2026
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-yellow-500 p-3 rounded-lg">
                  <MapPin className="text-gray-900" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">Location</h3>
                  <p className="text-gray-700">Bengaluru, India</p>
                  <p className="text-gray-600">Available for remote and on-site opportunities</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-green-200">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Technical Writing</h3>
              <p className="text-gray-700 mb-4">
                Founder & Author at <a href="https://uavtechexplorer.com" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-700 font-semibold">UAVTechExplorer.com</a>
              </p>
              <p className="text-gray-600">
                Authoring technical content on emerging drone technologies, open-source flight controllers,
                and software development for UAVs, contributing to the drone development community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
