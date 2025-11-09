import { Server, Plane, ExternalLink } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Web-Based Ground Control Station (GCS) Backend',
      icon: <Server className="text-white" size={32} />,
      description: 'Engineered a scalable backend system for a GCS tailored for the PX4 flight suite, focusing on mission management and real-time data logging for UAVs.',
      highlights: [
        'Developed secure RESTful APIs for user authentication, drone registration, and mission plan management',
        'Implemented real-time telemetry data processing using WebSockets',
        'Built mission planning upload/download functionality'
      ],
      tech: ['Python', 'Django', 'Django REST Framework', 'WebSockets', 'MAVSDK', 'MySQL'],
      gradient: 'from-green-600 to-green-700'
    },
    {
      title: 'Custom-Built UAV Glider',
      icon: <Plane className="text-white" size={32} />,
      description: 'Constructed a 1.6m wingspan glider using a foam fuselage and Depron wings, with 3D printed custom motor mount for propulsion integration.',
      highlights: [
        'Demonstrated practical experience in sensor calibration and firmware configuration',
        'Complete hardware-software integration lifecycle',
        'Custom 3D printed components for propulsion system'
      ],
      tech: ['PX4', 'Sensor Calibration', '3D Printing', 'Hardware Integration'],
      gradient: 'from-yellow-500 to-yellow-600'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Featured Projects
        </h2>

        <div className="max-w-6xl mx-auto space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow overflow-hidden border border-gray-100"
            >
              <div className="md:flex">
                <div className={`md:w-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center p-8`}>
                  {project.icon}
                </div>
                <div className="flex-1 p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Highlights:</h4>
                    <ul className="space-y-1">
                      {project.highlights.map((highlight, hIndex) => (
                        <li key={hIndex} className="text-gray-600 text-sm flex items-start">
                          <span className="text-green-600 mr-2">▸</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="text-center mt-12">
            <a
              href="https://github.com/shreyaspatil"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition shadow-lg"
            >
              <span>View More on GitHub</span>
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
