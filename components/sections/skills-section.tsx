"use client"

import { motion } from "framer-motion"

const skillCards = [
  {
    title: "Embedded C",
    category: "Firmware",
    proficiency: 95,
    description: "Firmware design for microcontrollers, real-time control loops, and hardware-interfaced robotics systems.",
  },
  {
    title: "Python",
    category: "Software",
    proficiency: 92,
    description: "Automation, computer vision, simulation, and algorithm development for embedded and AI applications.",
  },
  {
    title: "IoT & Hardware Integration",
    category: "Embedded",
    proficiency: 90,
    description: "Sensor networks, Raspberry Pi and ESP32 platforms, wireless communication, and end-to-end system integration.",
  },
  {
    title: "RF & Microwave Simulation",
    category: "RF",
    proficiency: 88,
    description: "CST-based AMC and antenna design, EMI mitigation, and performance tuning for wireless systems.",
  },
  {
    title: "Computer Vision & AI",
    category: "Vision",
    proficiency: 86,
    description: "YOLO-based object detection, real-time image processing, and vision pipelines for autonomous systems.",
  },
  {
    title: "Control Systems & Robotics",
    category: "Robotics",
    proficiency: 84,
    description: "Motion control, actuator coordination, embedded control loops, and autonomous system design.",
  },
  {
    title: "Data Visualization",
    category: "Analytics",
    proficiency: 80,
    description: "Power BI and Tableau reporting for technical validation, project insights, and performance tracking.",
  },
  {
    title: "Git & Collaboration",
    category: "Tools",
    proficiency: 88,
    description: "Version control, team workflows, and collaborative development practices for engineering projects.",
  },
]

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 liquid-gradient font-sora">Skills & Expertise</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Technical strengths drawn from my resume and engineering experience, focused on embedded systems, robotics, and AI-driven hardware solutions.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCards.map((skill) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-morphism border border-white/10 rounded-3xl p-6 shadow-xl shadow-cyan-500/10"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{skill.title}</h3>
                  <p className="text-sm text-cyan-200">{skill.category}</p>
                </div>
                <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-medium text-cyan-200">
                  {skill.proficiency}%
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden mb-4">
                <div
                  className="h-full rounded-full bg-cyan-400 transition-all duration-500"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>

              <p className="text-sm leading-6 text-muted-foreground">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
