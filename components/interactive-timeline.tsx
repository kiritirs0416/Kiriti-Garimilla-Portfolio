"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Briefcase } from "lucide-react"

const timelineData = [
  {
    id: 1,
    year: "2019",
    title: "Class 10",
    company: "Warangal Public School",
    location: "Warangal, India",
    description: "Completed secondary education with a strong foundation in science, mathematics, and analytical thinking.",
    technologies: ["STEM Fundamentals", "Mathematical Reasoning", "Scientific Inquiry"],
    achievements: ["86.4% overall", "Built strong analytical foundations", "Prepared for advanced engineering studies"],
  },
  {
    id: 2,
    year: "2019–2021",
    title: "Intermediate (MPC)",
    company: "Sri Chaitanya Junior College",
    location: "Hyderabad, India",
    description: "Focused on core mathematics, physics, and chemistry subjects to prepare for engineering education.",
    technologies: ["Mathematics", "Physics", "Chemistry", "Analytical Problem Solving"],
    achievements: ["94.6% overall", "Strengthened quantitative reasoning", "Excelled in technical coursework"],
  },
  {
    id: 3,
    year: "2021–2025",
    title: "B.Tech in Electronics & Communication Engineering",
    company: "CVR College of Engineering",
    location: "Hyderabad, India",
    description: "Completed undergraduate studies with practical experience in embedded systems, signal processing, and wireless communications.",
    technologies: ["Embedded Systems", "Digital Electronics", "Communication Systems", "Signal Processing"],
    achievements: ["CGPA: 7.25", "Completed capstone projects in automation", "Hands-on hardware-software integration"],
  },
  {
    id: 4,
    year: "2026–Present",
    title: "Master's in Robotics",
    company: "Technische Hochschule Deggendorf",
    location: "Deggendorf, Germany",
    description: "Pursuing advanced robotics education with a focus on autonomous systems, AI, and embedded control.",
    technologies: ["Robotics", "Control Systems", "Computer Vision", "Autonomous Systems"],
    achievements: ["Specialized robotics coursework", "Research-driven projects", "International engineering experience"],
  },
  {
    id: 5,
    year: "July 2024–Sept 2024",
    title: "Embedded System Developer Intern",
    company: "AICTE Edu-skills Virtual Internship",
    location: "Hyderabad, India",
    description: "Participated in simulation studies and testing to validate system performance, and collaborated with senior engineers on R&D and prototype development.",
    technologies: ["Embedded Systems", "Simulation", "Testing", "Prototype Development"],
    achievements: ["Validated system performance through simulation", "Collaborated with senior engineering teams", "Supported R&D and prototype delivery"],
  },
  {
    id: 6,
    year: "Nov 2023–April 2024",
    title: "Organizing Committee Member & Fundraiser",
    company: "Street Cause India",
    location: "Hyderabad, India",
    description: "Planned and executed social initiatives for underprivileged communities while managing logistics, budgeting, and stakeholder communication.",
    technologies: ["Project Coordination", "Budget Management", "Stakeholder Communication"],
    achievements: ["Led community fundraising initiatives", "Managed logistics across events", "Developed leadership and project management skills"],
  },
  {
    id: 7,
    year: "June 2022–Aug 2024",
    title: "Tutor and Mentor",
    company: "Bright Institute of Handwriting and Abacus",
    location: "Warangal, India",
    description: "Guided students through abacus certification and mental ability development using data visualization and brain gym techniques.",
    technologies: ["Mentoring", "Teaching", "Data Visualization", "Learning Strategies"],
    achievements: ["Mentored 15 students through certification", "Improved student performance", "Built strong personalized learning experiences"],
  },
]

export default function InteractiveTimeline() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null)

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-400 to-purple-400 rounded-full" />

      <div className="space-y-12">
        {timelineData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
          >
            {/* Content Card */}
            <div className={`w-5/12 ${index % 2 === 0 ? "pr-8" : "pl-8"}`}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
                className="cursor-pointer"
              >
                <Card className="glass-morphism border-white/20 hover:border-cyan-400/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4 text-cyan-400" />
                      <span className="text-cyan-400 font-semibold">{item.year}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>

                    <div className="flex items-center gap-2 mb-3">
                      <Briefcase className="h-4 w-4 text-purple-400" />
                      <span className="text-white/80">{item.company}</span>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="h-4 w-4 text-green-400" />
                      <span className="text-white/60">{item.location}</span>
                    </div>

                    <p className="text-white/70 mb-4">{item.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-white/10 text-white">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Timeline Node */}
            <div className="relative z-10">
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="w-6 h-6 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full border-4 border-black shadow-lg"
              />
            </div>

            {/* Spacer */}
            <div className="w-5/12" />
          </motion.div>
        ))}
      </div>

      {/* Expanded Details Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-morphism rounded-lg p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              {(() => {
                const item = timelineData.find((i) => i.id === selectedItem)
                if (!item) return null

                return (
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-white/80 mb-6">{item.description}</p>

                    <h4 className="text-lg font-semibold text-cyan-400 mb-3">Key Achievements:</h4>
                    <ul className="space-y-2 mb-6">
                      {item.achievements.map((achievement, i) => (
                        <li key={i} className="text-white/70 flex items-center">
                          <span className="w-2 h-2 bg-purple-400 rounded-full mr-3" />
                          {achievement}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-white/10 text-white">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
