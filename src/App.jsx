import { motion } from "framer-motion";

export default function Portfolio() {
  const projects = [
    {
      title: "Online Tutor Finder",
      description:
        "Web platform for connecting students with tutors using authentication, search systems, and responsive frontend design.",
      tech: "Django • HTML • CSS • JavaScript",
    },
    {
      title: "Hotel Management System",
      description:
        "Management system for hotel records, bookings, and customer handling with integrated database functionality.",
      tech: "C++ • Database Management",
    },
    {
      title: "Gesture-Based Cursor Control",
      description:
        "Computer vision project that controls cursor movement using hand gestures and finger tracking.",
      tech: "Python • OpenCV",
    },
    {
      title: "Space Touring Agency UI/UX Design",
      description:
        "Creative space tourism booking interface designed for alien travelers with futuristic layouts and interactive user flows.",
      tech: "Figma • UI/UX Design",
    },
    {
      title: "Task Management Dashboard",
      description:
        "Modern productivity dashboard concept with task tracking, clean UI components, and responsive layouts.",
      tech: "React • Tailwind CSS",
    },
    {
      title: "Weather Forecast Application",
      description:
        "Responsive weather application interface displaying real-time weather details with modern frontend styling.",
      tech: "JavaScript • API Integration",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.28),transparent_30%)]"></div>

      <div className="relative max-w-6xl mx-auto px-6 py-10 md:px-12">
        {/* Hero */}
        <motion.section
          whileHover={{ scale: 1.01 }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.45 }}
          className="py-24 text-center"
        >
          <p className="uppercase tracking-[0.35em] text-purple-300 text-sm mb-6">
            Computer Science Student
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
            Esha Raazia <span className="text-purple-400">Khan Niazi</span>
          </h1>

          <p className="max-w-3xl mx-auto text-gray-300 text-lg md:text-xl leading-relaxed">
            Passionate about web development, UI design, and building modern
            digital experiences. Currently pursuing a BS in Computer Science at
            Bahria University and actively developing projects using Django,
            JavaScript, Flutter, and database systems.
          </p>
        </motion.section>

        {/* About */}
        <motion.section
          whileHover={{ scale: 1.01 }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, type: "spring", bounce: 0.4 }}
          viewport={{ once: true }}
          className="py-10"
        >
          <h2 className="text-3xl font-bold mb-10 text-center">About Me</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl hover:scale-105 hover:-rotate-1 hover:border-purple-400/40 transition duration-300 hover:shadow-purple-500/30 hover:shadow-2xl">
              <h3 className="text-xl font-semibold mb-4 text-purple-300">
                Education
              </h3>
              <p className="text-gray-300 leading-relaxed">
                BS Computer Science student at Bahria University Islamabad with
                a growing focus on web engineering and software development.
              </p>
            </div>

            <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl hover:scale-105 hover:-rotate-1 hover:border-purple-400/40 transition duration-300 hover:shadow-purple-500/30 hover:shadow-2xl">
              <h3 className="text-xl font-semibold mb-4 text-purple-300">
                Interests
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Interested in frontend design, responsive interfaces, app
                development, and building clean user-focused systems.
              </p>
            </div>

            <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl hover:scale-105 hover:-rotate-1 hover:border-purple-400/40 transition duration-300 hover:shadow-purple-500/30 hover:shadow-2xl">
              <h3 className="text-xl font-semibold mb-4 text-purple-300">
                Current Focus
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Continuously improving development skills through university
                coursework, personal projects, and practical learning.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section
          whileHover={{ scale: 1.01 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-20"
        >
          <h2 className="text-3xl font-bold mb-10 text-center">Skills</h2>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "Django",
              "Oracle SQL",
              "Flutter",
              "Responsive Design",
              "UI/UX",
              "GitHub",
            ].map((skill) => (
              <div
                key={skill}
                className="backdrop-blur-md backdrop-blur-md bg-purple-500/10 border border-purple-400/20 px-6 py-3 rounded-2xl text-purple-100 shadow-lg hover:scale-110 hover:-translate-y-1 transition duration-300"
              >
                {skill}
              </div>
            ))}
          </div>
        </motion.section>

        {/* Certifications */}
        <motion.section
          whileHover={{ scale: 1.01 }}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-10"
        >
          <h2 className="text-3xl font-bold mb-10 text-center">
            Certifications & Training
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Web Development Fundamentals",
              "Responsive Web Design",
              "JavaScript Essentials", 
            ].map((cert, index) => (
              <div
                key={index}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 shadow-xl hover:border-purple-400/30 transition"
              >
                <div className="text-purple-300 text-lg font-semibold mb-3">
                  Certificate
                </div>

                <p className="text-gray-200 leading-relaxed">
                  {cert}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section
          whileHover={{ scale: 1.01 }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-10 pb-24"
        >
          <h2 className="text-3xl font-bold mb-12 text-center">Projects</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-[2rem] p-7 shadow-2xl hover:-translate-y-4 hover:scale-[1.03] hover:border-purple-400/40 hover:shadow-purple-500/20 hover:shadow-2xl transition duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-2xl mb-6 animate-bounce">
                  ✦
                </div>

                <h3 className="text-2xl font-bold mb-4 text-white">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="text-sm text-purple-200">
                  {project.tech}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Contact */}
        <motion.section
          whileHover={{ scale: 1.01 }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="pb-20 pt-4"
        >
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-[2rem] p-8 max-w-3xl mx-auto text-center shadow-2xl hover:scale-[1.02] hover:shadow-purple-500/20 hover:shadow-2xl transition duration-500">
            <h2 className="text-3xl font-bold mb-6 text-purple-300">
              Contact
            </h2>

            <div className="space-y-3 text-gray-300 text-lg">
              <p>📧 etrkn123@gmail.com</p>
              <p>📍 Islamabad, Pakistan</p>
              <p>+966511400901</p>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
