import React, { useState } from 'react';
import { Github, Linkedin, Mail, FileText, ExternalLink, Sun, Moon, Menu, X } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const closeNav = () => {
    setIsNavOpen(false);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'}`}>
      {/* Navigation Bar */}
      <nav className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg fixed w-full z-10`}>
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-lg font-semibold">Nithin Kodithala</div>
          <div className="flex items-center">
            <button 
              onClick={toggleNav}
              className={`p-2 rounded-lg ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'}`}
            >
              {isNavOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {/* Dropdown Menu */}
        {isNavOpen && (
          <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} px-4 pb-4`}>
            <a href="#education" onClick={closeNav} className="block py-2 text-sm hover:bg-gray-600 hover:text-white">Education</a>
            <a href="#experience" onClick={closeNav} className="block py-2 text-sm hover:bg-gray-600 hover:text-white">Experience</a>
            <a href="#projects" onClick={closeNav} className="block py-2 text-sm hover:bg-gray-600 hover:text-white">Projects</a>
            <a href="#skills" onClick={closeNav} className="block py-2 text-sm hover:bg-gray-600 hover:text-white">Skills</a>
            <a href="#coding" onClick={closeNav} className="block py-2 text-sm hover:bg-gray-600 hover:text-white">Coding Profiles</a>
            <a href="#achievements" onClick={closeNav} className="block py-2 text-sm hover:bg-gray-600 hover:text-white">Achievements</a>
          </div>
        )}
      </nav>

      {/* Header/Hero Section */}
      <header className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg pt-20`}>
        <div className="max-w-6xl mx-auto px-4 py-16 relative">
          <button 
            onClick={toggleDarkMode}
            className={`absolute top-4 right-4 p-2 rounded-lg ${darkMode ? 'bg-gray-700 text-yellow-400' : 'bg-gray-200 text-gray-700'}`}
          >
            {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
          </button>
          <div className="flex flex-col items-center text-center">
            <h1 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Nithin Kodithala</h1>
            <p className={`text-xl mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Software Developer</p>
            <div className="flex space-x-4">
              <a href="mailto:nithin.kodithala@gmail.com" className={`flex items-center ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
                <Mail className="w-5 h-5 mr-2" />
                Email
              </a>
              <a href="https://www.linkedin.com/in/nithin-kodithala-524ba6245/" className={`flex items-center ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </a>
              <a href="https://github.com/nithinkodithala" className={`flex items-center ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
                <Github className="w-5 h-5 mr-2" />
                GitHub
              </a>
              
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Education Section */}
        <section id="education" className="mb-16">
          <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Education</h2>
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
            <div className="mb-6">
              <h3 className="text-xl font-semibold">Neil Gogte Institute of Technology</h3> 
                  <p className="text-gray-500 mb-2">Hyderabad</p>
              <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>Bachelor of Engineering in Computer Science and Artificial Intelligence and Machine Learning </p>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>2021 - 2025 | CGPA-8.1</p>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="mb-16">
          <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Experience</h2>
          <div className="space-y-6">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
              <h3 className="text-xl font-semibold mb-2">Software Development Intern</h3>
              <p className="text-gray-500 mb-2">OpenText | Oct 2024 - Feb 2025</p>
              <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                • Improved observability while working on the C# & ASP.Net Core Domain and Cloud Services.<br />
                • Efficiently utilized AWS services to implement cutting-edge automation technology.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mb-16">
          <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
              <h3 className="text-xl font-semibold mb-2">Co-Rescue Application</h3>
              <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>A web application for disaster management that ensures swift communication during disasters, with a focus on real-time messaging and response coordination using React, Node.js, and MongoDB.</p>
              <a href="https://disaster-management-client.vercel.app/" className="flex items-center text-blue-500 hover:text-blue-400">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Project
              </a>
            </div>
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
              <h3 className="text-xl font-semibold mb-2">Text-to-Image Generation</h3>
              <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>AI-powered application using Stable Diffusion for generating images from text descriptions.</p>
              <a href="https://huggingface.co/spaces/nithin093/Text-To-Image" className="flex items-center text-blue-500 hover:text-blue-400">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Project
              </a>
            </div>
             <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
              <h3 className="text-xl font-semibold mb-2">Malware Detection</h3>
              <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Developed a Cybersecurity solution using a Random Forest machine learning model in Python to detect and mitigate malicious software that blocks computer functionality</p>
              <a href="https://github.com/nithinkodithala/Ransomware-Detection-" className="flex items-center text-blue-500 hover:text-blue-400">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Project
              </a>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills">
          <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Skills</h2>
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Languages</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>Java</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>JavaScript</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>C#</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>HTML</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>CSS</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>Python</div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Technologies & Frameworks</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>React JS</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>Express JS</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>Node JS</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>SpringBoot</div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Database</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>MySQL</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>MongoDB</div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Developer Tools</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>Asp.Net</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>Docker</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>AWS</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>Git / GitHub</div>
                  <div className={`text-center p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded`}>VS Code</div>
                </div>
              </div>
            </div>
          </div>
        </section>
<br/>
        <section id="coding" className="mb-16">
  <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
    Coding Profiles
  </h2>
  <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
    <div className="flex flex-wrap justify-around items-center gap-6 w-full">

      <a href="https://leetcode.com/u/Nithin093/" className={`flex items-center ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
        <FileText className="w-5 h-5 mr-2" />
        LeetCode
      </a>
      <a href="https://codeforces.com/profile/nithin93" className={`flex items-center ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
        <FileText className="w-5 h-5 mr-2" />
        Codeforces
      </a>
      <a href="https://www.codechef.com/users/nithink90" className={`flex items-center ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}>
        <FileText className="w-5 h-5 mr-2" />
        CodeChef
      </a>
    </div>
  </div>
</section>

       
        
        {/* Achievements Section */}
        <section id="achievements" className="mb-16">
          <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Achievements</h2>
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-6`}>
            <ul className="list-disc list-inside">
              <li className={`mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Finalist at Smart India Hackathon 2023 program held by Government of India. </li>
              <li className={`mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Achieved a 3-star rating on CodeChef.</li>
              <li className={`mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Secured a 1000 rating on Codeforces.</li>
              <li className={`mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Solved 500+ Problems on LeetCode</li>
            </ul>
          </div>
        </section>
        
      </main>

      <footer className={`${darkMode ? 'bg-gray-800' : 'bg-white'} mt-12`}>
        <div className="max-w-6xl mx-auto px-4 py-8">
          <p className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>© 2025 Nithin Kodithala. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;