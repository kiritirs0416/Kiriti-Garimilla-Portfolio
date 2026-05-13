"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Layers } from "lucide-react"
import ProjectFilter from "@/components/project-filter"

const projects = [
  {
    id: 1,
    title: "Ultrawide Band Artificial Magnetic Conductor (AMC)",
    category: "rf",
    description:
      "Designed and validated a compact 1.25 GHz AMC in CST Microwave Studio to improve GPR performance, with EMI shielding and practical RF system integration.",
    tags: ["CST Microwave Studio", "AMC Design", "EMI", "GPR"],
    codeUrl: "#",
    demoUrl: "#",
  },
  {
    id: 2,
    title: "Voice Controlled Wheelchair",
    category: "iot",
    description:
      "Created a hands-free wheelchair system with Arduino Uno, HC-05 Bluetooth, and motor control logic to deliver accessibility-focused embedded automation.",
    tags: ["Arduino", "Bluetooth", "Embedded C", "Accessibility"],
    codeUrl: "#",
    demoUrl: "#",
  },
  {
    id: 3,
    title: "Virtual Fencing with YOLO",
    category: "ai",
    description:
      "Built an edge AI monitoring system using YOLO on Raspberry Pi 5 and ESP32-CAM, enabling automated wildlife detection and real-time alerting.",
    tags: ["YOLO", "Raspberry Pi", "ESP32-CAM", "Edge AI"],
    codeUrl: "#",
    demoUrl: "#",
  },
]

export default function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState("all")

  const filteredProjects = projects.filter(
    (project) => selectedFilter === "all" || project.category === selectedFilter,
  )

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 liquid-gradient font-sora">Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Resume-based project highlights showcasing RF design, accessible robotics, and AI-powered embedded systems.
          </p>

          <ProjectFilter selectedFilter={selectedFilter} onFilterChange={setSelectedFilter} />
        </motion.div>

        <div className="grid gap-6 xl:grid-cols-3 lg:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="glass-morphism border border-white/10 rounded-3xl p-6 shadow-xl shadow-cyan-500/10"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-foreground">{project.title}</h3>
                  <p className="text-sm text-cyan-200 mt-1">
                    <Layers className="inline h-4 w-4 mr-2 align-text-bottom" />
                    {project.category.toUpperCase()}
                  </p>
                </div>
              </div>

              <p className="text-muted-foreground mb-5 leading-7">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  asChild
                  variant="outline"
                  className="glass-morphism border-sky-400 text-sky-400 hover:bg-sky-400/20 bg-transparent"
                >
                  <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" /> Code
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="glass-morphism border-green-400 text-green-400 hover:bg-green-400/20 bg-transparent"
                >
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" /> Demo
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
