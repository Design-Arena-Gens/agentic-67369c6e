'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Code2, Database, Award, BookOpen, ExternalLink, Trophy, Terminal, Sparkles } from 'lucide-react'

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const skills = {
    languages: ['Python', 'Java', 'C', 'JavaScript'],
    tools: ['AWS', 'Google Cloud', 'React', 'Node.js', 'Android'],
    dataScience: ['Pandas', 'Scikit-learn', 'Seaborn'],
    databases: ['MySQL', 'MongoDB', 'PostgreSQL']
  }

  const projects = [
    {
      title: 'Traffic Men',
      description: 'Web-based traffic management system',
      tech: ['JavaScript', 'Node.js', 'Database'],
      icon: Code2
    },
    {
      title: 'Earthquake Data Analysis',
      description: 'Comprehensive data analytical report',
      tech: ['Python', 'Pandas', 'Data Visualization'],
      icon: Database
    }
  ]

  const certifications = [
    'AWS Cloud Practitioner Essentials',
    'CS50\'s Introduction to Computer Science',
    'Google Cloud Certifications',
    'HackerRank Skill Badges'
  ]

  return (
    <main className="relative overflow-hidden">
      {/* Animated background particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="particle absolute w-1 h-1 bg-blue-500 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Cursor glow effect */}
      <motion.div
        className="fixed w-64 h-64 rounded-full pointer-events-none z-50 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(59,130,246,0) 70%)',
          left: mousePosition.x - 128,
          top: mousePosition.y - 128,
        }}
      />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="mb-8"
          >
            <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1 animate-glow">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-6xl font-bold">
                GK
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold mb-6 gradient-text"
          >
            Gautham Krishna
          </motion.h1>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 mb-4 flex items-center justify-center gap-2"
          >
            <Terminal className="w-6 h-6 text-blue-500" />
            <span className="typing-cursor">Student at IIT Madras</span>
          </motion.div>

          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg text-gray-400 mb-4"
          >
            BS in Programming and Data Science | CGPA: 9.38
          </motion.p>

          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-lg text-gray-400 mb-8 flex items-center justify-center gap-2"
          >
            <Trophy className="w-5 h-5 text-yellow-500" />
            Topper in 14 out of 16 courses
          </motion.p>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex gap-6 justify-center mb-12"
          >
            <a
              href="https://github.com/heyitsgautham"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
            >
              <Github className="w-8 h-8" />
            </a>
            <a
              href="https://linkedin.com/in/heyitsgautham"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
            >
              <Linkedin className="w-8 h-8" />
            </a>
            <a
              href="mailto:heyitsgautham@gmail.com"
              className="p-4 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
            >
              <Mail className="w-8 h-8" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="animate-bounce"
          >
            <a href="#skills" className="text-blue-400 hover:text-blue-300 transition-colors">
              <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-16 text-center gradient-text"
          >
            <Sparkles className="inline w-12 h-12 mb-2" /> Skills & Expertise
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card-hover p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 to-purple-900/30 backdrop-blur-sm border border-blue-500/30"
            >
              <Code2 className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-blue-300">Languages</h3>
              <div className="flex flex-wrap gap-3">
                {skills.languages.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/50 text-blue-300 font-medium hover:bg-blue-500/30 transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card-hover p-8 rounded-2xl bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-sm border border-purple-500/30"
            >
              <Terminal className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-purple-300">Tools & Platforms</h3>
              <div className="flex flex-wrap gap-3">
                {skills.tools.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="px-4 py-2 rounded-full bg-purple-500/20 border border-purple-400/50 text-purple-300 font-medium hover:bg-purple-500/30 transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card-hover p-8 rounded-2xl bg-gradient-to-br from-green-900/30 to-teal-900/30 backdrop-blur-sm border border-green-500/30"
            >
              <Database className="w-12 h-12 text-green-400 mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-green-300">Data Science</h3>
              <div className="flex flex-wrap gap-3">
                {skills.dataScience.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="px-4 py-2 rounded-full bg-green-500/20 border border-green-400/50 text-green-300 font-medium hover:bg-green-500/30 transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="card-hover p-8 rounded-2xl bg-gradient-to-br from-orange-900/30 to-red-900/30 backdrop-blur-sm border border-orange-500/30"
            >
              <Database className="w-12 h-12 text-orange-400 mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-orange-300">Databases</h3>
              <div className="flex flex-wrap gap-3">
                {skills.databases.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="px-4 py-2 rounded-full bg-orange-500/20 border border-orange-400/50 text-orange-300 font-medium hover:bg-orange-500/30 transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="min-h-screen py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-16 text-center gradient-text"
          >
            Featured Projects
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="card-hover p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 to-purple-900/30 backdrop-blur-sm border border-blue-500/30 group"
              >
                <project.icon className="w-16 h-16 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-3xl font-bold mb-3 text-blue-300">{project.title}</h3>
                <p className="text-gray-300 mb-6 text-lg">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/50 text-purple-300 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="min-h-screen py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-16 text-center gradient-text"
          >
            <Award className="inline w-12 h-12 mb-2" /> Certifications & Achievements
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-hover p-6 rounded-xl bg-gradient-to-br from-yellow-900/30 to-orange-900/30 backdrop-blur-sm border border-yellow-500/30 flex items-center gap-4 group"
              >
                <Trophy className="w-10 h-10 text-yellow-400 group-hover:rotate-12 transition-transform" />
                <span className="text-lg text-gray-200">{cert}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-green-900/30 to-teal-900/30 backdrop-blur-sm border border-green-500/30 text-center"
          >
            <Trophy className="w-20 h-20 text-green-400 mx-auto mb-4 animate-float" />
            <h3 className="text-3xl font-bold mb-3 text-green-300">GitHub Profile Trophy</h3>
            <p className="text-gray-300 text-lg">Active contributor with multiple skill badges and achievements</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="min-h-screen py-20 px-6 relative flex items-center justify-center">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-8 gradient-text"
          >
            Let's Connect
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 mb-12"
          >
            Interested in collaboration or have a question? Feel free to reach out!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col md:flex-row gap-6 justify-center items-center"
          >
            <a
              href="mailto:heyitsgautham@gmail.com"
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-110 flex items-center gap-3 text-lg font-semibold shadow-lg hover:shadow-2xl"
            >
              <Mail className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              heyitsgautham@gmail.com
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-16 flex gap-8 justify-center"
          >
            <a
              href="https://github.com/heyitsgautham"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2"
            >
              <Github className="w-6 h-6" />
              <span>GitHub</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/heyitsgautham"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2"
            >
              <Linkedin className="w-6 h-6" />
              <span>LinkedIn</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p className="mb-2">© 2025 Gautham Krishna. All rights reserved.</p>
          <p className="text-sm">Built with Next.js, TypeScript, and Tailwind CSS</p>
        </div>
      </footer>
    </main>
  )
}
