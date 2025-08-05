import Link from 'next/link';

// ProjectCard component defined first
type ProjectCardProps = {
  title: string;
  description: string;
  link: string;
  tech?: string[];
};

function ProjectCard({ title, description, link, tech = [] }: ProjectCardProps) {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200">
      <h3 className="text-xl font-bold mb-3 text-gray-800">{title}</h3>
      <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>
      {tech.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((item, index) => (
            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
              {item}
            </span>
          ))}
        </div>
      )}
      <Link href={link} className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors">
        View Project →
      </Link>
    </div>
  );
}

type ServiceCardProps = {
  icon: string;
  title: string;
  description: string;
};

function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200">
      <div className="flex items-center mb-3">
        <span className="text-2xl mr-3">{icon}</span>
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      </div>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

export default function Home() {
  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description: "Modern web applications using React, Next.js, and TypeScript"
    },
    {
      icon: "📱",
      title: "Mobile Development", 
      description: "Cross-platform mobile apps with React Native and Java"
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "User-centered design with modern aesthetics and functionality"
    },
    {
      icon: "🔧",
      title: "Backend & APIs",
      description: "Scalable backend solutions and RESTful API integration"
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center">
            <div className="mb-6">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                <span className="text-white text-4xl font-bold">T</span>
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Hi, I&apos;m Tautona
            </h1>
            <p className="text-xl text-gray-600 mb-6">Full-Stack Developer | Designer | Dreamer</p>
            <div className="flex items-center justify-center text-gray-500 mb-8">
              <span className="mr-2">📍</span>
              <span>Botswana</span>
            </div>
            <div className="flex justify-center space-x-4">
              <Link 
                href="https://github.com/tautonatautona" 
                className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition-colors inline-flex items-center"
              >
                GitHub →
              </Link>
              <Link 
                href="https://www.linkedin.com/in/tautona-tautona-89285a2b0" 
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center"
              >
                LinkedIn →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-16">
        {/* About Section */}
        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">About Me</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            I&apos;m a passionate developer based in Botswana, constantly learning and building apps that solve real-world problems. 
            I enjoy working with both mobile and web stacks, and I&apos;m always exploring new technologies, including cybersecurity. 
            My journey combines technical expertise with creative problem-solving to create meaningful digital experiences.
          </p>
        </section>

        {/* Projects Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Featured Projects</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <ProjectCard 
              title="MealMate App" 
              description="Cross-platform meal planning app using Firebase & React Native with real-time synchronization and offline capabilities."
              link="#"
              tech={['React Native', 'Firebase', 'JavaScript', 'Redux']}
            />
            <ProjectCard 
              title="Portfolio Website" 
              description="Modern, responsive portfolio built with Next.js and TailwindCSS featuring smooth animations and optimized performance."
              link="#"
              tech={['Next.js', 'TailwindCSS', 'TypeScript', 'React']}
            />
          </div>
        </section>

        {/* Services Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Services</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Education</h2>
          <div className="space-y-6">
            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-xl font-bold text-gray-800">BSc (Hons) Mobile & Web Technologies</h3>
              <p className="text-blue-600 font-medium">Botswana Accountancy College</p>
              <div className="flex items-center text-gray-500 text-sm mb-2">
                <span className="mr-2">📅</span>
                August 2021 – Present
              </div>
              <p className="text-gray-700">
                Specializing in full-stack mobile and web development. Built mobile apps using Java and React Native; 
                developed web solutions with HTML, CSS, JavaScript and modern frameworks.
              </p>
            </div>
            
            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-xl font-bold text-gray-800">BSc (Hons) Mobile & Web Technologies</h3>
              <p className="text-green-600 font-medium">University of Sunderland (Joint Programme)</p>
              <div className="flex items-center text-gray-500 text-sm mb-2">
                <span className="mr-2">📅</span>
                September 2024 – Present
              </div>
              <p className="text-gray-700">
                Joint programme with BAC, emphasizing scalable full-stack solutions and project-based learning.
              </p>
            </div>
            
            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-xl font-bold text-gray-800">Data Protection Short Course</h3>
              <p className="text-purple-600 font-medium">BAC</p>
              <div className="flex items-center text-gray-500 text-sm">
                <span className="mr-2">📅</span>
                3-Day Workshop
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Work Experience</h2>
          <div className="space-y-8">
            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-xl font-bold text-gray-800">Mobile App Developer Intern</h3>
              <p className="text-blue-600 font-medium">Botswana Unified Revenue Services (BURS)</p>
              <div className="flex items-center text-gray-500 text-sm mb-3">
                <span className="mr-2">📅</span>
                Jan 2024 – Aug 2024
              </div>
              <ul className="text-gray-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Maintained and enhanced internal mobile applications.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Contributed to UI/UX design and development of features using Agile workflows.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Assisted in debugging, testing, and integrating REST APIs.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Used Git for version control and collaborated with cross-functional teams.
                </li>
              </ul>
            </div>
            
            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-xl font-bold text-gray-800">IT Support Intern</h3>
              <p className="text-green-600 font-medium">Systems & Information Technology</p>
              <div className="flex items-center text-gray-500 text-sm mb-3">
                <span className="mr-2">📅</span>
                June 2021
              </div>
              <ul className="text-gray-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Assisted with delivery logistics and IT equipment setup.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Coordinated equipment loading and unloading for client installations.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Let&apos;s Work Together</h2>
          <p className="text-xl mb-8 opacity-90">
            Ready to bring your ideas to life? Let&apos;s create something amazing together.
          </p>
          <div className="flex justify-center space-x-6">
            <Link 
              href="https://github.com/tautonatautona" 
              className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center font-medium"
            >
              GitHub →
            </Link>
            <Link 
              href="https://www.linkedin.com/in/tautona-tautona-89285a2b0" 
              className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center font-medium"
            >
              LinkedIn →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}