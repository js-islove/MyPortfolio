import { Code, Database, Cpu, Wrench } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'UAV & Robotics',
      icon: <Cpu className="text-green-600" size={32} />,
      skills: ['PX4', 'ArduPilot', 'MAVSDK', 'Mission Planning', 'Telemetry Protocols', 'Hardware-Software Integration']
    },
    {
      title: 'Backend & Languages',
      icon: <Code className="text-yellow-600" size={32} />,
      skills: ['Python', 'Django', 'Node.js', 'RESTful APIs', 'WebSockets', 'OOP', 'Concurrency Handling']
    },
    {
      title: 'Databases & Frontend',
      icon: <Database className="text-green-600" size={32} />,
      skills: ['MySQL', 'MongoDB', 'JavaScript', 'ReactJS']
    },
    {
      title: 'Tools & Systems',
      icon: <Wrench className="text-yellow-600" size={32} />,
      skills: ['Git', 'Linux', 'Data Structures & Algorithms', 'System Design', '3D Printing']
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-green-50 via-white to-yellow-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Technical Skills
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border-2 border-transparent hover:border-green-200"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-gradient-to-br from-green-100 to-yellow-100 p-3 rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium hover:bg-green-200 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
