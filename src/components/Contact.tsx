import { Mail, Phone, MapPin, Github, Linkedin, Globe } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-green-50 via-yellow-50 to-green-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Get In Touch
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <p className="text-lg text-gray-600 text-center mb-10">
              I'm always interested in discussing new opportunities, UAV projects, or collaboration on drone technology.
              Feel free to reach out!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <a
                href="mailto:shreyas.patil@email.co"
                className="flex items-center space-x-4 p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg hover:shadow-md transition"
              >
                <div className="bg-green-600 p-3 rounded-lg">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="text-gray-800 font-medium">shreyas.patil@email.co</p>
                </div>
              </a>

              <a
                href="tel:+918147219152"
                className="flex items-center space-x-4 p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg hover:shadow-md transition"
              >
                <div className="bg-yellow-600 p-3 rounded-lg">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="text-gray-800 font-medium">+91 8147219152</p>
                </div>
              </a>

              <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                <div className="bg-green-600 p-3 rounded-lg">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="text-gray-800 font-medium">Bengaluru, India</p>
                </div>
              </div>

              <a
                href="https://uavtechexplorer.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg hover:shadow-md transition"
              >
                <div className="bg-yellow-600 p-3 rounded-lg">
                  <Globe className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Blog</p>
                  <p className="text-gray-800 font-medium">UAVTechExplorer.com</p>
                </div>
              </a>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <p className="text-center text-gray-600 mb-6">Connect with me on</p>
              <div className="flex justify-center space-x-6">
                <a
                  href="https://github.com/shreyaspatil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition shadow-lg"
                >
                  <Github size={20} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com/in/shreyaspatil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg"
                >
                  <Linkedin size={20} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
