import React from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const projects = [
  {
    title: "Real-Time Sensor Data Analytics Dashboard",
    desc: "Built a live dashboard using React and WebSocket to display real-time IoT sensor metrics. Integrated MQTT protocol with Apache ActiveMQ for seamless message communication between devices. Developed Spring Boot-based REST APIs for backend data services.",
    tech: ["React", "WebSockets", "MQTT", "Spring Boot", "Chart.js"],
    link: "https://github.com/Sai-Dinesh-Vasireddy/Real_Time_Sensor_Analytics_Dashboard",
  },
];

const experiences = [
  {
    role: "Teaching Assistant – Big Data Analytics",
    company: "Saint Louis University",
    period: "Feb 2025 – May 2025",
    desc: "Supported course delivery for Big Data Analytics, including grading assignments, mentoring students, and curating course materials. Provided academic assistance on Hadoop ecosystem, distributed systems, and real-time data pipelines.",
  },
  {
    role: "Python & Java Full Stack Developer",
    company: "Hanumayamma Innovations and Technology",
    period: "Nov 2022 – Jun 2023",
    desc: "Designed and implemented an IoT-based web platform with Django backend and React frontend to monitor sensor-driven industrial operations. Developed and optimized RESTful APIs for real-time communication between edge devices and the central dashboard. Contributed to performance tuning, authentication mechanisms, and API documentation using Swagger.",
  },
  {
    role: "Software Engineer",
    company: "Technovert Solutions Pvt. Ltd.",
    period: "Jul 2021 – Nov 2022",
    desc: "Managed SharePoint Online development, creating Hub and Team Sites, and integrating document libraries and workflows. Automated site provisioning and deployment tasks using PowerShell scripts and CI/CD pipelines. Configured user groups, permissions, and metadata tagging strategies for enterprise-level collaboration.",
  },
  {
    role: "Software Engineer Intern",
    company: "Technovert Solutions Pvt. Ltd.",
    period: "Nov 2020 – Jul 2021",
    desc: "Participated in full-stack development of internal tools using ReactJS and Django with MySQL. Implemented automation workflows using Selenium and Power Automate for repetitive administrative tasks. Assisted in QA processes with unit and integration tests.",
  },
];

export default function App() {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
  };

  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-10 bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-600 text-white">
        <motion.img
          src="https://avatars.githubusercontent.com/u/62607091?v=4"
          alt="Sai Dinesh Vasireddy"
          className="w-48 h-48 rounded-full border-4 border-white shadow-2xl mb-6 md:mb-0 md:mr-10 object-cover"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
        />
        <motion.div
          className="text-center md:text-left"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
            Sai Dinesh Vasireddy
          </h1>
          <p className="mt-3 text-xl max-w-xl opacity-90">
            Software Engineer | Full-Stack Developer | IoT & Data Enthusiast
          </p>
          <div className="flex space-x-6 mt-6 text-3xl justify-center md:justify-start">
            <a
              href="https://www.linkedin.com/in/sai-dinesh-vasireddy/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-200 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Sai-Dinesh-Vasireddy"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-200 transition"
            >
              <FaGithub />
            </a>
            <a
              href="mailto:saidineshvasireddyus@gmail.com"
              className="hover:text-gray-200 transition"
            >
              <FaEnvelope />
            </a>
          </div>
        </motion.div>
      </section>

      {/* About Section with split layout */}
      <section className="py-20 px-10 bg-white">
        <div className="flex flex-col md:flex-row items-center max-w-6xl mx-auto gap-10">
          <motion.div
            className="md:w-1/2"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl font-bold text-indigo-700 mb-6">
              About Me
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              I am a Software Engineer with 3+ years of professional experience
              specializing in full-stack development, IoT integration, and
              data-driven applications. Skilled in Python, Java, JavaScript,
              Django, React, Spring Boot, and cloud technologies (AWS, Docker,
              Azure). I design and implement scalable RESTful APIs, robust
              data pipelines, and enterprise-ready software solutions.
            </p>
          </motion.div>
          <motion.img
            src="https://avatars.githubusercontent.com/u/62607091?v=4"
            alt="Coding Illustration"
            className="md:w-1/2 rounded-xl shadow-lg"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          />
        </div>
      </section>

      {/* Professional Experience Section */}
      <section className="py-20 px-10 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-12 text-indigo-700">
          Professional Experience
        </h2>
        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              className="p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
            >
              <h3 className="text-2xl font-semibold text-gray-800">
                {exp.role} @ {exp.company}
              </h3>
              <p className="text-sm text-gray-500 mb-4">{exp.period}</p>
              <p className="text-gray-700">{exp.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section with slider */}
      <section className="py-20 px-10 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12 text-indigo-700">
          Projects
        </h2>
        <motion.div
          className="max-w-5xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Slider {...settings}>
            {projects.map((p, i) => (
              <div
                key={i}
                className="p-8 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition text-center"
              >
                <h3 className="text-2xl font-semibold text-gray-800">
                  {p.title}
                </h3>
                <p className="mt-4 text-gray-600">{p.desc}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {p.tech.map((t, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block px-5 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
                >
                  View Project
                </a>
              </div>
            ))}
          </Slider>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-10 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-10 text-indigo-700">
          Skills
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white rounded-xl shadow-md"
          >
            <h3 className="font-semibold text-indigo-700 mb-3">Programming</h3>
            <p>Python, Java, JavaScript, C, C++, HTML, CSS, SQL</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white rounded-xl shadow-md"
          >
            <h3 className="font-semibold text-indigo-700 mb-3">Frameworks</h3>
            <p>Django, ReactJS, Spring Boot, Pandas, Selenium, Tkinter</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white rounded-xl shadow-md"
          >
            <h3 className="font-semibold text-indigo-700 mb-3">Databases</h3>
            <p>MySQL, PostgreSQL, MongoDB, NoSQL</p>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white rounded-xl shadow-md"
          >
            <h3 className="font-semibold text-indigo-700 mb-3">Cloud & Tools</h3>
            <p>AWS, Docker, Azure DevOps, Power BI, Tableau, Power Automate</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-10 bg-gradient-to-r from-pink-600 to-purple-700 text-white text-center">
        <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
        <p className="mb-8 text-lg opacity-90">
          Open to collaborations, internships, and full-time opportunities in
          Software Development, Data Engineering, and IoT solutions.
        </p>
        <a
          href="mailto:saidineshvasireddyus@gmail.com"
          className="px-8 py-3 bg-white text-purple-700 rounded-full font-semibold hover:bg-gray-200 transition"
        >
          Email Me
        </a>
      </section>

      {/* Footer */}
      <footer className="py-6 bg-gray-900 text-white text-center text-sm">
        © {new Date().getFullYear()} Sai Dinesh Vasireddy
      </footer>
    </div>
  );
}